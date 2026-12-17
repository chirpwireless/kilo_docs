---
description: "How a Kilo IoT organization starts: a default workspace created for each new user, or joining one by invitation."
---

# How Organizations Start

An **organization** is the shared Kilo workspace containing devices, dashboards, rules, and team permissions. Your personal account joins a workspace before you start configuring a deployment.

If a new user has no organization, Kilo creates a default one and makes that user its owner. An invitation is the route for joining someone else's existing organization; accepting it adds membership rather than creating another workspace. There is no separate **Create Organization** button in the interface.

## Default Organization

When a user first accesses the platform and does not yet belong to any organization, the system automatically creates one and assigns the user as its owner. The organization is named based on the user's profile:

| Profile state | Organization name |
|---|---|
| First name available | **{FirstName}'s IoT** (e.g., "Maria's IoT") |
| First name empty | **User's IoT** |
| Profile unavailable | **Default IoT** |

This happens transparently — the user lands in their new organization without any extra steps. From there, they can rename the organization in [Organization Settings](organization-settings.md) and invite colleagues through [Inviting Users](inviting-users.md).

## What Do I See the First Time I Sign In?

Before you start working, Kilo asks you to accept its current Terms of Use and Privacy Policy. This happens once, the first time you sign in to the web app, and again only when one of these documents gets a new version. Existing users see it once as well.

1. Sign in to Kilo. See [How Do I Sign In to Kilo?](signing-in.md)
2. The **Before you start** window opens.
3. Open the **Terms of Use** and **Privacy Policy** links if you want to read them. They open in a new tab.
4. Tick "I accept the Terms of Use and have read the Privacy Policy".
5. Click **Continue**. The button shows "Saving…" while your acceptance is stored, then the window closes and Kilo opens.

If the window says "We couldn't load the documents." or "We couldn't save your acceptance. Please try again.", click **Retry**. The window appears only in the web app; the mobile app and the API (the way other software connects to Kilo) do not show it.

## Joining an Existing Organization

The second path into an organization is by invitation. A member of an existing organization who has permission to manage users sends an invitation to someone who already has a Kilo IoT platform account. The recipient receives an email with a link. When they click the link and the acceptance succeeds, they join the organization with the permissions the inviter assigned.

For the full invitation workflow, see [Inviting Users](inviting-users.md) and [Accepting Invitations](accepting-invitations.md).

## After Joining

What a user can do inside the organization depends on the permissions assigned at invitation time — or, for the owner of a default organization, on the automatic access that comes with ownership. Permissions can be adjusted later by anyone with user management access. See [Roles and Page Access](roles-and-page-access.md) for how the permission model works.
