---
description: Create a new automation rule from scratch in the Kilo IoT Rules Engine — name it, design the workflow, save first.
---

# Creating Rules

Creating a rule means saving the workflow that Kilo will run in response to a sensor reading or a signal from a saved trigger. Its connected steps define what to check and what to do, such as raise an alarm or run a configured device command. This guide takes you from a new rule to its first saved draft.

If you need to **create a trigger**, use **Rules Engine → Triggers → Add trigger**. A trigger is the separate monitoring condition and can be saved before a rule exists. [Triggers](triggers.md) explains how to connect it to the responding workflow.

Have the source sensor or saved trigger ready, along with any alarm definition or device command the workflow will use. Saving the draft preserves the design; [building and deploying](builds-artifacts-and-deployment.md) are separate steps before it runs.

## Prerequisites

- You have edit permissions for the Rules Engine in your organization
- Your organization has not reached its subscription rule limit

## Step by step

### 1. Open the rule creation page

From the Rules Engine page, click **Add Rule**. This opens a new rule editor at `/rules/create`, with an empty name field and a starter diagram — a **Start** event already connected to an **End** event.

<figure><img src="../../.gitbook/assets/rules-create-blank.jpg" alt="A new rule in the editor with an empty name field and a Start event connected to an End event"><figcaption></figcaption></figure>

### 2. Name your rule

The rule name field is at the top of the editor. Click it and type a descriptive name — up to 60 characters. Choose a name that tells your team what the rule monitors and why.

Good naming conventions for operations:
- "Cold storage — temperature breach" 
- "Warehouse B — humidity alert"
- "CO2 monitor — threshold escalation"

### 3. Add a description (optional)

Click the three-dot menu (⋮) next to the rule name and select **Edit description**. A dialog opens with a text area — up to 1,000 characters. Use this to explain the rule's purpose, which facility or zone it covers, or any operational context your team should know.

### 4. Build the workflow

The editor opens with a Start event and an End event already on the canvas. A complete rule needs at least:

1. A **Start Event** — the entry point that uses one sensor's readings, a saved trigger condition or a schedule
2. One or more processing nodes (Script Tasks, Gateways, Enrichment, [Set Alarm](node-reference.md#set-alarm))
3. An **End Event** — at least one termination point

Drag nodes from the palette on the left side of the canvas. Connect them with flows (arrows) to define the execution order.

For many rules, this visual structure is the main work: Start Event, one or two decision or transformation steps, then Set Alarm or End Event. When the rule needs exact logic, specific fields accept CEL expressions — for example gateway conditions, Script Task logic, alarm motivation messages, or advanced inputs/outputs. Through CEL, even complex scenarios are possible: multi-step escalation, cross-sensor comparisons, computed derived values, and dynamic alert messages that include live readings.

For a detailed walkthrough of the canvas and available tools, see [Visual Editor](visual-editor.md). For the full list of node types and their configuration, see [Node Reference](node-reference.md).

### 5. Configure the Start Event

Select the Start Event node and click the **pencil** icon that appears beneath it — that opens its properties panel on the right. First choose what starts the rule:

- **Start source** — **Sensor reading** uses incoming readings from one selected sensor. **Trigger condition** uses signals from a saved [trigger](triggers.md), including further signals while it remains active. **Trigger schedule** starts the rule at a set time, such as every morning at 7. The rule must be running, and its active hours still apply. A trigger can act immediately or after a duration, and it can evaluate one device or several devices independently.

A Start Event uses one source at a time.

**With Start source set to Sensor reading**, configure:

- **Device** — Select the device that triggers this rule (searchable dropdown)
- **Sensor** — Select which sensor on that device to monitor (dropdown, enabled after choosing a device)

**With Start source set to Trigger condition**, the Device and Sensor fields are replaced by a single **Trigger condition** selector. Pick the trigger you built on the [Triggers](triggers.md) tab. This is the path for a condition that must be evaluated before the rule starts, whether that condition is immediate or delayed and whether it watches one device or many. The trigger signal does not contain one sensor-event value, so `vars.value` is unavailable; `vars.device_name` identifies the watched device that met the condition.

**With Start source set to Trigger schedule**, select a saved schedule. The panel shows the next run of this rule. A scheduled run carries no reading, so `vars.value` is unavailable: add an [Enrichment](node-reference.md#enrichment) step to read a sensor. See [How Do I Start a Rule at a Set Time?](triggers.md#how-do-i-start-a-rule-at-a-set-time)

The selector does not create a trigger. If the trigger does not exist yet, save your work before leaving the editor, open **Rules Engine → Triggers**, create it, and then return to this rule. After selecting it, click **Save** at the bottom of the Start Event panel to apply the source to the diagram.

Optionally, you can:
- **Active hours** — Toggle to restrict the rule to a specific window ("The rule acts only during these hours, including scheduled runs"). Click **Change schedule** to pick the days and the From/To times, and set the **Time Zone** they are measured in. Active hours are not another start source: they limit when the source you already chose may run the rule. With a duration trigger, the trigger decides when its condition becomes active and the active hours decide whether the rule may run when it processes a signal. Reaching the start of the window does not itself run the rule.
- **Add inputs/outputs** — Advanced CEL expressions for data transformation at the Start Event

See [Node Reference](node-reference.md) for full Start Event configuration details.

### 6. Save your rule

After saving the Start Event panel, click the separate **Save** button in the top-right corner of the editor. The rule is saved as a new version (version 1). The autosave indicator shows "Saved" when the save completes.

After saving, the editor switches from creation mode to edit mode. You now have access to the **History** tab, the **Build** button, and the full actions menu.

### 7. Build and deploy (when ready)

Saving a rule does not deploy it. To run the rule against live sensor data, you need to build and deploy it. See [Builds, Artifacts, and Deployment](builds-artifacts-and-deployment.md) for the deployment workflow.

## What happens after creation

- The rule appears in the Rules tab of the Rules Engine page
- Version 1 is recorded in the version history
- You hold an edit lock on the rule — others will see the lock icon
- Autosave is active — changes are saved periodically while you work
- The rule is **not running** until you explicitly build and deploy it

## Next steps

- [Visual Editor](visual-editor.md) — Learn the canvas tools, palette, and properties panel
- [Node Reference](node-reference.md) — See all available node types and how to configure them
- [Builds, Artifacts, and Deployment](builds-artifacts-and-deployment.md) — Build and deploy your rule to production
