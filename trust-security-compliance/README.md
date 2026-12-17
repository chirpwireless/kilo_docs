---
description: "Who runs Kilo, where it is hosted, how it protects accounts and data, its certification status, and quick answers for your security or vendor review."
---

# Is Kilo IoT Secure?

Kilo is operated by CHIRP USA LLC and hosted on Hetzner cloud infrastructure in Germany. This section answers the questions a security or vendor review usually asks, and tells you what your own team needs to set up. The hardware store, Kilo Electronics, is a separate company and is not covered here.

## What does a vendor security review need to know about Kilo?

* **Where is the data hosted?** The September 2026 infrastructure checks found Kilo's cloud computing on Hetzner in Falkenstein and Nuremberg, Germany. Database, backup and provider-copy locations are confirmed on request for your service, and some features, such as the AI assistant and alert delivery, send data to other providers. Details: [Where Is Kilo Hosted?](infrastructure-and-subprocessors.md)
* **Who is responsible for what?** Kilo runs and protects the platform; your organization controls who has access, its devices and its local network. The full split and a setup checklist: [How Do I Secure My Kilo Deployment?](customer-security-guide.md)
* **Is there a data processing agreement (DPA)?** If you use Kilo to handle personal data, ask for one before that data goes in. It is completed for your actual service. What to send: [Does Kilo Sign a Data Processing Agreement?](processing-agreements.md)
* **Can we get our data out?** Yes, through the API or on request, and you can move to another provider. [How Do I Export My Data or Leave Kilo?](data-export-deletion-and-switching.md)
* **How does someone access or delete their personal data?** By emailing a privacy request. [How Does Kilo Handle Personal Data?](privacy-and-data-protection.md)
* **Is there an audit log?** Yes. The Audit Trail records about 200 kinds of actions across the platform with the actor, the channel (web app, API key, built-in AI or a third-party AI agent), the result and the value before and after. No member, admin or owner can edit or delete an entry, and entries are kept for 12 months. [Audit Trail](../kilo-iot-server/reports/audit-trail.md)
* **How do we report a vulnerability?** [How Do I Report a Kilo Security Vulnerability?](incident-response-and-vulnerability-reporting.md)

## How does Kilo protect accounts and data?

Kilo connects AI to real buildings, machines and devices, so it holds itself to a stricter standard than an ordinary web app. Two things have changed. AI agents now act inside platforms on people's behalf. And the same AI has made attacks cheap: automated tools can try thousands of passwords an hour, test whether one customer's request can reach another customer's data, and hide instructions in data to trick AI assistants, all day and without getting tired. So Kilo is built on the assumption that every request has to prove who it comes from and where it may go.

**Sign-in and sessions**

* Password guessing is capped: after 5 wrong passwords on one account within 15 minutes, sign-in pauses for that account. The cap applies to signing in, linking Google or Apple, and changing a password alike, and it cannot be switched off. See [How Do I Sign In to Kilo?](../kilo-iot-server/account/signing-in.md)
* Changing or resetting a password signs out every other session (what keeps you signed in on a browser or device) on every device, so anyone who knew the old password loses access.
* Signing out ends the session on Kilo's servers, not only in your browser.
* A blocked or deleted account is refused everywhere within about a minute.
* Password-reset requests give the same answer for any email address, so they never reveal whether an account exists.

**AI under human control**

* The built-in Kilo AI cannot delete a device, a connection, a rule or an alarm definition, or stop a rule, until a person clicks **Confirm Action**. The server enforces this, each approval works once for that exact item, and text hidden in your data cannot approve anything. See [Privacy and Security](../kilo-iot-server/ai-assistant/privacy.md).
* Device secrets, such as MQTT passwords (the passwords devices use to send data to Kilo), are never shown to the AI model, and chat answers never run code in your browser.
* Every AI app that connects through the MCP server (the open standard AI apps such as Claude or ChatGPT use to plug into Kilo) first shows a consent page naming the app and what it will be able to do, and then asks for a fresh sign-in. See [MCP Server](../kilo-iot-server/api/mcp-server.md).
* Kilo AI connects only to the official addresses of OpenAI, Anthropic and OpenRouter when you bring your own key.

**API keys and integrations**

* The Public API is read-only: an API key (the password-like key other software uses to reach your account) can read data but cannot change your deployment or send device commands, so a leaked key can't switch anything.
* Removing a member revokes their API keys, only a key's owner can rotate it, and an API key can never open a browser session.

**Platform**

* Kilo is built from many smaller programs, called services. Each service checks on its own that every request carries a valid sign-in issued by Kilo for the right organization, instead of trusting the service that passed it on. The walls between organizations (customer accounts) were re-tested across the platform, from rules and device commands to API keys and AI chat tools.
* Messages from devices are parsed against published limits, so one malformed or noisy integration cannot affect anyone else.
* Databases and internal message stores accept connections only from the services that own them, and secrets are kept out of logs.
* Services are kept on current, patched language runtimes and libraries, with automated vulnerability checks.

These are product controls, not a certification. Your own team still decides who has access and how keys and devices are handled; see [How Do I Secure My Kilo Deployment?](customer-security-guide.md)

## Is Kilo ISO 27001 or SOC 2 certified?

No. Kilo is building and checking its information security management system, the policies and working controls that protect the service, against ISO/IEC 27001. Kilo does not currently hold an ISO/IEC 27001 certificate, a SOC 2 report, a BSI C5 attestation or a CSA STAR listing.

Hetzner holds its own certifications for its data centers. They cover Hetzner's services, not Kilo's application. When Kilo publishes an assessment, it will name the service assessed, the scope, the assessor, the date and any limits.

## Who do I contact?

Email **info [at] kiloiot.de** (replace `[at]` with `@`) for security, privacy and contract questions. Leave passwords, private keys, camera footage and other people's personal details out of the first message; if they are needed, ask for a protected way to send them.
