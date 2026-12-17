---
description: Start new chats, revisit history, track your request allowance, and connect your own model key in Kilo IoT.
---

# Managing chats and AI access

The Kilo AI Assistant works alongside you as you configure devices and automation. Open it using **AI Chat** in the sidebar. This page covers the workspace around the conversation itself — starting and revisiting chats, the request allowance that comes with your plan, and connecting your own model when you'd rather not work against that allowance.

## Starting a new chat

The **New Chat** action in the assistant’s top bar opens a fresh conversation. Because the assistant keeps the context of a conversation as you go — so you can refine a task across several messages — start a new chat when you move to an unrelated task, so earlier context doesn't carry over into work where it doesn't belong.

## Chat history

The top bar also opens **Chat history**, a list of your past conversations with the most recent first. Each conversation is titled from its content; one without a title yet shows as **Untitled chat**. Select any entry to reopen it and pick up where you left off. Your history persists across sessions and is scoped to you and your current organization — switch organizations and you see that workspace's conversations. Before you've chatted, the panel reads **No conversations yet**.

## Deleting a conversation

In Chat history, **Delete conversation** requests removal of that conversation. The interface has no undo, so save anything you need first. This action is separate from account closure and from handling copies already sent to a model provider. See [Privacy and Security](privacy.md) for a request covering those copies.

## Your request allowance

The assistant is part of the platform and includes a monthly allowance of AI requests that scales with your plan — higher tiers include more. Your remaining allowance is shown above the message input, so you always know where you stand.

When you reach the limit, the assistant tells you you've **reached your AI assistant limit**. The rest of the platform is unaffected — you can still monitor alarms, manage devices, and work through the regular interface. To keep using the assistant for building rules, diagnostics, and automation, either upgrade your plan or connect your own model key, which is not subject to the allowance.

## Connecting your own AI

<figure><img src="../../.gitbook/assets/ai-connect-your-model.jpg" alt="The Connect your AI panel with the Provider choice of OpenAI, Anthropic or OpenRouter, the API Key field and the Model ID field"><figcaption></figcaption></figure>

Connect your own provider account when you need a particular model or want AI usage billed under your existing provider contract. Chats that use your connection do not consume the AI request allowance included with your Kilo plan.

Kilo works with three providers: **OpenAI**, **Anthropic** and **OpenRouter**. Requests go only to each provider's official address, so there is no address field to fill in or get wrong, and your key is only ever sent to the provider it belongs to. Before you start, obtain an API key from your provider.

To connect:

1. Open **AI Chat**, then select **Connect your AI**.
2. Choose **OpenAI**, **Anthropic** or **OpenRouter** under **Provider**.
3. Enter the **API Key**. Kilo treats it as a secret and masks it in the form.
4. Enter the provider's exact model identifier under **Model ID**, or select one of the suggestions.
5. Select **Check connectivity**. Save the connection only after the panel reports **Connected**.
6. Select **Save**.

### Getting the Model ID right

Kilo sends the Model ID to the provider exactly as entered, so it must match the provider's catalog character for character. The field offers suggestions, but you can use any model that the provider makes available to your account.

**OpenRouter identifiers are namespaced** — `vendor/model`, such as `anthropic/claude-sonnet-4-6`.

### My saved connection says it is no longer supported

Earlier versions of Kilo also accepted Ollama, a custom OpenAI-compatible endpoint and a custom **Base URL**. These options are gone. If your saved connection used one of them:

- **Connect your AI** shows: "This setting uses an address or provider that is no longer supported. Choose OpenAI, Anthropic or OpenRouter and save again."
- A chat shows **AI connection needs to be updated**: "Your AI connection uses an address or provider that is no longer supported. Open AI settings, choose OpenAI, Anthropic or OpenRouter and save again."

To fix it, open **AI Chat** → **Connect your AI**, follow the steps above with an OpenAI, Anthropic or OpenRouter key, and select **Save**. Until you do, you can keep using the AI request allowance included with your plan.

### Checking the connection before you save

**Check connectivity** sends a real request to the provider. The panel reports **Connected** or **Not connected** and explains common failures:

| Message | Meaning | What to do |
|---|---|---|
| the provider rejected the API key | The key is incorrect, revoked, or belongs to another account. | Create or copy a valid key from the selected provider. |
| the provider denied this key access to the model — check that your provider plan includes it | The key is valid, but its account cannot use the model. | Choose a model included in the provider plan or update that plan. |
| the provider does not serve this model — check the model id | The Model ID is not in the provider's catalog. | Correct the ID. |
| this model has been retired by the provider — pick a current one | The provider has withdrawn the model. | Select a current model. |
| the provider refused the request for billing reasons — check the account behind this key | Billing or a spending limit is blocking the provider account. | Resolve the account issue with the provider. |
| the provider is rate limiting this key — try again in a moment | The provider is temporarily limiting requests for the key. | Wait, then check the connection again. |
| could not reach AI provider | Kilo could not reach the provider's service. | Wait a moment and check the connection again. If it persists, check the provider's status page. |

Once saved, the panel shows the provider, the masked key and the Model ID. Your own model now serves new chats without using the platform allowance. Return to **Connect your AI** to update or disconnect it.

## Where to go next

* [Working With the Assistant](querying-your-data.md) — ask questions about your live deployment
* [Building With the Assistant](building-with-ai.md) — have it provision devices and author rules
* [Privacy and Security](privacy.md) — what the assistant can and can't see
