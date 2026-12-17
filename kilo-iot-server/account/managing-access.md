---
description: Update member permissions, revoke pending invitations, and remove users from a Kilo IoT organization's Users page.
---

# Managing Access

After users join your organization, their access may need adjusting — permissions updated as responsibilities change, pending invitations revoked, or members removed when they leave the team. All of these actions require **Manage users** permission with Edit access.

## Where to Find It

Open the user menu and click **Users**. The organization page opens at `/superIot/organizations/users`, showing a table of all members and pending invitations.

## The Users Table

The table has four columns:

| Column | What it shows |
|---|---|
| **Name** | The member's full name (or email if no name is set). The organization owner has an **Owner** badge. Pending invitations show the invited email with an **"Awaiting invitation confirmation"** tooltip. |
| **Edit access** | A computed display label based on the user's edit permissions. If the permission set matches a predefined default template, shows Admin, Editor, or Viewer. Otherwise shows the individual feature names. The owner always shows Owner. |
| **View access** | A computed display label based on the user's view permissions, following the same logic. |
| **Actions** | **Edit** and **Remove** buttons for regular members. **Remove** only for pending invitations. No actions for the owner row. |

Use the **Search users...** input at the top to filter by name or email.

The table sorts the owner first, then other members, then pending invitations.

<figure><img src="../../.gitbook/assets/account-users.jpg" alt="The Users table listing a member with their role and edit and view access"><figcaption></figcaption></figure>

## Updating Permissions

1. Find the user in the table and click **Edit**. The edit dialog opens, showing the user's current **Page access** settings.
2. For each product surface, adjust the access level: **Edit**, **View**, or **No access**.
3. Click **Save changes**.

Permission updates are a full replacement — the system removes all existing access policies for the user and creates new ones based on what you selected. The [Audit Trail](../reports/audit-trail.md) records a *"Changed permissions of user …"* entry; expand it to see each permission as `was → now`, so you can always review what changed, who changed it and when.

## Revoking a Pending Invitation

If an invitation has not been accepted yet, you can revoke it to invalidate the link.

1. Find the pending invitation row in the table.
2. Click **Remove**.
3. A confirmation dialog asks: *"Are you sure you want to delete the invitation for {email}?"*
4. Confirm the removal. The invitation link is invalidated and the row disappears from the table.

The [Audit Trail](../reports/audit-trail.md) records the revocation under the **Organization** domain (the group of membership and settings actions), with who revoked the invitation and when.

## Removing a User

Removing a user ends their membership in the organization immediately.

1. Find the user in the table and click **Remove**.
2. A confirmation dialog asks: *"Are you sure you want to remove {userName} from {organizationName}?"*
3. Confirm the removal.

When a user is removed:

- All their access policies for this organization are deleted.
- Their organization membership is deleted.
- Their stored organization-selection record is removed.
- Every API key they created in this organization is revoked and stops working immediately. An API key is like a password for software: it lets another system read your organization's data without a person signing in. Revoking their keys means a script or integration the person set up can't keep reading your data after they leave. If an integration used one of their keys, create a new key under an active member (see [API Keys](../settings/api-keys.md#who-owns-a-key)).
- A *"Removed user … from the organization"* entry is recorded in the [Audit Trail](../reports/audit-trail.md).
- Their Kilo IoT platform account is **not** affected — they can still log in and access other organizations they belong to.

## What You Cannot Do

- **You cannot remove the organization owner.** The owner row has no Remove button. To change the owner, the current owner must initiate an ownership transfer in [Organization Settings](organization-settings.md).
- **You cannot edit the owner's permissions.** The owner row has no Edit button. Owner access is automatic and cannot be customized.
