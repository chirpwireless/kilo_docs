---
description: "Owner-only Kilo IoT organization settings: rename the organization, set its type, transfer ownership, edit billing details, or delete it."
---

# Organization Settings

Organization settings is where you rename your organization, tell Kilo what kind of organization it is, transfer ownership to another member, and — if your organization is billed by invoice — keep the company details that appear on those invoices. Only the organization owner can open it.

## Where to Find It

There are two routes, and both land on the same page:

- **Settings → Organization settings** in the sidebar.
- The user menu, opened by clicking your avatar in the sidebar.

If you do not see **Organization settings** in either place, you are not the owner of the current organization.

<figure><img src="../../.gitbook/assets/organization-settings.jpg" alt="The Organization settings page with the organization name field, the owner dropdown and the Save changes button"><figcaption></figcaption></figure>

## Changing the Organization Name

1. Open Organization settings.
2. Edit the **Organization name** field. The name cannot be blank.
3. Click **Save changes**.

The new name takes effect immediately and is reflected everywhere the organization name appears — in the user menu, in page headers, and in the audit trail.

## How Do I Set the Organization Type?

The organization type tells Kilo what your organization works with, for example the industry you operate in. Kilo AI, the built-in AI assistant, reads it when you ask it to suggest a solution, a scenario or sensors for your organization, so its suggestions fit your business without you explaining it in every chat. See [Does the assistant know what my organization does?](../ai-assistant/data-sources.md#does-the-assistant-know-what-my-organization-does)

1. Open Organization settings.
2. Find the section **What do you have?**.
3. In **Industry**, choose the option that best describes your organization. **Not set** leaves the type empty.
4. Optionally, narrow it down in **Type within the industry (optional)**. Choose **Industry only** if no narrower option fits.
5. Click **Save**. A **Saved** confirmation appears.

The section notes: "Members of the organization see this setting. Changing it keeps your installed solutions and data." Only the organization owner can change the type. Changing it later does not remove or alter anything you have already installed or recorded.

<figure><img src="../../.gitbook/assets/kilo-organization-type-field.jpg" alt="Kilo Organization settings with the What do you have? section, the Industry dropdown open and the Type within the industry (optional) field below it"><figcaption><p>Tell Kilo what your organization works with so Kilo AI can tailor its suggestions.</p></figcaption></figure>

## Billing Details

Organizations that pay **by invoice** keep their company details here, in a **Billing details** section below the name and owner: **Legal name**, **Billing email**, the **Company address**, and a **Tax Id** with its type and number. A chip beside the Tax Id heading shows whether the number has been verified yet.

<figure><img src="../../.gitbook/assets/billing-details.jpg" alt="Organization settings showing the organization name and owner above the Billing details section"><figcaption></figcaption></figure>

The section is saved with its own **Save** button, independently of the name and owner above it. If your organization pays by card you will not see it.

For what these details are used for, and what happens when an invoice goes unpaid, see [Billing and Invoices](../settings/billing-and-invoices.md).

## Transferring Ownership

Ownership transfer is a two-step process: the current owner initiates the transfer, and the new owner must accept it. The transfer does not happen immediately.

### Initiating the Transfer

1. Open Organization settings.
2. In the **Organization owner** dropdown, select the member you want to transfer ownership to. The dropdown lists all current members of the organization. The helper text reads: *"Only one user can be Organization owner."*
3. Click **Save changes** and confirm with **Yes, transfer**.
4. Sign in again. Kilo asks for this so that nobody can hand over your organization from a computer you left unlocked.
5. The system sends an ownership transfer invitation to the selected member. The invitation is valid for **24 hours**.
6. A success message confirms: *"We sent an invitation letter to the specified email."*

Ownership can be transferred only here. Kilo AI cannot do it for you in a chat.

Until the new owner accepts the invitation, you remain the owner with full control.

### What Happens After Acceptance

Once the new owner accepts the transfer (see [Accepting Invitations](accepting-invitations.md)):

- **The new owner** gets automatic access across the organization. The audit trail is read-only.
- **The previous owner** remains a member of the organization. They retain write access on all product surfaces except the audit trail, which becomes read-only.
- The **Organization settings** menu item moves to the new owner's user menu. The previous owner no longer sees it.

### Constraints

- **Only the current owner can initiate a transfer.** No other user can open Organization settings or change the owner field.
- **The target must already be an organization member.** You cannot transfer ownership to someone who has not yet joined the organization.
- **Only one active transfer invitation at a time.** If a transfer invitation is already pending, you cannot create another until it expires or is accepted.
- **No co-ownership.** There is always exactly one owner.
- **24-hour expiration.** If the new owner does not accept within 24 hours, the invitation expires and you remain the owner.

## Deleting an Organization

Only the owner can delete an organization, and there are seven days to change your mind.

1. Open Organization settings and click **Delete organization**.
2. Read what will be erased and the exact date, then type **DELETE** and click **Schedule deletion**.
3. Sign in again to confirm that it is really you.

Until that date, everything keeps working and members see a banner with the date. To stop the deletion, click **Cancel deletion** in the banner. On the date, the organization's devices, readings, rules, alarms, files and AI chats are erased for good, and its subscription ends without a refund and without further charges. The data is not exported, so save anything you want to keep first.

Some records stay for legal and security reasons, such as billing records and the Audit Trail, and backups expire on their own schedule. Camera data in Lens is not covered yet; ask for its removal through [Get Help](../help/get-help.md).

<figure><img src="../../.gitbook/assets/delete-organization.jpg" alt="The Delete organization window in Kilo showing the deletion date, what is erased, and the Schedule deletion and Cancel buttons"><figcaption><p>You see the exact date, and you can cancel until then.</p></figcaption></figure>

To delete your own account instead, see [Deleting Your Account](../settings/profile-settings.md#deleting-your-account).
