---
description: Kilo IoT Server API overview — REST and gRPC access, scoped keys, and cloud or on-premise integration endpoints.
---

# How Do I Use the Kilo IoT Platform API and MCP?

Kilo's **API** lets your existing applications read from the deployment: device information, sensor history for reports, connections, dashboards, rules, members and the audit trail. The Public API is read-only, so you can connect business software and custom tools without giving them the power to change anything. To change your deployment from an AI client, use [MCP](mcp-server.md), the open standard that lets AI apps such as Claude or ChatGPT work with your Kilo account.

An **API**, or application programming interface, is the contract your software uses to make those requests. Start with the [Public REST API](public-rest-api.md), which uses HTTP requests and structured responses. The [API reference](https://api.kiloiot.io/) lists the operations and the permission **scopes** each requires. Create an [API key](../settings/api-keys.md), an integration credential, and send it with the matching organization header, choosing only the scopes the integration needs. For conversational setup from an external AI client, use [MCP](mcp-server.md).

## Which API Options Does Kilo Offer?

Two protocols are offered on the same secured endpoint:

- **REST** — the primary path for most integrations. Standard HTTPS and JSON, usable from any HTTP client. Start here unless you have a specific reason not to. See [Public REST API](public-rest-api.md).
- **gRPC** — the advanced / on-premise path. Choose REST unless you specifically need gRPC for an on-premise or typed service-to-service integration. See [gRPC API](grpc-api.md).

Alongside them, a separate endpoint serves AI clients rather than code you write:

- **MCP** — connect an MCP-capable AI client, such as Claude (Kilo is in the [Claude connectors directory](https://claude.ai/directory/kilo-iot-platform)), Claude Code or Claude Desktop, to your organization. You authorize it in the browser with your usual Kilo account instead of issuing a key, and it works within your own permissions. See [MCP Server](mcp-server.md).

## How Do I Authenticate to the Kilo API?

Requests are authenticated with a scoped API key in the `X-API-Key` header (format `kilo_<key>`), plus your organization context in `X-Organization-Id`. Keys are created and managed in **Settings → API Keys**; the concepts are summarized in [Authentication & API keys](authentication-and-api-keys.md), and the full key-management workflow is in [API Keys](../settings/api-keys.md).

## Is the Kilo API Available on Premise?

Cloud deployments use the managed endpoint at `api.kiloiot.io`. On-premise installations expose the same API within your own network boundary, where gRPC is a natural fit for internal service-to-service automation — but REST remains available and is still the simplest place to start.

## Where Can I Learn More About the Kilo API?

- [Public REST API](public-rest-api.md) — the standard integration path.
- [gRPC API](grpc-api.md) — the advanced / on-premise path (typed, service-to-service).
- [MCP Server](mcp-server.md) — connect your own AI client to your organization.
- [Authentication & API keys](authentication-and-api-keys.md) — how requests are authorized.
- [Examples](examples.md) — a minimal authenticated request to get started.
