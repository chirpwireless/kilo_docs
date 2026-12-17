---
description: Kilo IoT Server gRPC API — read-only typed service-to-service path for on-premise installs, same scoped API-key auth.
---

# gRPC API

**gRPC** is an API protocol that lets one program call defined operations in another using structured messages and generated client code. Kilo's gRPC interface is intended for integrations that need those typed service contracts, particularly in on-premise environments.

Use it when your integration package supplies the service definitions and endpoint details. You also need the appropriate [API credentials and scopes](authentication-and-api-keys.md). For most cloud scripts and business-system integrations, start with the [Public REST API](public-rest-api.md).

## When to use gRPC

- A typed, generated client and a stable service contract in your own software.
- Direct service-to-service integration, including on-premise installations connecting internal systems within their own network.

## How it works

gRPC uses the same scoped API-key authentication as REST — `X-API-Key` plus organization context (see [Authentication & API keys](authentication-and-api-keys.md)). The [API reference](https://api.kiloiot.io/) lists the available gRPC services and methods. For native gRPC client definitions, use the materials provided with your on-premise or integration package.

## Which gRPC methods are available?

Like the REST API, the gRPC interface is **read-only**. Any method outside this list is refused, even with a valid key.

| Service and method | What it reads | Scope |
|---|---|---|
| `userprofile.UserProfileService/GetUser` | The profile of the user who owns the key | `users:read` |
| `digitaldevice.v2.DigitalDeviceService/ListDigitalDevices` | Your devices | `devices:read` |
| `digitaldevice.v2.DigitalDeviceService/GetDigitalDevice` | One device | `devices:read` |
| `digitaldevice.v2.DigitalDeviceService/GetDeviceProfileTemplate` | A device profile template | `devices:read` |
| `sensor_template.v2.SensorTemplateService/ListSensorTemplates` | Sensor templates | `sensors:read` |
| `connector.ConnectorService/GetConnectors` | Connector definitions | `connectors:read` |
| `connection.ConnectionService/GetConnections` | Your connections | `connections:read` |
| `dashboard.v2.DashboardService/GetDashboardTree` | Your dashboards and folders | `dashboards:read` |
| `widget.v2.WidgetService/GetWidgetsByIds` | Widgets by ID | `dashboards:read` |
| `OrganizationsService/GetOrganization` | Your organization | `orgs:read` |
| `OrganizationsService/GetOrganizationUsers` | Members of your organization | `orgs:read` |

## See also

- [Public REST API](public-rest-api.md)
- [Authentication & API keys](authentication-and-api-keys.md)
