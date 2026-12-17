---
description: "Kilo Audit Trail: a read-only audit log of about 200 actions across devices, rules, alarms, billing, members and AI, kept 12 months. Filter, expand, review."
---

# Audit Trail

The Audit Trail is your organization's audit log: a read-only record of who did what on the platform, when, through which channel, and whether it worked. It covers about 200 actions across 14 areas of Kilo, from devices, rules and alarms to members, billing, Key Vault (Kilo's store for device keys) and the AI assistant. For every change it shows the value before and the value after.

If your team works in a regulated industry, such as pharmaceuticals, food, medical devices or energy, auditors expect you to show a complete trace of every change made to the systems you rely on. The Audit Trail gives you that trace without extra tools. No one can edit or delete an entry, not even the organization owner, and every entry is kept for 12 months.

## Where Do I Find the Audit Log?

In the sidebar, open **Records & Reports** > **Audit Trail**. The page title reads *{your organization} / Audit Trail*, and the log always shows the organization you are currently working in. When you switch organizations, the log switches with you.

<figure><img src="../../.gitbook/assets/audit-trail-v2.jpg" alt="The Audit Trail page with filters for actor, domain, action, object type, object ID, channel, result and date range above a table of recorded actions"><figcaption><p>The Audit Trail. Each row is one recorded action. This is a demo organization.</p></figcaption></figure>

If **Audit Trail** is missing from your sidebar, your user does not have the Audit Trail permission. Ask the organization owner or an admin to set **Audit Trail** to **View** for you (see [How to Give a User Access to the Audit Trail](#how-to-give-a-user-access-to-the-audit-trail)).

## What Does the Audit Trail Record?

The rule is simple: every action that changes something is recorded. Viewing data, incoming device telemetry and automatic retries are not recorded, because they change nothing. One read is recorded on purpose: viewing the key pairs in Key Vault, because who looked at a secret matters.

Actions are grouped into 14 domains, the list the **Domain** filter offers. The ones you will use most:

| Domain | Examples of recorded actions |
|---|---|
| **Devices and resources** | Devices, connections, dashboards, widgets, public links, Key Vault, SIM cards and installed solutions: created, changed or deleted. |
| **Organization** | Members invited, joined or removed, invitations revoked, permissions changed, ownership transferred, organization settings changed. |
| **Rules** | Rules created, edited, versioned, started, stopped or deleted. |
| **Rule execution** | Rule builds and deployments. |
| **Alarms** | Alarm definitions created, changed or deleted, and alarm events handled. |
| **Device commands** | Commands sent to devices, including commands a rule sends automatically. |
| **Data sending** | Data sent from emulator (simulated) devices, and MQTT downlinks (messages sent down to a device). |
| **Billing** | Plan, payment and invoice changes. |
| **AI assistant** | Actions the AI assistant carried out for you. |
| **Files** | Files uploaded or deleted. |

Two automatic consequences are recorded as well: commands a rule sends to a device, and SMS messages the platform delivers. When an alarm wakes someone up at 3 a.m., you can follow it from the rule to the SMS.

Attempts that were refused are recorded too, with the result **Denied**. If someone tries to change something in your organization without permission, you see the attempt.

Secrets are never written to the log, so reading the log never exposes a password or key. When a password or key changes, the entry says that it changed, not what it changed to.

Actions that belong to a person rather than to an organization, such as signing up, changing a password or editing a profile, are not shown in an organization's Audit Trail. Camera and video actions (Lens) are not recorded in the Audit Trail.

## What Does Each Entry Show?

Each row in the table has six columns:

| Column | What it shows |
|---|---|
| **Time** | The date and time the action was recorded (`DD.MM.YYYY HH:mm:ss`). The newest entries are at the top. |
| **Actor** | Who did it: a person's email, an integration, an AI agent, a public link, an external system or the platform itself. |
| **Event** | A plain sentence, for example *"Removed user anna@example.com from the organization."* |
| **Object** | The type and name of what was changed, for example *Device · Freezer 3*. The name is saved as it was at that moment, so the entry stays readable after the object is renamed or deleted. |
| **Result** | **Success**, **Denied** or **Error**. |
| **Channel** | How the action reached Kilo (see below). |

### Channels: Did a Person or an AI Make the Change?

The channel tells you whether a person clicked a button or something acted on their behalf:

| Channel | Meaning |
|---|---|
| **Web** | Someone used the Kilo web app. |
| **Public API** | A script or system used an API key, the password-like key other software uses to reach your account. |
| **AI assistant** | Someone asked the built-in AI chat. |
| **AI assistant action** | The built-in AI chat carried out an action for a user. |
| **Third-party MCP agent** | An AI app connected through MCP (the open standard AI apps use to plug into Kilo), such as Claude, ChatGPT, Grok or Cursor. |
| **Public link** | Someone used a shared public link, a link that works without signing in. |
| **External system** | An external system called back into Kilo, for example a payment provider. |
| **Service** | Kilo did it automatically, for example a rule sending a command. |
| **Admin panel** | A platform administrator. |
| **Unknown** | The channel could not be determined. |

This matters more every month. When AI agents act on your devices, your auditor will ask whether a person or an AI made a change. The **Channel** column answers that.

## How to See Exactly What Changed

Click any row to expand it.

<figure><img src="../../.gitbook/assets/audit-trail-row-details.jpg" alt="The Audit Trail filtered to Updated alarm rule, with one entry expanded to show the change enabled: was false, now true, plus Verified by, Occurred at, Recorded at and Request ID"><figcaption><p>An expanded entry shows each changed field with its old and new value.</p></figcaption></figure>

The expanded entry shows:

* **Changes**: one line per changed field, with the old value marked **was** and the new value marked **now**. A field that had no value before shows only **now**. Long values are shortened; click **Show more** to read the whole value.
* **Verified by**: how Kilo confirmed who the actor was, for example **User sign-in**, **Webhook signature** or **Platform internal token**. A webhook signature is the proof an outside system, such as a payment provider, attaches to the messages it sends Kilo.
* **Occurred at** and **Recorded at**: when the action happened and when it was written to the log.
* **Request ID**: a reference you can give our support team if you need us to investigate a specific action.
* **Error code**: shown when the result is **Error**.

Sometimes a note appears instead of a value, for example *"changed, value not recorded"* for a secret, or *"Some values were truncated when recorded"* for very large values.

### What Does "Identity Not Confirmed" Mean?

A warning icon on the **Event** cell, with the tooltip *"Identity not confirmed by the user's sign-in"*, marks an entry whose actor was not proven by that user's own sign-in, for example an action that reached Kilo through an internal service. The entry is still recorded in full; the marker tells you how strong the identity proof behind it is.

## How to Filter the Audit Log

Eight filters sit above the table. They combine, so every filter you add narrows the list.

<figure><img src="../../.gitbook/assets/audit-trail-filters.jpg" alt="The Action filter open on the Audit Trail page, with actions grouped by domain and a Quick choices group containing Everything deleted"><figcaption><p>The Action filter groups actions by domain. <strong>Everything deleted</strong> is one click away.</p></figcaption></figure>

1. **Filter by actor**: start typing an email address, or pick a member from the list.
2. **Domain**: pick one or more domains.
3. **Action**: pick specific actions. The **Quick choices** group contains **Everything deleted**, which shows every deletion in one view.
4. **Object type**: for example, only devices or only rules.
5. **Object ID**: paste the ID of one object to see its full history.
6. **Channel**: for example, show only what AI agents did.
7. **Result**: **Success**, **Denied** or **Error**.
8. **Date range**: click the date button and pick a start and an end date.

To start over, click **Reset filters**.

The table loads 50 entries at a time; scroll down to load more. A few seconds after you open the page, the list refreshes once by itself, so an action you have just made appears without a reload.

### Examples

* **"Who deleted the freezer dashboard?"** Set **Action** to **Everything deleted** and **Object type** to dashboards.
* **"What did AI change last week?"** Set **Channel** to **AI assistant action** and **Third-party MCP agent**, and set **Date range** to last week.
* **"Did anyone try something they weren't allowed to?"** Set **Result** to **Denied**.
* **"Show me the full history of one device."** Paste the device ID into **Object ID**.

## How Long Are Audit Log Entries Kept?

Every entry is kept for **12 months**. Entries older than that are removed once a month, so the oldest entry you can see is between 12 and 13 months old.

No one can edit or delete an entry through Kilo: not members, not admins and not the owner. The page has no edit or delete controls, and the server refuses changes to the log from every user. Entries leave the log only when they age out.

The Audit Trail has no export button.

## How to Give a User Access to the Audit Trail

The Audit Trail has its own permission with two levels: **View** or **No access**. There is no Edit level, because the log cannot be edited.

1. Open the user menu and click **Users**.
2. Find the user in the table and click **Edit**.
3. Under **Page access**, set **Audit Trail** to **View**.
4. Save the dialog.

New invitations start with **No access** to the Audit Trail, so you decide who can read the log. Give **View** to the people who answer to your auditors. For the full access model, see [Roles and Page Access](../account/roles-and-page-access.md) and [Managing Access](../account/managing-access.md).

The Audit Trail is part of every Kilo plan, including Free. It is hidden only if your organization has no active subscription at all.
