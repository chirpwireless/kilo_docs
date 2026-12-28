#!/usr/bin/env node
/**
 * Sends a release email through listmonk when a file in mailing/ is added or changed.
 *
 * mailing/<version>.md starts with a front matter block:
 *   ---
 *   subject: "Kilo X.Y: ..."
 *   preheader: "Short line shown next to the subject in the inbox"
 *   list: Kilo customers            # listmonk list name; several: "Kilo customers, Kilo newsletter"
 *   send: now                       # now | draft | 2026-10-20T10:00:00+02:00
 *   ---
 * followed by the email body in Markdown.
 *
 * Safety: every image and link must resolve before anything is created; the test copy goes out
 * first and the real send starts as soon as somebody has checked it: a commit status
 * "release-email/<version>" on the merge commit, success = send, failure = stop. Without it nothing
 * goes out after CHECK_MINUTES. Once it is sending, only pausing the campaign in listmonk stops it; a campaign that has already started, finished or been scheduled is never
 * touched again. While it sends, the share of returned emails is watched: above MAX_BOUNCE_SHARE the
 * campaign is paused, because Amazon SES reviews the whole account at 5% and the platform's alarm
 * emails go through the same account.
 *
 * Env: LISTMONK_URL, LISTMONK_USER, LISTMONK_TOKEN, BRAND (Kilo|Chirp), TEST_EMAILS (comma list),
 *      FILES (newline list of changed mailing/*.md paths), DRY_RUN=1 to validate only,
 *      CHECK_MINUTES (default 20), CHECK_POLL_SECONDS (default 10), GITHUB_TOKEN, GITHUB_REPOSITORY and
 *      GITHUB_SHA to read the check, WATCH_MINUTES (default 320), POLL_SECONDS (default 60),
 *      WATCH_ONLY=1 to go on watching a campaign that is already sending; it never starts one.
 */

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const { LISTMONK_URL, LISTMONK_USER, LISTMONK_TOKEN, BRAND, TEST_EMAILS = '', FILES = '', DRY_RUN, WATCH_ONLY } = process.env;
const { GITHUB_API_URL = 'https://api.github.com', GITHUB_REPOSITORY, GITHUB_SHA, GITHUB_TOKEN } = process.env;
const CHECK_MINUTES = Number(process.env.CHECK_MINUTES ?? 20);
const CHECK_POLL_SECONDS = Number(process.env.CHECK_POLL_SECONDS ?? 10);
const WATCH_MINUTES = Number(process.env.WATCH_MINUTES ?? 320);
const POLL_SECONDS = Number(process.env.POLL_SECONDS ?? 60);
const MAX_BOUNCE_SHARE = 0.04;
const MIN_SENT_TO_JUDGE = 300;
const MAX_FAILED_POLLS = 10;
const DONE_STATES = new Set(['running', 'finished', 'scheduled', 'paused', 'cancelled']);

const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exitCode = 1;
};

const parseFrontMatter = (text) => {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('missing front matter block (--- ... ---) at the top');
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z_]+):\s*(.*?)\s*(#.*)?$/i);
    if (kv) meta[kv[1].toLowerCase()] = kv[2].replace(/^["']|["']$/g, '');
  }
  return { meta, body: m[2].trim() };
};

const extractUrls = (body) => {
  const images = [...body.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)|<img[^>]+src="(https?:\/\/[^"]+)"/g)].map((x) => x[1] || x[2]);
  const links = [...body.matchAll(/(?<!!)\[[^\]]*\]\((https?:\/\/[^)\s]+)\)|<a[^>]+href="(https?:\/\/[^"]+)"/g)].map((x) => x[1] || x[2]);
  return { images: [...new Set(images)], links: [...new Set(links)] };
};

const toPlainText = (markdown) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)\n*/g, '')
    .replace(/\[\*\*([^\]]*)\*\*\]\(([^)]*)\)/g, '$1: $2')
    .replace(/\[([^\]]*)\]\(([^)]*)\)/g, '$1: $2')
    .replace(/ →:/g, ':')
    .replace(/\*\*([^*]*)\*\*/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/\\\n/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const checkUrl = async (url) => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, redirect: 'follow' });
      if (res.status < 400) return true;
    } catch {
      /* retry with GET */
    }
  }
  return false;
};

const api = async (method, route, body) => {
  const res = await fetch(`${LISTMONK_URL.replace(/\/$/, '')}${route}`, {
    method,
    headers: { Authorization: `token ${LISTMONK_USER}:${LISTMONK_TOKEN}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${route} → ${res.status} ${json.message || ''}`);
  return json.data;
};

const sleep = (seconds) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

/** The newest verdict on the test copy given after it was sent; an older one belongs to an earlier copy. */
const readCheck = async (context, since) => {
  const res = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/commits/${GITHUB_SHA}/statuses?per_page=100`, {
    headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return (await res.json()).find((s) => s.context === context && new Date(s.created_at) >= since);
};

/** Returns once the test copy is approved; throws when it is rejected or nobody checked it in time. */
const waitForCheck = async (version, since) => {
  const context = `release-email/${version}`;
  const deadline = Date.now() + CHECK_MINUTES * 60_000;
  let lastError = '';
  console.log(`• waiting for the check "${context}" on ${GITHUB_SHA}, at most ${CHECK_MINUTES} minutes`);
  while (Date.now() < deadline) {
    let check;
    try {
      check = await readCheck(context, since);
      lastError = '';
    } catch (e) {
      lastError = `; last problem: ${e.message}`;
    }
    if (check?.state === 'success') return;
    if (check?.state === 'failure' || check?.state === 'error') throw new Error(`stopped: the test copy was rejected (${check.description || 'no reason given'})`);
    await sleep(CHECK_POLL_SECONDS);
  }
  throw new Error(`nothing sent: the test copy was not approved within ${CHECK_MINUTES} minutes${lastError}`);
};

/** Follows a running campaign and pauses it when too many emails come back. */
const watch = async (id, name) => {
  const deadline = Date.now() + WATCH_MINUTES * 60_000;
  let printed = '';
  let failedPolls = 0;
  while (Date.now() < deadline) {
    await sleep(POLL_SECONDS);
    let campaign;
    try {
      campaign = await api('GET', `/api/campaigns/${id}`);
      failedPolls = 0;
    } catch (e) {
      if (++failedPolls >= MAX_FAILED_POLLS) throw new Error(`cannot watch ${name}, it may still be sending: ${e.message}`);
      continue;
    }
    const { status, sent = 0, to_send: toSend = 0, bounces = 0 } = campaign;
    const line = `  ${name}: ${status}, ${sent} of ${toSend} sent, ${bounces} returned`;
    if (line !== printed) console.log((printed = line));

    if (sent >= MIN_SENT_TO_JUDGE && bounces / sent > MAX_BOUNCE_SHARE) {
      if (status === 'running') await api('PUT', `/api/campaigns/${id}/status`, { status: 'paused' });
      throw new Error(`paused: ${bounces} of ${sent} emails came back, more than ${MAX_BOUNCE_SHARE * 100}%`);
    }
    if (status === 'finished') return;
    if (status !== 'running') throw new Error(`${name} is ${status}; ${sent} of ${toSend} were sent`);
  }
  console.log(`• ${name} is still sending after ${WATCH_MINUTES} minutes; the next job goes on watching.`);
};

const findCampaign = async (name) =>
  (await api('GET', `/api/campaigns?per_page=all&query=${encodeURIComponent(name)}`)).results.find((c) => c.name === name);

const watchFile = async (file) => {
  const name = `${BRAND} ${path.basename(file, '.md')}`;
  const campaign = await findCampaign(name);
  if (campaign?.status !== 'running') return console.log(`• ${name} is not sending; nothing to watch.`);
  await watch(campaign.id, name);
};

const processFile = async (file) => {
  const version = path.basename(file, '.md');
  const { meta, body } = parseFrontMatter(await readFile(file, 'utf8'));
  const problems = [];
  if (!meta.subject) problems.push('subject is missing');
  if (!meta.list) problems.push('list is missing');
  const send = (meta.send || 'draft').toLowerCase();
  const sendAt = !['now', 'draft'].includes(send) ? new Date(meta.send) : null;
  if (sendAt && (Number.isNaN(sendAt.getTime()) || sendAt < new Date())) problems.push(`send "${meta.send}" is not now, draft or a future date`);
  if (!body) problems.push('the email body is empty');

  const { images, links } = extractUrls(body);
  for (const url of images) if (!(await checkUrl(url))) problems.push(`image does not load: ${url}`);
  for (const url of links) if (!(await checkUrl(url))) problems.push(`link does not open: ${url}`);
  if (problems.length) {
    problems.forEach((p) => fail(`${file}: ${p}`));
    return;
  }
  console.log(`✓ ${file}: ${images.length} image(s), ${links.length} link(s) checked`);
  if (DRY_RUN) return;

  const name = `${BRAND} ${version}`;
  const lists = (await api('GET', '/api/lists?per_page=all')).results;
  const listIds = meta.list.split(',').map((n) => n.trim()).map((n) => {
    const l = lists.find((x) => x.name === n);
    if (!l) throw new Error(`list "${n}" does not exist in listmonk (have: ${lists.map((x) => x.name).join(', ')})`);
    return l.id;
  });

  const existing = await findCampaign(name);
  if (existing && DONE_STATES.has(existing.status)) {
    console.log(`• ${name} is already ${existing.status}; nothing sent again.`);
    return;
  }

  const preheader = meta.preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;">${meta.preheader}</div>\n\n`
    : '';
  const altbody = `${toPlainText(body)}\n\n--\nUnsubscribe: {{ UnsubscribeURL }}`;
  const payload = { name, subject: meta.subject, lists: listIds, content_type: 'markdown', body: preheader + body, altbody, messenger: 'email', type: 'regular', tags: ['release'] };
  const campaign = existing ? await api('PUT', `/api/campaigns/${existing.id}`, payload) : await api('POST', '/api/campaigns', payload);
  console.log(`✓ ${existing ? 'updated' : 'created'} campaign "${name}" (id ${campaign.id})`);

  const testSentAt = new Date(Math.floor(Date.now() / 1000) * 1000);
  const testTo = TEST_EMAILS.split(',').map((s) => s.trim()).filter(Boolean);
  if (testTo.length) {
    await api('POST', `/api/campaigns/${campaign.id}/test`, { ...payload, template_id: campaign.template_id, subscribers: testTo });
    console.log(`✓ test copy sent to ${testTo.join(', ')}`);
  }

  if (send === 'draft') {
    console.log('• send: draft, left as a draft in listmonk.');
  } else if (sendAt) {
    await api('PUT', `/api/campaigns/${campaign.id}`, { ...payload, send_at: sendAt.toISOString() });
    await api('PUT', `/api/campaigns/${campaign.id}/status`, { status: 'scheduled' });
    console.log(`✓ scheduled for ${sendAt.toISOString()}`);
  } else {
    await waitForCheck(version, testSentAt);
    const now = await api('GET', `/api/campaigns/${campaign.id}`);
    if (now.status !== 'draft') throw new Error(`stopped: the campaign is ${now.status}, not a draft any more`);
    await api('PUT', `/api/campaigns/${campaign.id}/status`, { status: 'running' });
    console.log('✓ sending now');
    await watch(campaign.id, name);
  }
};

const main = async () => {
  if (!DRY_RUN) for (const k of ['LISTMONK_URL', 'LISTMONK_USER', 'LISTMONK_TOKEN', 'BRAND', ...(WATCH_ONLY ? [] : ['GITHUB_REPOSITORY', 'GITHUB_SHA', 'GITHUB_TOKEN'])]) if (!process.env[k]) throw new Error(`${k} is not set`);
  const files = FILES.split('\n').map((f) => f.trim()).filter((f) => /^mailing\/[^/]+\.md$/.test(f) && !/README\.md$/i.test(f));
  if (!files.length) return console.log('No release email files changed.');
  for (const f of files) {
    try {
      await (WATCH_ONLY ? watchFile(f) : processFile(f));
    } catch (e) {
      fail(`${f}: ${e.message}`);
    }
  }
};

main();
