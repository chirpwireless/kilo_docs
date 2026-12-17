---
description: "Connect LoRaWAN sensors to Kilo digital twins: device profiles, keys, decoding, measurement mapping, commands and replacement."
---

# LoRaWAN Devices

A **LoRaWAN device** sends small readings over a radio link to a gateway. Kilo's LNS connector receives those messages through its built-in LoRaWAN Network Server. The physical sensor supplies the data; its **digital twin** keeps the name, measurement channels, and retained history you use in dashboards and automation.

For example, a refrigeration operator can keep **Refrigerator 1** as the lasting temperature record when a probe is replaced for maintenance or calibration. Choose this connection for compatible LoRaWAN hardware; a Wi-Fi or Zigbee sensor needs a different connection path.

## Before you start

- Create the [LNS connector](../connectors/lns-connector/README.md) and arrange coverage from a connected [LoRaWAN gateway](../gateways/lorawan-gateways/README.md). Gateway installation and network activation are separate from registering the sensor.
- Obtain the sensor's **Device EUI**, **AppKey**, model, frequency band, class and a compatible payload codec from the manufacturer. Match the band to the hardware and gateway; see [LoRaWAN Frequencies](../connectors/lns-connector/lorawan-frequencies.md).
- You need permission to create/edit devices and capacity in your subscription to add another twin. Read-only users can inspect the configuration but cannot save changes.

## Connect the sensor to its digital twin

1. Open **Devices → Add device**, or use **Add device** on the LNS connector row.
2. Enter **Device name**, such as **Refrigerator 1**, optionally add photos, and click **Save**. This creates the digital record before binding hardware. See [shared registration steps](registering-devices.md) for profile and Application settings.
3. Open **Connection** and choose your LNS connection under **Connector type**.
4. Enter the sensor identity and configure its profile using the reference below.
5. Set **Data sending interval** to the sensor's actual reporting schedule, then click **Save**.
6. Follow the manufacturer's commissioning procedure to make the sensor join this network. Registration alone does not initiate a radio join. Previously commissioned hardware may need a rejoin/reset procedure; use the manufacturer's instructions rather than assuming power-cycling is enough.
7. After an uplink arrives, open **Mapping**, map the decoded readings, and save. Wait for another uplink, then check **Logs** for recorded measurements.

<figure><img src="../../.gitbook/assets/device-connector-type-list.jpg" alt="Kilo Connection tab with the available LoRaWAN LNS connection in the connector picker"><figcaption><p>Select the LNS connection that will receive this sensor's radio traffic.</p></figcaption></figure>

### Identity and credentials

| Control | What to enter or do |
| --- | --- |
| **Connector type** | Select the LNS connection in your organization. If it is missing, follow **Connector section** to create it. A saved physical binding locks the connection and identity during ordinary editing. |
| **Device EUI** | The manufacturer's 8-byte identifier: 16 hexadecimal characters, displayed in byte pairs. This identifies the physical sensor, not the asset's name. It becomes read-only after binding. |
| **Scan QR code** | Scan a compatible label with your browser's camera. The scanner can fill Device EUI and, when present in the code, AppKey. Review the result. If no camera is available or permission is denied, enter the values manually. |
| **AppKey** | The sensor's 16-byte activation key, entered as 32 hexadecimal characters. Use the key configured on the hardware. A profile template does not supply your individual sensor's key. Typing reveals the key; leaving the field or pressing Enter hides it again. The eye control reveals/hides a non-empty key, and a key loaded from a QR scan stays hidden. Avoid displaying it in shared screenshots. |
| **Add to Vault** | Save the EUI/key pair to [Key Vault](../reports/key-vault.md) while the credentials are available. Vault storage is separate from saving the device's connection. |
| **Detach physical device** | Immediately removes the hardware binding. Use it for replacement, then bind the new hardware to this twin. Keep the existing measurement rows and remap their incoming keys; see [replacement and history](device-management.md). |

### Templates and manual profiles

A **device profile** supplies radio settings and a **codec**, the JavaScript that translates the sensor's binary uplinks into named readings. It does not create the measurement mappings for you.

The brands and models come from Kilo's shared **device model catalog**: the same catalog of LoRaWAN, tracker and MIOTY models that Kilo AI, the built-in AI assistant, searches when it adds a device for you, so the model you pick in the form is the model the assistant would pick in chat. Picking a model fills the form in one step:

1. Tick **Use device profile templates**. Two search fields appear side by side.
2. Click **Brand** (**Select brand**) and start typing the manufacturer's name, for example `drag` for Dragino. The list filters as you type and contains only manufacturers with LoRaWAN models.
3. Click **Model** (**Select model**) and pick the hardware model. The list shows that brand's LoRaWAN models by their readable names, such as **AQS01-L**.
4. Review what the pick filled in:
   - **Brand** and **Model** text fields get the manufacturer and model name;
   - **Code functions** gets the model's codec, when the catalog has one;
   - **Band** switches to the model's first supported band if your current band is not one the model supports, and the **Band** list now shows only the bands this model supports;
   - the **Manufacturer documents** panel appears under the pickers.
5. Choose **Class A / Class C**, enter the **AppKey**, check **Data sending interval**, and click **Save**.

| Control | Configuration |
| --- | --- |
| **Use device profile templates** | Tick to pick a model from the catalog. Untick to enter the profile by hand. Review the filled-in fields before saving, especially if firmware or regional variants differ. |
| **Brand** (search) | Type to search the manufacturers that have LoRaWAN models. Choosing one loads its models. |
| **Model** (search) | Choose the hardware model. Picking it fills Brand, Model, Code functions and, when needed, Band, and links the device to that catalog model. There is no separate regional profile to choose. |
| **Class A / Class C** | Required. Choose the class actually supported/configured on the sensor. Class A receives downlinks in windows following uplinks; Class C listens between transmissions. Selecting Class C here does not convert Class A hardware into a continuously listening device. Both classes may have command definitions; delivery timing differs. |
| **Brand / Model** (text fields) | Required manufacturer and model names, **Enter brand** and **Enter model**. They stay editable after a pick; text you type by hand is kept. |
| **Band** | Required regional radio plan, shown as, for example, **EU868 — Europe**. With a model picked, the list shows only the bands that model supports; without a model it shows every plan: EU868, US915, AU915, AS923, AS923_2, AS923_3, AS923_4, KR920, IN865, RU864, CN470, CN779, EU433 and ISM2400. Use the plan matching the sensor and gateway. |
| **Code functions** | Review or paste the manufacturer's compatible JavaScript codec. Without a suitable decoder, receiving a radio message does not guarantee usable measurement fields. Changes take effect for subsequent messages after saving; they do not decode old history again. |
| **Data sending interval** | A positive whole-number interval with **minute**, **hour**, **day**, **week**, or **month** units. The initial value is **1 hour**. Match the hardware's actual schedule. This tells reception diagnostics when data is expected; it does not reconfigure the physical sensor's transmission schedule. |

**Your model is not in the catalog?** Untick **Use device profile templates** and fill in **Brand**, **Model**, **Band** and **Code functions** by hand. To reuse the same settings for more sensors of that model, clone a configured device.

### What does the Manufacturer documents panel show?

Under the chosen model, the **Manufacturer documents** panel names the manufacturer and model as **Vendor · Model**. When the manufacturer's documents are available for that model, the panel also links to the **Quick start guide**, **User manual** and **Datasheet**, in that order; each opens in a new tab. A model without documents on file shows only the vendor and model line. When the panel has at least one document link, the **AppKey** tip points you to it as well.

### What happens to devices I already saved?

- **The codec stays as you saved it.** The catalog codec is copied only at the moment you pick a model. Reopening and saving a device never swaps its decoder for whatever the catalog holds today, so a running fleet keeps decoding the way you tested it.
- **The model name comes from the device's own saved copy.** It does not change if the catalog entry is renamed.
- **A retired model keeps working.** If a model is later retired from the catalog, the device shows **Preset no longer available — <model>** under the picker and keeps receiving and decoding data as before. A retired model cannot be picked again for a new device.
- **Document links are read live.** When you open a saved device, the **Manufacturer documents** panel shows the documents currently on file for its model.

Use the manufacturer-provided codec for the exact model and payload format. The **Code functions** editor can also contain the codec's downlink encoder. The command guide explains when a command uses that encoder or supplies its own [custom encoder](commands/creating-commands.md).

## Map the readings you need

A probe might decode to `temperature` and `battery`. On **Mapping**, click **Add key**, choose a **Normalized key** template, then select the corresponding **Device data key**. Choose a temperature template with the correct unit and Float type for decimal readings. Save the key assignments and allow a new uplink to arrive.

The template defines meaning, unit and value type; selecting °C does not convert a Fahrenheit reading. **Value** and **Last update** help identify the received field. **Logs** shows retained measurements after mapping. See [mapping controls](device-management.md#metrics-tab), [metric templates](metric-templates.md), and [payload interpretation](payload-decoding.md) for all fields and conversion rules.

## Commands and ongoing operation

After the physical binding is saved, compatible devices offer **Commands & States**. Use **Add new command** to configure an action supported by the hardware. LoRaWAN commands require **fPort** and an encoded payload; **Confirmed downlink** controls radio acknowledgement, while verification settings check reported results. See [Creating Commands](commands/creating-commands.md) and [verification](commands/verification.md).

For **Refrigerator 1**, the same mapped readings can feed a chart and an alarm. If the probe is replaced, retain the twin and its measurement rows, then reconnect the new probe's decoded fields. The retained history remains subject to your subscription's retention period.

## If readings do not arrive

| What you see | What to check |
| --- | --- |
| Save cannot complete | Required identity/profile fields, device-edit permission, subscription restrictions, and whether the identifier is already assigned. |
| No join or uplink | Gateway reception, matching regional band, EUI/AppKey, hardware power and the manufacturer's join procedure. |
| Uplinks arrive but expected fields are missing | Codec compatibility, firmware version and actual decoded keys. |
| Values appear but history is empty | Saved key mappings, compatible template types, and a fresh uplink after saving. |
| Unexpected missing-data status | The actual reporting schedule and configured Data sending interval. Command execution has its own last-seen check. |

Continue with [device diagnostics](device-diagnostics.md) for reception status and processing errors.
