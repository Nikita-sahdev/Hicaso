---
headline: WhatsApp AI chatbot for business: the Business Platform, templates, handover and opt-in
seoTitle: WhatsApp AI Chatbot for Business: How to Build — Hicaso
description: How to build a WhatsApp AI chatbot: the Business Platform, message templates and sessions, human handover and opt-in rules you must follow.
category: ai
date: 2027-08-20
keyword: whatsapp ai chatbot
---

To build a WhatsApp AI chatbot for your business, you use the WhatsApp Business Platform, which lets your server receive customer messages through webhooks and send replies through an API. A language model can write the replies, but WhatsApp's rules on message templates, the customer service window and opt-in decide what you are allowed to send and when.

The technical part is manageable. The part that trips teams up is policy: getting approved, using templates correctly and never messaging people who have not agreed to hear from you.

## What the WhatsApp Business Platform is

WhatsApp offers two business products that are easy to confuse.

- **WhatsApp Business app.** A free app for small businesses to chat manually, with simple tools such as quick replies. Not built for custom bots.
- **WhatsApp Business Platform.** An API for medium and large use, which lets software send and receive messages. This is what a chatbot uses. Meta provides the Cloud API, and you can also work through approved Business Solution Providers.

Details of access, tiers and fees change, so read Meta's official documentation for the current setup. Fees are generally tied to message categories and country, and Meta publishes its current pricing. We do not quote amounts here because they change.

## What you need before you start

1. **A Meta business account,** often called a Meta Business portfolio, and business verification for higher limits and features.
2. **A WhatsApp Business account** connected to a phone number that is not already registered on a regular WhatsApp account.
3. **A display name and profile** that follow Meta's naming rules.
4. **A server** that exposes a public HTTPS endpoint to receive webhooks.
5. **A language model** and the content the bot should answer from.
6. **An approach to consent,** covered below.

Start in the sandbox or test number Meta provides in its developer tools, then move to your production number.

## How messages flow

The loop is simple.

1. A customer sends a message to your WhatsApp number.
2. Meta sends a webhook to your server with the message data.
3. Your server verifies the request, reads the message and decides what to do. For a chatbot, it looks up relevant content and calls a language model.
4. Your server calls the WhatsApp API to send the reply.
5. Meta delivers it, and sends status updates such as sent, delivered and read to your webhook.

Details to get right:

- **Verify webhooks.** Follow Meta's documented verification and signature checks so no one can fake messages to your endpoint.
- **Respond quickly.** Acknowledge the webhook fast, and do the model call asynchronously. Slow responses can lead to retries and duplicates.
- **Handle duplicates.** Store message IDs and ignore repeats.
- **Handle media.** Customers send images, voice notes and documents. Decide what the bot does with them, such as transcribing voice notes or asking for text.
- **Keep state.** Store conversation history per customer, because WhatsApp does not give your model the history.

## Sessions and templates

This is the rule set that shapes the whole design.

### The customer service window

When a customer messages you, a window opens, historically 24 hours from their latest message, during which you can reply with free-form messages. That is the right time for an AI bot to answer in natural language.

### Outside the window: templates

Once the window closes, you cannot send free-form messages. To start or restart a conversation, you must use a pre-approved message template. Templates have fixed text with variable slots, such as "Hi {{1}}, your order {{2}} has shipped." You submit them for review, and they are grouped into categories, such as utility, authentication and marketing, which affect how they are treated and priced. Check Meta's current category definitions and review rules.

### What this means for an AI bot

- A language model can write replies freely only inside the window.
- Anything proactive, such as reminders, order updates or follow-ups after silence, must be a template.
- Do not try to disguise marketing as a utility template. Meta reviews content and can reject templates or restrict accounts for misuse.
- Plan a fallback for when the window has closed and the customer replies late. A new message from them opens a new window.

Policies evolve, so confirm the current rules in Meta's documentation before you design around them.

## Opt-in rules

WhatsApp expects businesses to message only people who have agreed to receive messages from them on WhatsApp.

- **Collect clear opt-in.** For example, a checkbox on a form, a request in your app or a message the customer started themselves. Say what you will send.
- **Record it.** Keep proof of when and how each person opted in.
- **Make opting out easy.** Honor stop requests immediately and keep a suppression list.
- **Follow local laws too.** Rules on consent and marketing messages vary by country, including data protection laws in places such as the EU, UK and India. Ask a lawyer who knows your markets.
- **Watch quality signals.** If many customers block or report you, Meta can limit your sending or restrict the account.

Customer-initiated conversations are simpler because the customer reached out. Proactive messages are where opt-in matters most.

## Adding the AI

The model sits in step 3 of the loop, and the usual architecture applies.

- **Ground answers in your content** using retrieval, as described in our post on [how to build an AI chatbot](/blog/how-to-build-an-ai-chatbot).
- **Keep replies short.** WhatsApp is a phone chat. Short paragraphs and, where useful, interactive buttons or lists work better than long text.
- **Use interactive messages.** The platform supports reply buttons and list messages, which reduce typing and mistakes.
- **Handle languages.** Customers write in many languages and mix them. Test the ones you serve.
- **Respect privacy.** Messages are personal data. Decide what you store, for how long and who can read it. Tell customers it is an automated assistant, and link to your privacy policy.
- **Do not collect sensitive data in chat** such as card numbers or passwords. Send customers to a secure page instead.

Business-use planning appears in our post on [AI chatbot use cases for business](/blog/ai-chatbot-for-business-use-cases), which helps with choosing what the WhatsApp bot should do first.

## Handover to a person

Every WhatsApp bot needs a clear route to a human.

1. **Define triggers.** The customer asks for a person, the bot cannot answer, the topic is sensitive or sentiment is negative.
2. **Pause the bot.** Once a human takes over, the bot should stop replying in that thread, otherwise customers get two voices.
3. **Pass context.** Give the agent the transcript and a summary.
4. **Use a shared inbox.** Many Business Solution Providers and help desk tools offer a team inbox for WhatsApp, so several agents can handle conversations. Check what your provider supports.
5. **Mind the window.** If an agent needs more than the window allows, they will need a template to reopen the chat.
6. **Resume the bot** only when the agent hands the conversation back.

## Testing and launch

- Test with the sandbox number and a few team phones.
- Send messages of every type: text, images, voice notes, emoji, long messages and rapid-fire bursts.
- Test the window expiry by waiting out the period, or by simulating it.
- Submit templates early. Approval can take time, and rejections need fixes.
- Launch to a small set of customers first.
- Monitor delivery failures, quality ratings, handover volume and answer quality by reading conversations.

## Questions people ask

### Do I need the WhatsApp Business Platform to build a chatbot?

Yes. The standard WhatsApp Business app is meant for manual use, so a chatbot that receives and sends messages automatically uses the Business Platform, directly or through a provider.

### Can the chatbot send messages first?

Only with an approved template, and only to people who opted in. Free-form replies are limited to the customer service window after the customer's own message.

### How much does it cost?

Meta charges based on the type of message and the country, and your provider may add its own fees. Check Meta's current pricing page, and estimate from your expected message volume and mix of categories.

### Can I use a personal number?

A number already registered to a personal WhatsApp account cannot be used for the Platform unless you remove that account first. Many businesses use a dedicated number. Follow Meta's current onboarding guidance.

If you want a team to build a WhatsApp assistant with template management, handover and a model you can trust, see [our AI chatbot development service](/services/ai-chatbot-development) and tell Hicaso which conversations you want to automate.
