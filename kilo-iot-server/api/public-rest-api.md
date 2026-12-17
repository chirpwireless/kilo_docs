---
description: Kilo IoT Server Public REST API — read-only integration surface over HTTPS/JSON with X-API-Key and X-Organization-Id.
---

# Public REST API

The REST API is the primary way to read data from Kilo IoT Server into external systems over standard HTTPS. Any language or tool that can make an authenticated HTTP request can use it — backend services, data pipelines, reporting jobs, and operational tooling.

Use the [API reference](https://api.kiloiot.io/) for the full list of endpoints, request parameters, response schemas, and required scopes.

## Base endpoint and authentication

Requests go to the secured production endpoint and carry two headers:

- `X-API-Key` — a scoped key created in [Settings → API Keys](../settings/api-keys.md).
- `X-Organization-Id` — the organization the request operates in; it must match the key's organization. Some operations also require an `organizationId` query parameter. Provide that parameter in addition to the header; it does not replace the header.

All traffic is over TLS. Treat the key like a credential — see [Authentication & API keys](authentication-and-api-keys.md).

## What the API can do

The Public API is **read-only**. An API key can read your organization's data and feed it into reports, dashboards, data pipelines and business systems; it cannot create, change or delete anything, and it cannot send device commands. Keys end up in scripts, servers and configuration files, where they can leak; a read-only key that leaks can't change your setup or switch your equipment. Any route outside this read-only set is refused, even with a valid key.

Subject to the scopes granted to the key, the API can read:

| Area | What you can read | Scope |
|---|---|---|
| Account | The profile of the user who owns the key | `users:read` |
| Devices | Devices and their details, device profile templates | `devices:read` |
| Device commands | The command execution history of a device | `commands:read` |
| Sensors | Sensor templates, normalized keys and units of measurement | `sensors:read` |
| Telemetry | Sensor history, raw history and last-seen values | `telemetry:read` |
| Connections and connectors | Your connections and the available connector definitions | `connections:read`, `connectors:read` |
| Dashboards | Dashboards and widgets | `dashboards:read` |
| Organization | Organizations, members, invitations, permissions, roles and the [Audit Trail](../reports/audit-trail.md) | `orgs:read` |
| Subscription | Your organization's subscription data | `subscriptions:read` |
| API keys | API keys and the available scopes | `api-keys:read` |
| Rules | Automation rule definitions | `rules:read` |

To change your deployment, use the Kilo web app, [Kilo AI](../ai-assistant/README.md) or an AI client connected through the [MCP server](mcp-server.md). If an integration of yours wrote data through the Public API before release 3.12.0, contact support and we will help you move it.

For typed service-to-service or on-premise integrations, see [gRPC API](grpc-api.md).

## Workflow

1. Create a scoped key in [Settings → API Keys](../settings/api-keys.md) and store it securely.
2. Find the operation you need in the API reference.
3. Call it with `X-API-Key` and `X-Organization-Id`.
4. Handle standard HTTP status codes and JSON responses.

A minimal authenticated call is in [Examples](examples.md).

## See also

- [gRPC API](grpc-api.md) — when typed clients or service-to-service calls fit better.
- [Authentication & API keys](authentication-and-api-keys.md)
- [API Keys](../settings/api-keys.md) — create and manage keys.

For a service move, read the [data and format register](../../trust-security-compliance/data-export-deletion-and-switching.md#data-and-format-register). A response from one operation is not a complete export of the service.
