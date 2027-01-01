---
description: Authenticate Kilo IoT API requests with scoped keys — X-API-Key and X-Organization-Id headers, per-integration keys.
---

# Authentication & API Keys

An **API key** is the credential an external integration sends to authenticate its requests to Kilo IoT Server. Its **scopes** are the allowed operations, such as reading devices or reading telemetry. The key is bound to one organization, the shared workspace whose data the integration uses.

Create a key with the required scopes in [Settings → API Keys](../settings/api-keys.md). For REST or gRPC requests authenticated through the public API gateway, supply both the key and its matching organization identifier. The gateway validates the credential, checks the required scopes, and checks the organization match.

## How requests authenticate

- **`X-API-Key`** — your API key (format `kilo_<key>`). Send it on every request.
- **`X-Organization-Id`** — the organization the request acts in. It must match the organization the key was created in. This header is required by the authentication gateway. A request for any other organization is refused with `403`, even if the owner of the key is a member there. The list of all organizations of a person is not available with an API key. If an operation also uses an `organizationId` query parameter, it does not replace the header.

All requests are over TLS.

An API key only ever acts as an API key. Responses to API-key requests never carry a browser session or cookie (what keeps a person signed in to the web app) of the person who owns the key, so a key cannot be turned into a signed-in session in the web app. If a key ends up in the wrong hands, it gives only the access you granted it, never the owner's full account.

A key works only while its owner is still a member of the organization. When a member is removed, their keys are revoked, and any key whose owner is no longer a member is refused. This way an integration a former colleague set up can't keep reading your data after they leave.

## Scopes

Keys are scoped. A key grants only what you select when you create it, so grant only the scopes the integration needs. The [Public REST API](public-rest-api.md) and the [gRPC API](grpc-api.md) are read-only, so an integration that calls them needs only **Read** scopes; the **Write** scopes in the dialog do not unlock any changes through the Public API. Each endpoint in the [API reference](https://api.kiloiot.io/) lists the scope it requires.

The **Create API Key** dialog asks for a name, an optional expiry date, and the scopes themselves — every scope starts unchecked, so a key grants nothing until you say so.

<figure><img src="../../.gitbook/assets/api-key-create-scopes.jpg" alt="The Create API Key dialog with the name and expiry fields above the list of read and write scopes"><figcaption></figcaption></figure>

## Handling keys safely

- The full key value is shown **once** at creation; only a short prefix is visible afterward. Store it immediately in a secrets manager or vault.
- Use a **separate key per integration** so one can be revoked without disrupting the others.
- **Rotate or revoke** a key immediately if it may be exposed; rotation is the only recovery path for a lost key.
- Never embed a key in client-side code or commit it to source control.