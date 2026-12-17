---
description: Create, scope, rotate, and revoke API keys in Kilo IoT — per-integration credentials for REST and gRPC access.
---

# API Keys

An API key is a secret credential that lets an external script or application authenticate to Kilo IoT Server. Create one for each integration, such as a reporting job that reads device data, so you can manage its access without sharing your account password.

The key belongs to one organization and carries selected permission **scopes**—the operations it may request. Choose the minimum scopes needed and keep the key private. Revoking or rotating a dedicated key lets you change that integration's access independently.

This page covers key management. For protocols, request headers, and examples, start with the [API guide](../api/README.md).

---

## Navigation

Go to **Settings → API Keys** in the sidebar.

---

## Creating a key

1. Click **Create API Key** in the top-right corner.
2. Enter a **Name** for the key. This is required. Choose a name that describes the integration — for example, "WMS-Sync-Production" or "Analytics-Pipeline-Staging". You will identify and manage this key by its name.
3. Optionally set an **Expires** date using the date picker. The earliest selectable date is today. If left empty, the key remains active indefinitely. Set an expiry date for contractor access or temporary integrations.
4. Select **Scopes** — at least one scope is required. Check only the permissions the integration actually needs. See the [Scope reference](#scope-reference) below.
5. Click the confirm button to create the key.

### One-time display

After creation, the full key value is shown **once** with a copy button. A warning reads:

> **"Copy this key now. You will not be able to see it again."**

Store the key in a secrets manager or vault immediately. Once you close this dialog, the full key is gone — only the key prefix remains visible in the table. If the key is lost, the only recovery path is rotation.

---

<figure><img src="../../.gitbook/assets/api-key-create.jpg" alt="The Create API Key dialog with the name, expiry and the scrollable list of read and write scopes"><figcaption></figcaption></figure>

## Scope reference

Scopes control what the key can access. Each scope has a **Read** variant (retrieve data) and a **Write** variant (create, update, or delete). Grant only the minimum set your integration requires.

The [Public REST API](../api/public-rest-api.md) and the [gRPC API](../api/grpc-api.md) are **read-only**: an integration that calls them needs only **Read** scopes, and a **Write** scope does not unlock any change through them. The **Write** column below describes access inside Kilo features that use a key, such as [Share to TV](../dashboards/sharing-dashboards.md) with device control.

Available scopes may depend on your organization and plan. Sensor **history** and **last-seen** calls use a separate telemetry scope rather than *Devices: Read* — check the [API reference](../api/README.md) for the exact scope each endpoint requires.

| Scope | Read grants access to | Write grants access to |
|-------|----------------------|----------------------|
| **Commands** | View device command definitions and execution history | Create and edit commands, and dispatch them to devices |
| **Connections** | View connection status and configuration | Create and modify connections |
| **Dashboards** | View dashboards and widget data | Create, edit, and delete dashboards and widgets |
| **Devices** | View device list and Digital Twin state | Register devices, update device configuration |
| **Events** | View device event history | — |
| **Logs** | View system and device logs | Export logs |
| **Organizations** | View organization details and membership | Modify organization settings and membership |
| **Rules** | View rule definitions and deployment status | Create, edit, deploy, and delete rules |
| **Sensors** | View sensor metric definitions and templates | Create and modify sensor templates |
| **Users** | View user list and profile data | Invite, update, and remove users |

**Principle of least privilege:** grant only the scopes an integration uses — a script that reads device configuration needs only *Devices: Read*, not *Devices: Write* or any organization scope. Scoping tightly limits the impact if a key is ever exposed.

---

## API keys table

The API Keys page lists all keys for your organization. The table columns are:

| Column | Description |
|--------|-------------|
| **Name** | The label assigned at creation. |
| **Key Prefix** | A short prefix of the key value — enough to confirm you're looking at the right key without exposing the full secret. |
| **Scopes** | Permission chips showing the scopes granted to this key. |
| **Status** | **Active** (green), **Rotated** (yellow), or **Revoked** (red). |
| **Created** | Timestamp when the key was first created. |
| **Expires** | The expiration date, or "Never" if no expiry was set. |
| **Last Used** | The timestamp of the most recent authenticated API call using this key. |

Keys are sorted newest first by default. Rotation and revocation icons appear only on Active keys — a rotation icon to rotate, and a trash icon to revoke.

---

## Who owns a key?

Every key belongs to the member who created it, and it works only while that person is a member of the organization:

- **Only the owner can rotate a key.** The table lists every key in the organization, but rotating someone else's key is refused with **"Failed to rotate API key"**. Rotating creates a new secret value, and only the person responsible for the key should receive it. Ask the owner to rotate it, or revoke it and have an active member create a new one.
- **Revoking someone else's key** requires permission to manage users in the organization.
- **Removing a member revokes their keys.** When an owner or admin removes a member, every key that member created stops working immediately, so a former colleague's script can't keep running in your account. A key whose owner is no longer a member is refused, including keys of members removed before release 3.12.0. If an integration ran on a former colleague's key, create a new key under an active member and update the integration.

## Rotating a key

Rotation generates a new key value and immediately deactivates the old one. The old key's status changes to **Rotated** and it can no longer authenticate any request. Only the member who owns the key can rotate it.

Use rotation on a regular schedule, or whenever a key may have been exposed — for example, if it was accidentally logged, committed to a repository, or shared through an insecure channel.

1. Click the rotation icon on the key row you want to rotate.
2. A confirmation dialog appears:
   > **"Rotate API Key — This will generate a new key and mark the current key '[name]' as rotated. The old key will stop working."**
3. Confirm the rotation.
4. The new key value is displayed **once**. Copy it immediately. Update all systems using the old key before they try to make their next API call.

The rotated key remains visible in the table with **Rotated** status for audit trail purposes.

---

## Revoking a key

Revocation permanently disables a key. The action cannot be undone.

1. Click the trash icon on the key row.
2. A confirmation dialog appears:
   > **"Revoke API Key — This will permanently revoke the API key '[name]'. This action cannot be undone."**
3. Confirm the revocation.

The key status changes to **Revoked** (red) and remains visible in the table. Revoked keys cannot authenticate any request. Because revoked and rotated keys stay in the table, you keep a history of which keys existed and when they were deactivated.

You do not need to revoke a departing member's keys by hand: [removing the member](../account/managing-access.md) revokes them automatically.

---

## Expected results

After creating a key:

- The key appears immediately in the table with **Active** status.
- The **Last Used** column shows a dash until the key makes its first authenticated API call, then updates with each subsequent use.
- Keys display an expiry date set at creation; verify current key status in the **Status** column.

---

## Troubleshooting

**No permission to create API keys:**
API key management requires sufficient access rights in your organization. Contact your organization administrator if the **Create API Key** button is unavailable.

**Key was lost before copying:**
The full key value cannot be retrieved. Click **Rotate** on the key row to generate a new value. Update all integrations with the new key.

**"Failed to rotate API key":**
Only the member who created a key can rotate it. Ask that member to rotate it, or revoke the key and create a new one under your own account.

**Integration returning authentication errors:**
- Confirm the key status is **Active** (not Rotated or Revoked).
- Confirm the member who created the key is still in the organization. Keys of removed members are refused.
- Check that the key has not passed its expiry date.
- Verify the integration is using the correct key value — compare the prefix shown in the table against the prefix of the key in use.
- Confirm the key has the required **Read** scope for the operation it is attempting. The Public API is read-only, so a request that tries to create, change or delete something is refused whatever scopes the key has.

**Revoked or rotated key still accepting requests:**
Changes take effect immediately. If an integration appears to still be authenticating after revocation, confirm it is not using a different key or cached session.

---

## Best practices

- **Least privilege** — Grant only the scopes each integration actually uses. Audit regularly.
- **Named by purpose** — Use names like "Warehouse-Sync-Prod", "Audit-Export-Script", or "CI-Pipeline-Staging" so any team member can identify the key's owner and role at a glance.
- **Set expiry dates for temporary access** — Contractor integrations, proof-of-concept scripts, and time-limited projects should always have an expiry. Remove the need to remember to revoke manually.
- **Rotate on a schedule** — Treat rotation as routine maintenance rather than incident response. A quarterly rotation cycle is a reasonable baseline for production keys.
- **Store in a secrets manager** — Never hardcode keys in source code, configuration files, or environment variables committed to version control. Use a secrets manager or vault and inject at runtime.
- **One key per integration** — Separate keys mean you can revoke access for one system without disrupting any other. Shared keys multiply the impact of any single compromise.
- **Create production keys under a long-term member** — A key stops working when the member who created it leaves the organization, so create keys for long-running integrations under an account that stays.
