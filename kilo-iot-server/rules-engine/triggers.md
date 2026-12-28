---
description: Learn how triggers start Kilo rules, either when device readings meet a condition or at a set time, to raise alarms or control devices.
---

# How to Create a Trigger in the Rules Engine

A **trigger** watches readings from your devices and detects a condition you choose. For example, it can detect that a cold room is too warm or that a loading-bay door has been left open for ten minutes. You choose the devices, the condition to look for, and whether it should be detected immediately or only after it lasts for a set time.

When the condition is met, the trigger can start a **rule**: the steps Kilo carries out in response. For a cold room, the trigger checks the temperature and the wait; the rule might raise an alarm for the operations team. A different rule could send a command to a device that supports it.

A trigger can also be a **schedule**: it then starts the rule at a set time, for example every morning at 7, without waiting for a reading. See [How Do I Start a Rule at a Set Time?](#how-do-i-start-a-rule-at-a-set-time)

You save the trigger and the rule separately, then connect them. You can create a trigger before any rule exists. Saving the trigger alone does not send an alert or control a device.

## What is the difference between a trigger and a rule?

The trigger detects the situation; the rule defines the response. Both belong to **Rules Engine**, in separate **Triggers** and **Rules** tabs.

| Part | What you set up |
|---|---|
| **Trigger** | The readings to watch, the condition they must meet, the timing, and when the condition returns to normal. |
| **Rule** | The response: for example, raise an alarm, check another reading, or send a device command. |
| **Start Event** | The first node in the rule's diagram. Its **Start source** selects what can start that rule. |

One trigger can start several rules. An **alarm definition** is separate: it specifies how an alarm is handled and delivered. A rule uses a **Set Alarm** step to raise it.

## When Should I Use a Trigger Instead of a Rule?

Use a trigger when you want Kilo to check a condition before starting the response. Choose **Immediately** for a condition such as a detected leak, or **Only if it lasts** to ignore a brief temperature rise during loading. One trigger can apply the same condition to several devices, with a separate state and wait for each.

A rule can also start directly from a sensor. In its Start Event, choose:

| Start source | Use it when |
|---|---|
| **Sensor reading** | You want incoming readings from one sensor to start the rule, with comparisons and decisions inside that rule. No saved trigger is needed. |
| **Trigger condition** | You want a saved trigger to check the condition and timing first, for one or several devices. |
| **Trigger schedule** | You want the rule to run at a set time, whether or not a sensor has sent anything. |

Selecting a device and sensor under **Sensor reading** does not create a trigger. A rule uses one start source at a time. With any source, the rule must be running, and its active hours still apply. Kilo checks every reading that arrives, even when two arrive within a few seconds. Only device commands are limited: the same **Execute Command** step sends at most one command every 10 seconds.

## What Do I Need Before Creating a Trigger?

- Select the organization containing your devices. You need Rules Engine write access to create or edit a trigger. Members with view-only access see the **Add trigger** button, and the **Create trigger** button on an empty Triggers tab, grayed out with a hint explaining why; the same applies to **Create Rule** on an empty Rules tab, which is also disabled when your plan's rule limit is reached.
- Check that the required readings are arriving and mapped. A **normalized key** is the common name Kilo uses for a reading, such as temperature, so the same condition can work across different devices. See [Metrics](../devices/metric-templates.md).
- Use the reading's actual type, unit, and values. A door might report text such as `open`, a Boolean value, or a number, depending on its mapping.
- If two sensors on one device answer the same key, resolve the ambiguity on that device's **Mapping** tab. The trigger form links to that tab; it does not offer a selector for choosing between those sensors.

You do not need an existing rule or alarm definition to save the trigger. Set up an [alarm definition](../alarm/README.md) when you add an alarm response.

## How Do I Create a Trigger?

This example watches a temperature reading above an illustrative limit of **8°C for ten minutes**. Use the unit and operating limit appropriate to your own equipment.

1. Open **Rules Engine → Triggers**, click **Add trigger** and choose **Condition**.
2. Enter a **Name**, such as `Cold room too warm`. A name made only of spaces is not accepted, and **Create trigger** stays disabled until you enter a real name.
3. Under **What should start the rule?**, click **Add normalized key** and choose the temperature key used by your device.
4. Under **Is**, choose **is greater than**. Enter `8` under **Value** if the reading is in degrees Celsius and that is your chosen limit.
5. Under **When should it start?**, choose **Only if it lasts**, enter `10`, and select **minutes**. Choose **Immediately** instead when no wait is needed.
6. Leave **Clear by a separate condition** off for this first example. The trigger will return to normal when the reported temperature no longer exceeds the limit. Use [Trigger Timing](triggers/trigger-timing.md#when-the-condition-returns-to-normal) for a different recovery threshold or wait.
7. Under **Devices**, select the device to watch.
8. Review **How this trigger will run**. **Evaluated device** names the device being watched; **Uses** lists its input readings, including any shared readings. Resolve any reported problem before saving.
9. Click **Create trigger**.

The form closes and returns to the **Triggers** list, which shows every trigger in your organization. The **Kind** column shows **Condition** for a trigger that watches device readings, like this one. Your trigger is saved and can monitor incoming data. It has not created a rule. Continue below to configure the response.

<figure><img src="../../.gitbook/assets/trigger-time-window.jpg" alt="Kilo trigger form comparing temperature with 8 and waiting ten minutes"><figcaption>The condition and timing are configured together. Devices are selected further down the form.</figcaption></figure>

### How Do I Build a Condition From Several Checks?

Numeric readings support **equals**, **is greater than**, and **is less than**. Text and Boolean readings support **equals**. The value field follows the reading's type. A **Reported over the last … days** hint shows observed values or a range; it is not a complete list of allowed values or a recommended threshold.

**Add check on ‹key›** adds another comparison for the same reading. For example, use two checks joined by **AND** to require a temperature above `2` and below `8`. **Add normalized key** adds another kind of reading, such as whether equipment is running.

**AND** requires every check to match; **OR** requires at least one to match. There is a separate AND/OR choice between reading keys. These choices combine inputs for each watched device, not the watched devices into one collective condition. Every required key still needs a valid input. See [One Trigger for Multiple Devices](triggers/multiple-devices.md).

A trigger supports up to **10 distinct keys** across its starting and optional clear conditions; the form tells you when you reach that limit. For a delayed condition, choose **Only if it lasts**, enter an amount and pick a unit. The amount must be greater than zero. The platform may apply further limits on how many devices one trigger can watch and how long a wait can last, and the form reports them when you save.

## How Do I Connect a Trigger to a Running Rule?

1. Open **Rules Engine → Rules**. Click **Add Rule**, or edit the rule that should respond.
2. Select the **Start Event**, the first node already on the diagram, and click the pencil beneath it.
3. Set **Start source** to **Trigger condition**, then select the trigger you saved.
4. Click **Save** in the Start Event panel.
5. Add and connect the response steps. For an alert, configure a **Set Alarm** node with an alarm definition and a message, then connect the flow to an End Event. See [Node Reference](node-reference.md#set-alarm).
6. Save the rule, then [build and deploy it](builds-artifacts-and-deployment.md). Deployment makes the saved rule available to run; confirm that it is running.

The trigger itself needs no Build or Deploy step. In the current editor, you select a saved trigger only in the Start Event, not in gateways or action nodes further along the diagram.

<figure><img src="../../.gitbook/assets/rule-start-source.jpg" alt="Kilo Start Event properties selecting a saved trigger as the rule's start source"><figcaption>Select the saved trigger in the rule's Start Event.</figcaption></figure>

## How Do I Check That My Trigger Works?

Use a test device and an alert-only rule before connecting commands that operate equipment.

1. Confirm that the device's mapped reading is arriving with the expected value and unit.
2. Produce a matching reading on the test device. For a delayed trigger, allow the full duration; a reported non-matching condition breaks the qualifying period.
3. Check the rule's [execution history](debugging-rules.md) and **Alarm → Inbox**. If the rule raises an alarm but no notification arrives, check the alarm's recipients and delivery settings.
4. Produce a normal reading and check the expected clearing behavior. Test a brief matching period followed by a normal reading as well.

The trigger uses received data. Silence alone does not cancel its wait. Further qualifying readings can also start the rule again while the condition remains active. [Trigger Timing](triggers/trigger-timing.md) explains both behaviors.

## How Do I Start a Rule at a Set Time?

Use a schedule trigger when something should happen by the clock: a cold room check every morning at 7, a weekly reminder, or a pump that runs every night.

1. Open **Rules Engine → Triggers**, click **Add trigger** and choose **Schedule**.
2. Enter a **Name**, such as `Cold room check every morning`.
3. Under **Repeat**, choose **Every day**, **Every week**, **Every 2 weeks**, **Every month**, **Every year** or **Custom range** (every so many days, weeks or months). For weeks, pick the days. For months, enter the day: in a shorter month, the schedule runs on its last day.
4. Enter the time under **At** and choose the **Time zone**. The schedule follows the clock of that region, including daylight saving time.
5. Under **If a run is missed**, choose **Run late, within 1 hour** or **Skip**.
6. Check the dates under **Next run**, then click **Create trigger**.

<figure><img src="../../.gitbook/assets/kilo-rule-set-time.jpg" alt="The Create schedule trigger window in Kilo: every day at 07:00, Europe/Berlin, with the next three runs"><figcaption><p>Kilo shows when the schedule will run next.</p></figcaption></figure>

Now connect it to a rule: in the rule's **Start Event**, set **Start source** to **Trigger schedule** and select the schedule. The panel shows the next run of this rule. Save, build and deploy the rule: it runs only when deployed.

A schedule runs at most once a day and carries no reading, so `vars.value` is not available. To check a sensor, add an [Enrichment](node-reference.md#enrichment) step that reads its latest value, or its [average over a period](node-reference.md#calculate-a-value-over-time). If the rule has **Active hours**, runs outside them are skipped.

## How Do I Edit or Delete a Trigger?

On **Rules Engine → Triggers**, click **Edit**, change the settings, and click **Save changes**. If Kilo displays a countdown-reset warning, review it before confirming **Save**. Affected waits must qualify again. All rules connected to this trigger use its updated condition; the trigger has no separate deployment step.

When removing a watched device, review any active alarm for that device. Removing it stops that trigger from watching it and requests clearing of its associated active trigger alarm.

### How Do I Delete a Trigger That a Rule Still Uses?

A trigger selected in a running rule cannot be deleted, so a rule never loses its start source while it is live. To delete such a trigger:

1. On **Rules Engine → Triggers**, click the trigger's trash icon.
2. If a running rule uses it, the dialog **Can't delete "‹trigger name›"** opens: "It is selected in these running rules. Stop these rules or pick another trigger in them first." It lists those rules. Click **OK**.
3. Open each listed rule and either stop it or select a different trigger in its Start Event, then save, build and deploy the change.
4. Return to **Triggers**, click the trash icon again and confirm **Delete**.

If the check itself fails, Kilo shows **Couldn't check the rules that use this trigger. Try again** and does not delete anything.

Once deleted, monitoring stops, pending waits end, and connected rules stop receiving its signals. The rules remain saved. Trigger deletion cannot be undone through the rules' **Trash** tab, and it does not reverse commands already sent.

Deleting a trigger does not close the alarms it caused. Before you delete one, stop the rules that use it, check **Alarm → Inbox**, and resolve any remaining incidents yourself after confirming the situation. Clearing an active trigger or removing a watched device can still request resolution of associated alarms through connected rules that are running.

## Why Is My Trigger Not Working?

| Problem | What to check |
|---|---|
| A device is missing or unavailable | Check its **Mapping** tab. At least one required key must have a sensor with an incoming source mapping. Resolve duplicate sensors for the same key there. |
| The preview reports a missing or ambiguous input | Every key needs an input. For shared readings, use one provider per shared key or supply that key on every watched device. Review [device selection](triggers/multiple-devices.md). |
| A warning appears beside a saved trigger | Its telemetry mapping has changed. Review the device's mapping, then edit the trigger and check its readings, devices, and preview before saving. |
| Saving is disabled | Complete the name, values, duration, and device selection. If the form says the condition cannot be displayed, it cannot safely edit that trigger. |
| A trigger is missing from the list or Start Event selector | Both show every trigger in the selected organization. Check that you are in the right organization, then type part of the name in the selector. If the Triggers tab shows **Failed to load the triggers. Reload the page to try again.**, reload the page. |
| Saving says **A device or sensor in this trigger is not available. Check the devices of the trigger** | A watched device was deleted, or a sensor it relied on is no longer available. Remove or replace that device under **Devices**, check its mapping, and save again. |
| **Delete** says the trigger is selected in running rules | Stop those rules or select another trigger in their Start Event first. See [How Do I Delete a Trigger That a Rule Still Uses?](#how-do-i-delete-a-trigger-that-a-rule-still-uses) |
| **Add trigger** or **Create trigger** is grayed out | You have view-only access to Rules Engine. Ask an organization owner or administrator for write access. |
| The trigger is saved but nothing happens | Connect it to a deployed, running rule. Check incoming readings, the qualifying duration, the rule's **Active hours**, and execution history. Saving a trigger alone sets up no response. |
| The response happens again | Active triggers can signal again on further readings. Account for repeated execution when configuring commands; alarm notification intervals are separate. |

## What Data Does a Trigger-Started Rule Receive?

To name the affected device in an alarm's **Motivation Message**, use:

```cel
"Cold room needs attention: " + vars.device_name
```

Kilo does not add that name automatically. A trigger-started rule receives device and trigger identity information, but **no `vars.value`**. Replace expressions that require it before switching a rule from **Sensor reading** to **Trigger condition**; use enrichment when another reading is needed.

`vars.timestamp` is the activation time in whole Unix seconds. Repeated signals for the same active occurrence retain that time; it is not the time of the latest reading or each subsequent rule run. See [CEL Reference](cel-reference.md#available-after-the-start-event) for the full variable list.

## Where Can I Learn More About Triggers?

- [Trigger Timing](triggers/trigger-timing.md) — waits, clearing, repeated responses, and active hours
- [One Trigger for Multiple Devices](triggers/multiple-devices.md) — device selection and shared readings
- [Creating Rules](creating-rules.md) — design and save the response
