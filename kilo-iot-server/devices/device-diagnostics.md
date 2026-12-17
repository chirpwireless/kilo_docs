---
description: Read a device's reception status, pipeline, and event feed to find out why telemetry isn't arriving.
---

# Device Diagnostics

Commissioning a sensor is the moment when a deployment is most likely to go quiet. The device is registered, the profile looks right, the mapping table is filled in — and nothing appears on the dashboard. The question that follows is always the same: is the hardware asleep, is the radio out of range, is the payload arriving but landing nowhere, or is everything working and the device simply hasn't reached its next scheduled report?

Device diagnostics answers that question directly. Instead of leaving you to infer the state of the integration from an empty chart, the platform reports what it has actually seen from the device — whether a message reached the server, whether the keys inside it matched your sensors, and whether the resulting values were written to history. Each unhealthy state comes with the specific thing to check and a shortcut to the screen where you fix it.

## Why it matters

Without diagnostics, a silent device is indistinguishable from a misconfigured one. An engineer commissioning fifty cold chain probes across a distribution center has no way to tell the difference between a probe that is out of gateway range and a probe that is transmitting perfectly into a mapping that was never completed. Both look like an empty dashboard, and both cost a site visit.

Diagnostics separates those cases at the source. A probe that has joined the network but sent no uplinks is a radio or scheduling question. A probe whose payload is decoding into keys that were never mapped is a two-minute fix from your desk. Knowing which one you are looking at is the whole point.

## Where to find it

Open the device and switch to the **Connection** tab. Diagnostics appears alongside the connection settings, in three blocks:

| Block | What it answers |
|---|---|
| **Reception status** | Is data arriving right now, and is it being kept? |
| **Pipeline** | Over the recent window, how far did messages get — routed, mapped, stored? |
| **Event feed** | Message by message, what happened and when? |

Read them in that order. Reception status gives you the verdict, Pipeline gives you the pattern, and the Event feed gives you the individual evidence.

## Reception status

The reception status block resolves the device's whole ingestion path into one state, with a short line of supporting detail beneath it. A **RECEPTION** heading marks the block, and a **LIVE** or **NO DATA** indicator (shown as **Live** or **Idle** in compact form) reflects whether traffic is currently flowing.

While the block is loading you see **Loading reception status…**. If the diagnostic data cannot be retrieved, the block reads **Diagnostics unavailable** — the device itself is unaffected; retry the tab.

### The states, and what to do about each

| Status | What it means | Your next step |
|---|---|---|
| **Receiving & storing** | The healthy state. The supporting line reads `{{count}} sensors mapped · last value {{last}}`. Messages arrive, keys match your sensors, and values are being written to history. | Nothing. If the line also says `{{count}} more keys available, unmapped`, the device is sending fields you have not mapped yet — worth reviewing if you want them on dashboards. |
| **Sending data — set up mapping to keep it** | The device is transmitting and its payload decodes cleanly — `{{count}} keys decoded · none mapped yet` — but no key is connected to a sensor, so nothing is retained. | Use **Set up mapping** or **Map a key** to open the mapping and connect at least one incoming key to a sensor. Values start accumulating from the next message onward. |
| **Data arrives but nothing is stored** | *"Data is arriving but nothing is stored yet."* Messages reach the platform, but no value survives to history — typically a mapping gap or a decoder producing different keys than the ones your sensors expect. | Click **Fix mapping**. Compare the keys in the Event feed against your mapped sensors. If the keys look wrong rather than merely unmapped, check the payload decoder on this tab. |
| **Hasn't reported — device looks offline** | *"Device was reporting but has gone quiet."* The device worked before and has stopped. The supporting line — `Expected every {{interval}} {{unit}} · last seen {{last}}` — tells you the schedule the platform is measuring against. | This is field work: check the device power or battery, confirm it is still within range of a gateway, and make sure the sending schedule has not changed. If the device's real schedule changed, correct **Data sending interval** on this tab so it is not flagged unnecessarily. |
| **Waiting for first data** / **Waiting for the first uplink** / **No uplinks received yet** | The device record exists but the platform has never received anything from it. | Give it one reporting interval to transmit. If the window passes, work through **WHAT TO CHECK** below — and if the unit was ever used on another network, see [Before anything arrives: joining the network](#before-anything-arrives-joining-the-network). |
| **Reached network — waiting for data** | `Joined the network · no uplinks yet`. For a LoRaWAN device this is good news: credentials are correct and the radio link works. The device has simply not sent a payload yet. | Wait one reporting interval. If it stays here, the device is joining but not transmitting — check its sending schedule and power state. |

**The status keeps itself current.** You do not need to reload the page to see a change. Last-seen time is re-read about every 30 seconds while the page is open, and the label and status dot age on their own clock, so a device that has stopped reporting moves from green to gray in front of you instead of sitting on "Just now" until someone refreshes. A device that sends once a minute stays green between readings. The same live status is used in the Devices list, text widgets, info cards and the devices listed inside an application.

One more supporting line appears when a device is configured but idle: `{{count}} sensors configured · 0 receiving values`. Your sensors exist, but none of them is being fed. Treat it the same way as *Data arrives but nothing is stored* — the mapping is where to look.

### Before anything arrives: joining the network

The reception states above describe a lifecycle, and it is worth reading them in order:

**Waiting for first data** → **Reached network — waiting for data** → **Receiving & storing**

The step between the first two is the one that catches people out, because it happens entirely on the device side and the platform can only wait for it.

An LPWAN device is not simply "configured" onto a network — it has to **join** one. A LoRaWAN device sends a **join request**, the network server validates it against the DevEUI and AppKey you registered, and answers with a join accept. Only then does the device have a session and start sending uplinks. A MIOTY endpoint does the equivalent: it **attaches** through a base station, which is what moves the platform to *Reached network — waiting for data*. Until that handshake happens, a device record on the platform is just a record — correct credentials and all.

**A device belongs to one network at a time.** This is the part that surprises people. A device that was previously commissioned somewhere else — a unit returned from another site, hardware bought second-hand, a sensor that was on a different platform or a previous operator's network, or a demo unit that came back from a trade stand — is still joined to that network. It will not join yours simply because you registered it here. It is not looking for a new network; as far as its firmware is concerned it already has one.

The symptom is distinctive: the device sits on **Waiting for first data** indefinitely while every setting you can check is correct. The DevEUI matches. The AppKey matches. It is powered, it is in range, and the reporting interval has come and gone several times. Nothing in **WHAT TO CHECK** resolves it, because none of those things is wrong.

The fix is to **reset the device** so it sends a fresh join request. The procedure is manufacturer-specific — a magnet swipe, a button hold, a reed switch, a power cycle of a particular length, or a downlink command — so check the vendor's instructions for your model rather than guessing. Some devices distinguish a plain restart from a full rejoin, and only the latter clears the previous session.

Once it re-joins, the status moves to *Reached network — waiting for data* and then to *Receiving & storing* on the device's next scheduled transmission.

Two related cases worth recognizing:

* **A device that joined once and then stopped** is a different problem. That is *Hasn't reported — device looks offline*, and it points at power, range, or schedule — not at joining. A device does not silently un-join.
* **A device that keeps returning to *Waiting for first data*** after a successful join usually means the credentials on the platform and the credentials burned into the device disagree in a way that lets the join fail quietly. Re-enter the DevEUI and AppKey — [Scan QR code](registering-devices.md) removes the transcription risk — and reset the device again.

### WHAT TO CHECK and WHILE YOU WAIT

Alongside an unhealthy or pending status, the platform lists the relevant checks under a **WHAT TO CHECK** heading, and — when the state is simply early — the shorter **WHILE YOU WAIT** list. The items you will see include:

* Confirm the device is powered on and transmitting
* Check the device power or battery
* Make sure it is within range of a gateway / Confirm it is still within range of a gateway
* Check that AppKey and DevEUI match the device
* Check the payload decoder matches this device
* Check that the connection settings are correct
* Confirm the device is sending on its schedule
* Make sure the sending schedule has not changed
* Give it one reporting interval to transmit
* Map at least one incoming key to a sensor

The list is state-aware, so it is worth reading rather than skimming: a device that has joined the network will not be asked about AppKey and DevEUI, because that question is already answered.

One thing the list cannot tell you is whether the device is still joined to a network it was used on before yours — that is invisible from the platform's side. If every item here checks out and the device has still never reported, that is the case to suspect: see [Before anything arrives: joining the network](#before-anything-arrives-joining-the-network).

Every item points at a setting you control. AppKey, DevEUI, the payload decoder, and the connection settings all live on this same **Connection** tab. The sending schedule is set on the device itself and mirrored into **Data sending interval** — see [Device Management](device-management.md). Mapping lives on the **Mapping** tab, and the **Fix**, **Fix mapping**, **Set up mapping**, and **Map a key** actions take you there directly.

### MQTT devices

MQTT integrations have their own reception states, because there are two links to verify — the platform's connection to your broker, and the device's publishing behavior on it. Two fields frame the diagnosis: **Expected topic** shows the topic the device record is configured for, and **Published to** shows the topic a message actually arrived on.

| What you see | What it means | Your next step |
|---|---|---|
| **Broker connected** — *"Your broker is reachable and Kilo is subscribed"* | The connector side is healthy. | Move on to the device side. |
| **Connecting to your broker…** | The subscription is being established. | Give it a moment. If it persists, verify the connector settings. |
| **Kilo can't reach your broker** — *"Check the broker URL and credentials in the connector settings."* | The platform cannot establish the subscription, so no device on this connector can deliver data. | Open the connector and correct the broker URL and credentials. See [MQTT Troubleshooting](../connectors/mqtt/troubleshooting.md). |
| **Waiting for messages from your broker…** | The subscription is live on a connector that uses your own broker; nothing has been delivered yet. The checks listed: your broker is reachable and Kilo is subscribed, the device publishes to the expected topic, the device ID resolves as configured. | Wait one reporting interval, then work through those three checks. |
| **Waiting for the device to publish to the Kilo broker…** | The subscription is live; this device has not published yet. | Wait one reporting interval, then confirm the device is running and pointed at the right broker. |
| **A message arrived on a topic this device isn't set up for** — *"Update the topic above, or change where the device publishes."* | A publish reached the platform but its topic does not match this device record. Compare **Published to** against **Expected topic**. | Correct the topic on this tab to match what the device actually publishes, or reconfigure the device to publish to the expected topic. |
| **No publish topic is configured yet — set one above.** | The device record has no topic to match against. | Set the publish topic on this tab. |

When the device is publishing correctly, the block confirms the conditions that had to be true for the message to land: *"The device publishes to the expected topic"*, *"The payload is valid JSON"*, *"The device ID resolves as configured"*, and — for devices using platform-issued credentials — *"It is connected with its generated MQTT credentials"*.

<figure><img src="../../.gitbook/assets/device-reception-status.jpg" alt="The reception banner reading Receiving and storing, live, with the mapped sensor count and last value time"><figcaption></figcaption></figure>

## Pipeline

The Pipeline block counts how far messages got over the recent period, broken down into **Routed**, **Mapped**, and **Stored**.

These counts are a rolling recent window, not a lifetime total. The window is stated in the block's own label — **Stats over the last {{days}} days** — so read that label before drawing conclusions. A device that was misconfigured last quarter and fixed last week will show clean counts here; the window has moved past the incident.

Read the three numbers as a funnel:

* **Routed high, Mapped zero** — messages are arriving and being matched to this device, but no key is connected to a sensor. Mapping is the fix.
* **Mapped high, Stored zero** — keys matched but values did not persist. Check the mapping rows and the sensor types they point at.
* **All three zero** — nothing has reached this device record at all. This is a reception problem, not a mapping problem; go back to the reception status block.
* **All three tracking together** — the integration is healthy.

If the block reads **No pipeline data**, the platform has nothing to count for this device in the current window — the same conclusion as all three at zero.

## Event feed

The Event feed is the message-by-message record behind the summary. Where the pipeline counts tell you *how often*, the feed tells you *which message, when, and why*.

| Column | What it shows |
|---|---|
| **Time** | When the platform processed the event |
| **Stage** | Which step of the pipeline the row describes — Routed, Mapped, Converted, or Stored |
| **Outcome** | Whether that step succeeded — OK, Skipped, Truncated, Dropped, or Error |
| **Detail** | The specifics for that step |

Before any data exists you see **No events yet** and *"Events will appear here once the device sends data."* — expected for a device that has not transmitted.

The feed loads in pages. Click **Load more** to fetch the next page; it shows **Loading…** while fetching and **All records loaded** once you have reached the end of the available history. Individual rows offer **Details** to expand the full context of an event and **Hide** to collapse it again. **See reception status** takes you back to the summary block at the top.

### What these statuses mean

The feed includes its own legend under the heading **What these statuses mean**:

| Term | Meaning |
|---|---|
| **Routed** | The message reached the platform and was matched to this device. |
| **Mapped** | Incoming keys were matched to your configured sensors. |
| **Converted** | Sensor values were adjusted to the type each sensor expects. |
| **Stored** | Sensor values were saved to history. |
| **OK** | This step completed successfully. |
| **Skipped** | Intentionally not processed (for example, no matching mapping or an unexpected topic). Not necessarily an error. |
| **Truncated** | The value was adjusted to fit the declared sensor type and saved with some loss. |
| **Dropped** | The value did not match the declared sensor type and was not saved. |
| **Error** | This step failed and needs attention. |

**Skipped is the row that misleads people.** It is not a failure — it is the platform telling you it made a deliberate decision. A `Mapped / Skipped` row means a key arrived that no sensor claims; if that key matters to you, map it. If it does not, the row is correct behavior and you can ignore it. An `Error` row is the opposite: something broke and the message did not complete its step. Expand it with **Details** and act on what it reports.

### Why was a value skipped or dropped?

Two kinds of rows tell you in plain words why a value did not reach history, and take you straight to the fix:

| Row title | What it means | What the row offers |
|---|---|---|
| **Key "{key}" is not mapped** | The device sent this key, but no sensor on **Mapping** uses it. The detail reads *Data from this key is not stored until it is mapped on the Mapping tab.* | **→ Open Mapping** |
| **Value type does not match the mapping** | The key is mapped, but its value does not fit the sensor's type. One line per key shows what was expected and what arrived, for example `state: expected Boolean, received "ON"`, followed by *Pick a metric of the matching type for this key on the Mapping tab.* | **→ Open Mapping** |

To fix either one:

1. On the device's **Connection** tab, scroll to **Event feed** and find the **Skipped** or **Dropped** row.
2. Click **Details** to read the key and the reason.
3. Click **→ Open Mapping**. The **Mapping** tab opens.
4. For an unmapped key, click **Add key**, choose a **Normalized key**, and pick the key in **Device data key**. For a type mismatch, pick a metric whose **Type** matches the value the device sends; for example, `ON`/`OFF` text needs a String metric.
5. Click **Save** and wait for the next message. Values are stored from that message onward.

The feed for a device shows only that device's own messages. A message on a topic that no device on the connection is set up for appears only on the device most likely to have sent it, so neighbors on the same connector never see each other's stray messages.

<figure><img src="../../.gitbook/assets/device-event-feed.jpg" alt="The event feed listing each stage with its outcome and detail, showing routed and stored measurements"><figcaption></figcaption></figure>

## Reading the feed to fix a device

A practical sequence when a device is not delivering data:

1. Open the device and go to the **Connection** tab.
2. Read the reception status. If it names a specific problem — unmapped keys, an unexpected topic, an unreachable broker — use the action button next to it (**Fix**, **Fix mapping**, **Set up mapping**, **Map a key**) and resolve it there.
3. If the status says the device is waiting or quiet, check the supporting line for the interval and last-seen time, then work through **WHAT TO CHECK**.
4. Look at the Pipeline counts to see where in the funnel messages stop, keeping the window in the **Stats over the last {{days}} days** label in mind.
5. Open the Event feed and find the most recent rows at that stage. Expand a row with **Details** to see exactly which key or topic was involved.
6. Apply the fix, then wait for one reporting interval and re-read the block. Values are stored from the next qualifying message onward — earlier messages are not reprocessed, so a fresh transmission is what confirms the repair.

Connector keys appear in the mapping automatically once the device transmits — you do not need to type them in. That is why the order matters: get the device transmitting first, then map what actually arrived.

## Connector diagnostics

Diagnostics also exists one level up, for MQTT connectors. Open **Connectors**, click a connector, and its page has two tabs: **Settings** and **Diagnostics**. Other connector types show **Settings** only. After you add an MQTT connector the app opens its **Diagnostics** tab straight away.

The **Diagnostics** tab stacks three sections, each answering a different question about every device on the connector:

* **Connection** — whether the platform can reach and use your broker. A status icon, a title and a line of detail. The states are the connector rows in the table above, plus **Connecting to your broker…** and **Broker connected**.
* **Incoming** — what is arriving on the connector. When messages show up on a topic no device is set up for, they are listed with a `{{count}} seen` figure so you can tell which topic to add or correct.
* **Activity** — the connector's recent event history. Before any traffic, it reads **No activity yet**. If the diagnostic data cannot be loaded, it reads **Diagnostics unavailable**.

To register a device against the connector, use **Add device** on the connector's row in the Connectors list.

Use connector diagnostics when *several* devices are silent at once. That pattern usually points at the connector or the broker, not the hardware. Use device diagnostics when one device is silent while its neighbors are fine.

For broker-side, TLS, authentication, and topic-routing problems, see [MQTT Troubleshooting](../connectors/mqtt/troubleshooting.md).

## Check a replacement source

After replacing hardware, the twin's old readings may still be visible. Check **Last update** to establish that the replacement is reporting now. Reception without stored values points to the decoding or mapping step: reconnect the replacement's fields to the retained measurement rows.

Keep the digital device while resolving the connection. Creating another twin or removing its measurements does not fix a missing transmission and separates the asset from its existing record. See [Replace a physical sensor](device-management.md#replace-a-physical-sensor).

## Tips

* **Set Data sending interval honestly.** Diagnostics measures "gone quiet" against the interval you entered. A probe that reports once a day but is configured as hourly will be flagged offline twenty-three times a day, and a genuinely dead sensor configured as monthly will stay green for weeks.
* **Check the reception status before opening a ticket.** *Sending data — set up mapping to keep it* is a desk fix. *Hasn't reported — device looks offline* is a site visit. The distinction is worth thirty seconds.
* **Watch the pipeline window during commissioning.** The counts cover the days named in the **Stats over the last {{days}} days** label, so a device fixed an hour ago still carries its failed messages in the count. Judge a fresh fix by the newest Event feed rows, not by the totals.
* **Unmapped keys are an opportunity, not an error.** When a healthy device reports `{{count}} more keys available, unmapped`, the hardware is sending measurements you are not yet using — a vibration sensor may be reporting temperature alongside it, at no extra cost in battery or airtime.
* **Diagnostics complements the Logs tab, it does not replace it.** Diagnostics explains *why* processing went the way it did. The Logs tab shows the stored measurement readings. See [Device Management](device-management.md).

## Readings rejected because of their type

A decoded key can reach the platform without producing a stored value. If its value cannot be converted to the mapped metric's type, the event feed reports **Value type does not match the mapping** with an **→ Open Mapping** button ([details](#why-was-a-value-skipped-or-dropped)); an Integer mapping also warns when it truncates decimals. Check the key, the template type, and the latest payload together. See [value conversion](payload-decoding.md#values-keep-the-form-the-device-sent).

Reception diagnostics uses the configured interval, or one hour when no valid interval is set. It is separate from the command screen's 30-minute last-seen check. A device with no last-seen time is waiting for data rather than proven offline.
