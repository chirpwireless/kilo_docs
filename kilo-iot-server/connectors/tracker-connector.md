---
description: Connect OBD2, CAN bus, and GPS vehicle trackers to Kilo IoT Server with the Tracker connector and its model templates.
---

# Tracker Connector

The Tracker connector enables the Kilo IoT Server to accept data from vehicle trackers — OBD2, CAN bus, and standalone GPS vehicle tracking devices. When you add a tracker, you pick its model from Kilo's device model catalog of nearly 1,500 vehicle tracker models, searchable by name.

<figure><img src="../../.gitbook/assets/tracker-connector.jpg" alt="Add connector dialog with Tracker selected as the connector type"><figcaption></figcaption></figure>

## Adding the Tracker connector

1. Navigate to **Connectors** in the sidebar.
2. Click **Add connector**.
3. In the **Connector type** dropdown, select **Tracker**.
4. Click **Add**.

The connector is created immediately. Each organization can have only one Tracker connector.

## Inside the Tracker connector

Click the Tracker connector row in the connectors table to open it. This shows the shared device list. When registering a device through the Tracker connector, the **Connection** tab includes tracker-specific fields: **Unique ID**, **Device model**, and a **Url for GPS tracker** endpoint.

For device registration and management, see [Registering Devices](../devices/registering-devices.md) and [Device Management](../devices/device-management.md).
