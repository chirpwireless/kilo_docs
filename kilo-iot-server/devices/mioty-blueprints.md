---
description: Decode MIOTY payloads in Kilo IoT with blueprints — catalog models, custom models and per-device snapshots.
---

# How do MIOTY blueprints decode payloads in Kilo?

A MIOTY **blueprint** turns a device's compact radio payload into named fields you can use in Kilo, such as temperature, battery level, or a meter reading. Choose the decoder matching your endpoint, then map those fields to metrics for dashboards, rules, and alarms.

The blueprint is the decoding specification; the **endpoint** is the communicating sensor or meter. Keeping the decoder associated with its device model makes the same interpretation reusable when you add more units of that model.

A blueprint is stored as JSON, a structured text format, and is associated with a device-type identifier called `typeEui`. Choose the blueprint that matches the endpoint's model and payload format; registering a device alone does not decode its telemetry.

Models are arranged as **Manufacturer → Device Model → Blueprint Version**. Use **Blueprint Configuration** on the [MIOTY device form](mioty-devices.md) to pick a model from Kilo's device model catalog or to use one of your organization's custom models.

A blueprint describes the endpoint's payload; the digital twin identifies the asset. When changing endpoint models on an existing twin, choose the decoder for the replacement and map its output onto the retained measurements. Check units as well as field names so values before and after the change are comparable. See [Device Management](device-management.md#replace-a-physical-sensor).

## The idea that matters most: per-device snapshots

When you select a blueprint for a device, it is **copied onto that device as an independent snapshot**.

The device is not a live pointer into the catalog. It carries its own copy of the decoder. Which means:

- **Editing a catalog blueprint does not change devices already bound to it.** They keep running on the copy they were commissioned with.
- **Retiring a catalog model later does not break devices already using it.** They keep decoding on their snapshot; the device form marks the model **no longer offered** and says **This device keeps its pinned blueprint**, and the model can no longer be chosen for new devices.
- **Two devices of the same model can run different blueprints.** A pilot batch on a corrected decoder and a production fleet on the proven one is a normal state, not a conflict.
- **A new version reaches a device only when you explicitly apply it.** Nothing about a catalog edit propagates on its own.

This is the same model the platform uses for LoRaWAN codecs, and it exists for a specific reason: on a fleet of several thousand endpoints, an accidental decoder edit that silently rewrote how every unit interpreted its payload would be an outage you would discover through your dashboards. The snapshot boundary means catalog work and production behavior are separate concerns. You improve a template freely; you roll it out on your schedule.

## Model from the catalog or Custom

**Blueprint Configuration** has a toggle with two positions. A new device starts on **Model from the catalog**.

| Position | What it lists | Who can change the blueprint |
|---|---|---|
| **Model from the catalog** | MIOTY models from Kilo's shared device model catalog, the same catalog that supplies LoRaWAN and tracker models and that Kilo AI searches | Nobody in the device form. The form says **The blueprint of a catalog model cannot be edited. To change the blueprint, use a custom model.** |
| **Custom** | Your organization's own models. The form notes **Visible only to your organization. Not in the device catalog — no manufacturer documents.** | Users with permission to edit the device can create models and add blueprint versions |

Using a catalog model on a device creates **only the snapshot on that device**. Nothing is copied into your custom models.

The practical split: the catalog covers the hardware Kilo already knows, with versioned decoders. Custom is where your own decoders, your vendor-specific variants and your firmware-revision corrections live.

### Where do catalog models come from?

MIOTY catalog models are imported from the open MIOTY blueprint registry, a public repository on GitHub named **Kiloiot/mioty-blueprint-registry**. Manufacturers and the community submit blueprints there, each submission is checked automatically before it is accepted, and accepted blueprints are then synced into the catalog for every Kilo organization. If your device is not in the catalog yet, its manufacturer, or you, can submit its blueprint to the registry. Until it appears, add it as a custom model.

## Using a model from the catalog

This is the path for hardware the catalog already covers.

<figure><img src="../../.gitbook/assets/device-mioty-blueprint-config.jpg" alt="The Blueprint Configuration section of a MIOTY device with the toggle on Model from the catalog, Manufacturer, Device Model and Blueprint Version filled, and the Manufacturer documents panel above the read-only blueprint specification"><figcaption></figcaption></figure>

1. On the device form, open the **Connection** tab and find **Blueprint Configuration**.
2. Leave the toggle on **Model from the catalog**.
3. Click **Manufacturer** and type to search, then pick the manufacturer.
4. Pick the **Device Model**. The field becomes available once a manufacturer is chosen; if you save without one, it turns into **Select a device model**.
5. Check the **Blueprint Version**. The model's default version is preselected and labeled `<version> · current`, for example **1.0.0 · current**. You can pick another stored version of the same model.
6. Read the **Manufacturer documents** panel under the pickers. It names the vendor and model and links to the manufacturer's documents when they are available for that model; see [What does the Manufacturer documents panel show?](lorawan-devices.md#what-does-the-manufacturer-documents-panel-show).
7. Review the decoder under **Blueprint specification (read-only)** and try it in **Test decoder**. The **Type EUI** fills in on the device form and is not editable; it comes from the blueprint.
8. Save the device. The blueprint is snapshotted onto it, and the specification gets the **Pinned snapshot** chip, so you can see at a glance that what you are reading belongs to this device rather than to the catalog.

## Using or authoring a custom model

Take this path when the catalog does not cover your hardware, or when a firmware revision decodes differently from the catalog version.

<figure><img src="../../.gitbook/assets/kilo-device-mioty-custom-model.jpg" alt="The Blueprint Configuration section of a MIOTY device with the toggle on Custom, the note Visible only to your organization, and the Use existing blueprint checkbox"><figcaption><p>Custom models are visible only to your organization.</p></figcaption></figure>

**To reuse a custom model you already created:**

1. Set the toggle to **Custom** and tick **Use existing blueprint**.
2. Select the **Manufacturer**, then the **Device Model**, then the **Blueprint Version**. Each version reads like `name (version)`.
3. Save the device.

The **first blueprint created for a model becomes the default for new devices of that model**, so once a model is set up correctly, commissioning the rest of the fleet is a matter of selecting the model.

**To author a new custom model or version:**

1. Set the toggle to **Custom** and clear **Use existing blueprint**.
2. **Manufacturer** — select an existing one, or choose **+ Add new manufacturer**, type a **New manufacturer name**, and click **Add**.
3. **Device Model** — pick an existing model, or choose **+ Add new model** and fill **Device model name** and the optional **Device model description**. A new model is always created together with its first blueprint: the form says **A new model is created only together with its blueprint: a version and a specification are required.** If the name duplicates a model under that manufacturer, the form flags it — check whether you actually want to add a version to that model instead.
4. For an existing model, a **Blueprint Version** list appears. Pick a version to edit it, or choose **+ New version**. A note reminds you that editing a template updates it for new devices only.
5. **Blueprint version (e.g. 1.0.0)** — enter a version. Version deliberately, not incidentally; this string is what your team will use to tell two decoders apart in a year. The field is locked while you edit an existing version.
6. **Blueprint specification (JSON)** — paste the decoder into **Paste blueprint JSON**. It must be valid JSON and must contain a `typeEui` of exactly 16 hexadecimal characters.
7. When the specification is valid, a helper displays the parsed value — **"Type EUI: …"** — confirming what the device will be bound to.
8. Check the result in **Test decoder** (below), then click **Save Blueprint** (**Save changes** when you edited an existing version). A toast confirms *"Blueprint created"*, and the new model, version, and Type EUI are filled into the device form.

### Validation messages

| Message | What it means |
|---|---|
| **"Blueprint specification must be valid JSON"** | The pasted text does not parse. Check for a trailing comma, a truncated paste, or smart quotes from a document. |
| **"typeEui must be 16 hex characters"** | The `typeEui` field is present but not exactly 16 hexadecimal characters. |
| A message directing you to **"Use existing blueprint"** | The `typeEui` is already used by an existing model. That payload type is already there — select it rather than creating a competing entry. |

That last one is worth understanding rather than working around. The `typeEui` identifies a payload type. If it already exists, the correct move is to use the existing model — and if you need a different decoder for it, add a version to that model.

## Which other messages can the Blueprint Configuration section show?

| Message or control | What it means |
|---|---|
| **No mioty models in the catalog** | The catalog has no MIOTY models available to your organization. Use a custom model. |
| **Catalog is unavailable** with **Retry** | The catalog or the MIOTY service did not answer. Click **Retry**. For an existing device, its connection settings are not edited while this shows, and saving does not touch them. |
| **no longer offered** on the model, with **This device keeps its pinned blueprint** | The model was retired from the catalog. The device keeps decoding on its own copy: **The saved blueprint stays pinned. Saving without changing the model or version does not replace it.** |
| **No blueprint is pinned to this device** | **Messages arrive, but without a blueprint their values cannot be read. Choose a model with a blueprint and save.** |
| **Custom models could not be loaded** with **Retry** | Your organization's custom models did not load. Click **Retry**. |
| **This device model has no default blueprint. Pick a version above.** | A custom model exists but no version is marked as its default. Choose a **Blueprint Version** yourself. |
| **+ Add new manufacturer** | Opens **New manufacturer name**; type the name and click **Add**. |
| **+ Add new model** | Opens **Device model name** and **Device model description (optional)**. A model name that already exists under the manufacturer is flagged: **A device model with this name already exists under this manufacturer**. |
| **+ New version** | Authors another version under an existing custom model. **Blueprint version (e.g. 1.0.0)** is flagged if it exists already: **A blueprint with this version already exists for this device model**. The note under the list says **Editing a template updates it for new devices only; devices already attached keep their pinned snapshot.** |
| **Save Blueprint** / **Save changes** | The button reads **Save Blueprint** for a new blueprint and **Save changes** when you edit an existing one. |

### What about MIOTY devices I added before the catalog?

They open as before, with the model and blueprint they were commissioned with. When that model is a catalog model, the toggle shows it in the **Model from the catalog** position. Existing devices are not re-linked to catalog models automatically, and their pinned blueprints do not change.

## Decode preview

In **Test decoder**, enter a known **Sample payload (hex or base64)**, choose the **Format** (the user-data format of the uplink) and click **Run test**. Read **Decoded result (read-only)** or the red error beneath the input, which says **Decode failed** or gives the decoder's own error detail. This previews decoding without requiring a live transmission.

Use it. A blueprint that parses as JSON is not the same thing as a blueprint that decodes correctly — scaling factors, byte order, and signed values are the classic places a decoder is syntactically perfect and semantically wrong. A sample payload with a known value takes a minute at the bench and saves you from discovering the problem as a temperature chart that reads plausibly and is off by a factor of ten. Take a payload from the device's own documentation, or from a unit you have already commissioned.

## Applying a new version

Because devices run on snapshots, a new blueprint version reaches a device only when you apply it:

1. For a custom model, author the new version under the same manufacturer and model. For a catalog model, the new version arrives through the catalog.
2. Open the device you want to move.
3. In Blueprint Configuration, select the new **Blueprint Version**.
4. Save.

Roll out to one device first and confirm its decoded fields against the live payload before you move the fleet. The snapshot model is what makes this staged rollout possible — the rest of the fleet is untouched while you verify.

## Tips

- **Author once, commission many.** For a fleet rollout, get the blueprint right on one unit with **Test decoder**, then let the model default carry the rest.
- **Version on firmware, not on dates.** When a vendor ships a firmware revision that changes the payload, that is a new blueprint version. Name it so the connection is obvious.
- **Prefer the catalog where it fits.** If the catalog covers your hardware, use it — you get the decoder without owning its maintenance, and your device still gets its own snapshot. To correct a catalog blueprint, submit the fix to the open MIOTY blueprint registry, or use a custom model in the meantime.
- **Map metrics after decoding.** A blueprint produces named fields; metric templates normalize those fields into a vocabulary shared across manufacturers. See [Metrics](metric-templates.md).

## What's next

- **Commission the endpoint** — the MIOTY device form section by section. See [MIOTY Devices](mioty-devices.md).
- **Normalize the decoded fields** — map them to your deployment's measurement vocabulary. See [Metrics](metric-templates.md).
