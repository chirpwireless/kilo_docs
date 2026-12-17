---
description: Bind sensors to Digital Building Twin objects, define color rules, open doors by a sensor value and move objects along a path — turn a 3D drawing into a live operational view.
---

# How to Bind Sensors to a Digital Building Twin

This is the step that makes a Digital Building Twin worth building. Up to now the model is a 3D drawing of a facility. Binding sensors turns it into a live operational view: a sensor reads "occupied" and the desk it's bound to turns red; a probe reports 14°C and the cold store it's bound to turns from green to amber.

A **binding** connects one sensor reading to one or more objects in the model, plus a set of color rules that decide what color those objects show at any given value. A binding can also move the building itself: it can open doors and windows by the reading, or move a machine along a path. This page covers building those connections.

## How do I open the Sensors panel?

On the bottom toolbar, click **Sensors**. The Sensors panel opens, headed **Source**. This is where every binding is configured.

<figure><img src="../../../../.gitbook/assets/dbt-sensors-panel.jpg" alt="The Sensors panel open on the right of the editor, headed Source, with Add datasource and the GPS Anchors section"><figcaption></figcaption></figure>

## How do I add a data source?

A data source is a device.

1. Click **Add datasource**. A new data-source card appears.
2. Click **Choose device** and pick the device whose readings you want to use.
3. The card now shows the device name. Add as many data sources as you need — one per device.

## How do I add a metric?

Each data source exposes the device's individual sensor readings as **metrics**.

1. On the data-source card, click **Add metric**.
2. In the **Device metric** dropdown, choose the reading you want — temperature, occupancy, fill level, status, and so on.
3. Repeat to add more metrics from the same device.

Each metric is one binding. A device with a temperature sensor and an occupancy sensor gives you two metrics, and you bind each to different objects.

## How do I bind a metric to objects?

1. On the metric, click **Configure**. The metric enters binding mode and its editor expands.
2. The editor shows the prompt **Click objects on the scene to bind them**.
3. Click any object in the 3D model — a desk, a parking spot, an AC unit, a wall, a whole floor zone. Each object you click is added to this metric, and appears in the editor's **Bound** list.
4. Bind as many objects as the reading should drive. To unbind one, remove it from the Bound list.
5. When you're done, click **Done**.

One metric can drive several objects at once — bind a single zone-temperature sensor to every desk in that zone and they all recolor together. The metric's **Bound** count shows how many objects it currently drives.

## How do I define sensor colors?

A binding's editor carries the color rules. Two things control what an object shows:

* **Unit** — a text field at the top of the binding editor (for example `°C` or `%`). Whatever you type is appended to the value, with no space added, on pins and in the test readout, so `13.4` with unit `°C` reads `13.4°C`.
* **Default color** — the color used when no condition matches. Set it with the **Default** color picker beside the **Unit** field.
* **Conditions** — the rules that map readings to colors. Click the **+** (**Add condition**) button next to the **Conditions** heading to create one; it adds a red condition named **Rule** covering 0 to 100, which you then edit. Each condition has:
  * a **color**,
  * a **Name** (a label like "Occupied," "Breach," "Warning"),
  * a **Data type** — **Number**, **String**, or **Boolean**,
  * and a value test that depends on the type:
    * **Number** — a **From** / **To** range. The condition matches when the reading falls inside it.
    * **String** — a single **Value**. The condition matches when the reading equals it exactly.
    * **Boolean** — a **True** / **False** setting. The condition matches when the reading matches it.

Conditions are evaluated in order, and the **first one that matches wins**. If none match, the object shows the default color. This is the same conditional-color system used by the Last Data, Chart, and Image widgets — see [Conditions](../conditions.md) for the full reference.

## How do I open doors and windows by a sensor value?

A door contact or a door actuator's angle can open doors and windows on screen, in proportion to the reading. Operators see at a glance which doors are open, and how far, right on the building plan.

1. On the metric that carries the reading, click **Configure**. The binding editor expands. Its sections run in this order: **Unit** and **Default** color, **Bound**, **Conditions**, **Opening**, **Motion**, and the **Value** test slider.
2. Turn on the **Opening** section. Its caption reads "Open doors and windows by this value", and picking starts right away: the prompt **Click doors or windows on the scene** appears.
3. Click one or several doors or windows in the 3D model, or their names in the **Scene** list on the left. Each one is added to the list under the section.
4. Click **Done** when you have picked everything. To add more later, click **Choose doors and windows**. To drop an item, use the remove control on its row. With nothing picked, the list shows **No doors or windows yet**.
5. Fill in **Value when closed** and **Value when fully open**. For an angle sensor that could be `0` and `90`; for a door contact that reports open or closed, `0` and `1`.
6. Save the editor.

<figure><img src="../../../../.gitbook/assets/kilo-dbt-binding-opening.jpg" alt="A furnished office in the Digital Building Twin editor with its doors standing open. The binding editor shows the Opening section turned on with six doors listed, Value when closed 0, Value when fully open 90, and the Value test slider at 65"><figcaption><p>Link doors to a reading in the Opening section.</p></figcaption></figure>

How the door follows the reading:

* The door opens by the share of the way the reading has traveled from the closed value to the open value. A reading halfway between them opens the door halfway. Readings beyond either value stop at fully closed or fully open.
* The scale can run either way: if your sensor reports a lower number when open, set **Value when fully open** below **Value when closed**.
* A hinged door swings up to 90 degrees.
* On/off readings count as 1 and 0, and numbers sent as text are read as numbers, so a plain open/closed contact works.
* Between two readings the door glides smoothly instead of jumping.
* While there is no reading, the door stays as you drew it in the editor. Opening never changes the saved scene, and a color the door gets from another binding is kept while it opens.
* The door behaves the same in the editor preview, on the dashboard and in an installed application.

Limits: only doors and windows that have something to open can be picked. A plain opening without a door leaf, and fixed, bay or bow windows, can't be picked. Doors open in the 3D view only, not in the 2D plan view.

## How do I move an object along a path by a sensor value?

A robot, a robot vacuum, a forklift, a cart or a car can travel along a straight path in the 3D scene as its position value changes. The dashboard then shows where the machine is, not only a number.

1. On the metric that carries the position, click **Configure**.
2. Turn on the **Motion** section. Its caption reads "Move an object along a path by this value".
3. Picking starts as soon as the section is on: the prompt **Click an object on the scene** appears. Click the object that should move, in the model or in the **Scene** list. Its name appears in the section; until you pick one, the section shows **No object yet**. To pick a different object later, click **Choose object**.
4. Click **Set end point**. The prompt **Click the end of the path on the scene** appears. Click the point on the floor where the path ends. The section shows its coordinates; until you set it, it shows **End point not set**. The path starts where the object stands now.
5. Fill in **Value at start** and **Value at end**: the readings that mean "at the start of the path" and "at the end of the path".
6. Optionally tick **Face the direction of travel**. Place the object facing the end point; it turns around on the way back.
7. Save the editor.

<figure><img src="../../../../.gitbook/assets/kilo-dbt-binding-motion.jpg" alt="A furnished office in the Digital Building Twin editor with a robot vacuum partway across the floor. The binding editor shows the Motion section turned on with Robot Vacuum chosen, the end point set, Value at start 0, Value at end 100, Face the direction of travel left unticked, and the Value test slider at 65"><figcaption><p>Move an object along a path in the Motion section.</p></figcaption></figure>

How the object follows the reading:

* Its position along the path is proportional to the reading, and stops at either end for readings beyond **Value at start** or **Value at end**.
* Between two readings it glides at a steady speed.
* While there is no reading, the object stays where you placed it.
* It moves the same way in the editor preview, on the dashboard and in an installed application.

Limits: each object can have one motion. Only free-standing catalog objects can move; objects attached to a wall or ceiling can't. The path is a straight line, and the object moves in the 3D view only, not in the 2D plan view.

## How do I test sensor colors?

A binding's editor includes a **Value** slider with the current value and unit shown beside it. It appears only while the bound sensor isn't sending live data. Drag the slider and watch the bound objects recolor, doors open and objects move in real time — it's the fastest way to confirm your setup before the model goes on a dashboard.

The slider runs from 0 to 100 for a binding that only has color conditions. When the binding uses **Opening** or **Motion**, the slider runs from the lowest to the highest of the values that binding reacts to: **Value when closed** and **Value when fully open**, **Value at start** and **Value at end**, and the **From** / **To** limits of its Number conditions. That way you can sweep every door position, every point on the path and every color without live data. Once the device is reporting, the binding shows the real **Current value**, rounded to at most two decimals for readability, and the model reflects live readings. The test value is never saved into the widget.

## What can I do with sensor bindings?

**Parking availability.** Bind an occupancy sensor's status metric to a parking spot. Add two String conditions: `occupied` → red, `vacant` → green. The bay shows its real-time state; a lot full of these reads at a glance.

**Cold-chain compliance.** Bind a temperature probe to the cold-store zone. Add Number conditions: 2–8°C green ("Compliant"), 8–12°C amber ("Warning"), set the default color red for anything above. A supervisor sees compliance status without opening a single device page.

**Equipment and HVAC fault visibility.** Bind a status sensor to an AC unit or a pump. A Boolean condition — fault `true` → red — turns the equipment red in the model the moment it faults, so the failure is located as well as flagged.

**Facility occupancy.** Bind motion or occupancy sensors to the desks or zones of an office floor. Occupied desks shade one color, free desks another — space utilization becomes a picture instead of a report.

**Automatic doors.** Bind a door actuator's angle to the entrance doors of a lobby with **Opening**: the doors on screen open exactly as far as the real ones, for example when a delivery robot approaches.

**Robots and carts on the floor.** Bind a position reading to a robot, a cart or the **Robot Vacuum** with **Motion**: the machine travels along its path in the model, so you see where it is right now.

These six are a small sample of what binding makes possible. Any sensor in your deployment can drive any element of the model — if you can describe what a reading means for a place, you can make the twin show it. Let your own deployment suggest the rest.

## What are the best tips for binding sensors?

* Name objects clearly in the **Scene** panel before you bind — clicking the right desk is much easier when it's called "Rack B7."
* Bind one metric to many objects when they share a reading; bind separate metrics when each object has its own sensor.
* Use the test slider to prove every condition, door and path before you save.
* Keep conditions few and meaningful — three bands (good / warning / critical) usually communicate more clearly than ten.

## See also

* [Conditions](../conditions.md) — The full conditional-color reference
* [Drop-pins and live values](drop-pins-and-live-values.md) — Show the numeric value in the scene
* [Placing objects](placing-objects.md) — Add the objects sensors bind to
* [Object catalog](object-catalog.md) — Doors, windows and movable objects such as the Robot Vacuum
