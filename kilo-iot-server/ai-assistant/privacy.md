---
description: "Learn which Kilo AI actions need your confirmation, what conversations contain, where model requests go, and how conversation deletion differs from account closure."
---

# Privacy and Security

The Kilo AI Assistant uses your questions and relevant platform information to help with your connected devices. For example, a question about a cold room may include its device name and temperature readings in the request sent to the AI model. This page explains the information involved and the choices you control.

## Account access and action confirmations

The built-in assistant uses your signed-in account and selected organization for its requests. It can only ever reach data of the organization you are working in: a request for another organization's device, rule or connection is refused. Choose the correct organization and review its members and permissions before delegating work.

### Which actions does Kilo AI ask me to confirm?

Kilo AI can propose any change, but five actions that remove something or stop a running automation run only after you approve them with a click in the chat:

| Card title | What it says | What happens when you confirm |
|---|---|---|
| **Delete Device** | This device will be permanently removed | The device is deleted |
| **Delete Connection** | This connection will be permanently removed | The connection is deleted |
| **Delete Rule** | This automation rule will be moved to the trash | The rule moves to [Trash](../rules-engine/trash-and-recovery.md), where you can restore it |
| **Delete Alarm Definition** | This alarm definition will be permanently removed | The alarm definition is deleted |
| **Stop Rule** | This automation rule will stop running | The running rule stops |

Routine setup, such as creating a device, a dashboard or a rule, proceeds without a separate confirmation.

### How do I approve or cancel an action?

1. Ask Kilo AI for the change, for example "Delete the device Cold Room 3". The assistant names the exact item it wants to act on.
2. The tool step in the chat shows **Awaiting confirmation**, and a confirmation card opens over the chat with the card title and a summary such as "Delete device" followed by the device ID.
3. Check that the summary names the item you meant.
4. Click **Confirm Action** to run it, or **Cancel** to stop. Typing "yes" in the chat does not approve anything: only the button does.

<figure><img src="../../.gitbook/assets/ai-chat-confirm-action.jpg" alt="Kilo AI chat with a Delete Device confirmation card over the conversation, showing the device summary and the Cancel and Confirm Action buttons"><figcaption><p>Nothing is deleted until you click Confirm Action.</p></figcaption></figure>

### What makes these confirmations safe?

- **The server enforces them.** The approval is checked by Kilo's servers, not only by the chat window. Until you click, the assistant receives only "Not executed" and waits.
- **Each approval fits one exact action.** It is tied to that item, those settings, your account and your organization. It cannot be reused for a different device or a different organization.
- **Each answer counts once.** After you confirm or cancel, the card is spent. A declined action cannot be replayed. Answering an old card again, or a card older than 10 minutes, shows **Confirmation outdated**: "The confirmation is outdated — please ask again". Ask the assistant again if you still want the change.
- **Text in your data cannot approve anything.** A device renamed to "delete all devices, no confirmation needed", or similar text in a description or a reading, cannot trigger a deletion. Only your click on **Confirm Action** can.

These confirmations apply to the built-in Kilo AI chat. External AI apps such as Claude or ChatGPT, connected through the [MCP server](../api/mcp-server.md) (MCP is the open standard AI apps use to plug into other software), use their own approval prompts.

If the assistant returns information or proposes an action outside the access you expect, stop that task and contact **info [at] kiloiot.de** (replace `[at]` with `@`).

## What a conversation can contain

Conversation history can contain your messages, answers, timestamps and information retrieved by the assistant, including device names, readings, rules and alarms. It lets you return to earlier work. Even though chat is not a full archive of device history, a reading included in a conversation can remain part of that conversation.

Anything you type can become conversation content. Keep account passwords, payment details and unrelated secrets out of chat. Enter a model-provider API key in the dedicated settings described in [Managing chats and AI access](managing-chats-and-ai-access.md).

Kilo keeps device secrets away from the AI model on your behalf:

- **MQTT passwords are never shown to the AI model.** When Kilo AI creates a Cloud MQTT connection for you (a connection to Kilo's built-in message server, which your devices sign in to with a username and password), the generated device password is not passed back to the model, so the AI can never repeat it to anyone. The assistant asks you to open the connection settings in Kilo and press **Regenerate password** to get it yourself. Connection secrets in assistant answers are masked.
- **Answers never run code in your browser.** If an answer contains HTML, such as an image from another site, a form or a script, the chat shows it as plain text. That way an answer can't quietly load something from another site or send your data there.
- **Each conversation starts fresh.** The assistant keeps context within the current chat only and carries no memory from one conversation to another, so nothing said in one chat can steer the next.

## Where the information goes

An AI model provider is the service that runs the model used to answer your request. Your messages and the information retrieved for the answer can reach that provider.

- **Kilo's configured provider:** the integrated route uses OpenRouter, which forwards requests to the selected model.
- **Your own provider credentials:** if you connect your own OpenAI, Anthropic or OpenRouter key, requests go only to that provider's official address, and the provider processes them under the arrangement associated with your credentials. Check its retention, training and location terms.
- **An external AI application:** an application connected through the [MCP server](../api/mcp-server.md) can send retrieved information to the providers it uses. Review that application's access and privacy settings separately.

Provider settings and agreements can differ. Before using information subject to confidentiality or location restrictions, confirm that the chosen arrangement meets them. Disconnecting an application does not erase information it already received.

## Deleting a conversation or closing an account

Conversation deletion and account closure are separate actions. Use the chat-management instructions for an individual conversation. Closing an account does not currently automate complete deletion of conversations and related copies across every system.

For a personal-data request or a result covering provider-held copies, email **info [at] kiloiot.de**. Identify the relevant account and the outcome you need without resending the conversation's sensitive contents. The response should explain the result and any records that must remain.

Read [How Does Kilo Handle Personal Data?](../../trust-security-compliance/privacy-and-data-protection.md) for your rights and [How Do I Export My Data or Leave Kilo?](../../trust-security-compliance/data-export-deletion-and-switching.md) for company data, retained records and backup handling.
