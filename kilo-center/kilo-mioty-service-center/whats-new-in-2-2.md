---
description: What changed in KiloCenter 2.2 - one shared MIOTY network, readings of encrypted endpoints, saved keys that stay hidden, upgrade steps.
---

# What's new in KiloCenter 2.2?

We are excited about KiloCenter 2.2. Your endpoints now work with every base station in the network, readings your devices encrypt arrive as plain values, and a key you saved never leaves the service center again.

## Do my endpoints work with every base station?

Yes. All base stations connected to one service center now form one MIOTY network. Before, an administrator had to approve a station before it could serve endpoints of another organization. Now no approval is needed.

**Example:** your temperature sensor travels from Berlin to Munich on a truck. A base station in Munich that belongs to another organization hears it, and the reading arrives in your account.

You see the reading and the signal of your own base stations. Stations of other organizations stay private, and so do yours.

## Can KiloCenter read encrypted sensor data?

Yes. Some MIOTY devices encrypt their readings with an application key. Enter the **Application Key** once on the endpoint, and KiloCenter opens each reading, checks its signature where the device signs it, and decodes it into named values.

Blueprints are now read as the MIOTY Application Layer Specification 1.1.0 defines them, so more manufacturer blueprints work without changes.

## Who can read a saved key?

Nobody, administrators included. Before, an Endpoint Manager could reveal a stored key. Now you can replace a key or remove the application key, and the [Audit Log](operations/audit-log-and-errors-center.md) names the changed key, never its value. Keep your own copy of the keys that came with the device.

## What else is better?

- **One transmission, one reading.** When several base stations hear the same message, you get one reading with one ID and one arrival time.
- **A detach counts only from your own base stations.** Your endpoint stays attached when a station of another organization reports a detach.
- **Your endpoint tells you what it waits for,** for example its first join or a new key.
- **Large event logs open fast,** also on their oldest page.
- **Notices are easy to read in dark mode.**

## What do I have to change before upgrading from 2.1?

| Change | What you do |
|---|---|
| Database | End long-running queries and backups first. The migrations need some tables for themselves for a moment. |
| API clients | `reveal_keys` is gone from `GetEndPoint`. To remove an application key, name it in `clear_keys`. |
| Going back | `migrate -command=down` now needs `-to=<version>` or `-steps=<n>`. |
| Base stations | A station must report its duty cycle in every status answer, as BSSCI 5.5.2 requires. |

Every change is listed in the [KiloCenter changelog on GitHub](https://github.com/Kiloiot/kilo-service-center/blob/main/CHANGELOG.md).
