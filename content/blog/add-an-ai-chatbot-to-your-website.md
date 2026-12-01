---
headline: How to add an AI chatbot to your website that answers from your own content
seoTitle: Add an AI Chatbot to Your Website Properly — Hicaso
description: Step by step guide to putting an AI chatbot on your website that answers from your own content, with handover to a person and privacy checks.
category: ai
date: 2027-07-16
keyword: ai chatbot for website
---

To add an AI chatbot to your website, you pick a source of truth for its answers, connect a language model to that content, embed a chat widget on your pages and set clear rules for when it hands over to a person. You can do this with a hosted chatbot product in a day or build your own for more control.

The part that decides whether it helps or annoys visitors is not the widget. It is the content behind it, the limits you set and what happens when it does not know the answer.

## Decide what the chatbot is for

Start with one job. A website chatbot can do several things, but each one needs different content and rules.

- Answer questions about products, services, pricing policy or shipping from your own pages.
- Help visitors find a page or document.
- Qualify leads by asking a few questions and passing details to your team.
- Book a call or a demo.
- Give first-line support for existing customers.

Pick the one that matters most, and ship that. A chatbot that tries to do everything gives vague answers to all of it.

## Choose how to build it

There are three routes, and which suits you depends on control, time and data rules.

| Route | What it is | Suits you if |
|---|---|---|
| Hosted chatbot product | You paste a site URL or upload documents and add a script tag | You want something live quickly and the content is simple |
| Workflow or builder tool | You assemble the chatbot from connectors and a model | You want some custom logic without much code |
| Custom build | Your own retrieval, model calls, interface and logging | You need control over quality, data, design or integrations |

Our post on [no-code builders versus custom builds](/blog/no-code-ai-agent-builder-vs-custom) goes through the signs that you need the third. For a first version, many teams start with the first or second and move later.

## How a chatbot answers from your content

A language model does not know your business. To answer from your content, the usual pattern is retrieval-augmented generation, or RAG:

1. **Collect the content.** Web pages, help articles, PDFs, FAQs, policies.
2. **Split it into chunks.** Sections of a few paragraphs, with the page title and source link kept alongside.
3. **Index the chunks.** Convert them into embeddings, which are numerical representations of meaning, and store them in a vector database or a search index. PostgreSQL with the pgvector extension is one common choice, and managed vector services are another.
4. **Retrieve at question time.** When a visitor asks something, find the chunks most relevant to the question.
5. **Generate the answer.** Send the question and those chunks to the model with instructions to answer only from the supplied text, and to say so when the answer is not there.
6. **Show sources.** Link to the pages used, so visitors can check.

Our post on [how to build an AI chatbot](/blog/how-to-build-an-ai-chatbot) walks through this in more detail.

## Prepare your content first

Most disappointing chatbots fail because of the content, not the model.

- **Remove duplicates and old pages.** If three pages give different shipping times, the bot will repeat one of them.
- **Write answers that stand alone.** A paragraph that says "see above" retrieves badly.
- **Fill gaps.** Look at the questions your team gets by email and chat. If the answer is not written down anywhere, write it.
- **Mark what is out of bounds.** Legal advice, medical advice and anything you do not want the bot to discuss.
- **Name an owner.** Someone must update the content when prices, policies or products change.

## Write the instructions

The system prompt is where you set behavior. Cover these points in plain language:

- Who the bot is and who it speaks to.
- That it must answer only from the supplied content.
- What to do when the content does not contain the answer: say so and offer a person or a contact form.
- Tone and length. Short answers suit a website chat.
- Topics it should refuse.
- That it never invents prices, dates or policies.

Test the instructions with awkward questions, because visitors will ask them.

## Design the handover to a person

Every chatbot needs an exit. Decide:

- **When to hand over.** The bot cannot answer, the visitor asks for a person, the visitor sounds frustrated, or the topic is sensitive.
- **How.** A live chat takeover, a contact form, an email with the conversation attached or a booking link.
- **What travels with the handover.** The conversation so far, the visitor's contact details if they gave them and the page they were on. Making someone repeat their problem defeats the point.
- **What happens outside working hours.** Tell the visitor when to expect a reply and collect an email address.

## Build the widget and the experience

If you build your own interface, a few details matter:

- **Streaming.** Show the answer as it is written, using server-sent events or a similar method, so the visitor is not looking at a spinner.
- **Opening message.** Say what the bot can help with, and that it is automated.
- **Suggested questions.** A few clickable examples help visitors who do not know what to ask.
- **Mobile layout.** Test on a phone. A chat window that covers the page's buttons will frustrate people.
- **Accessibility.** Keyboard operation, visible focus, readable contrast and support for screen readers. Live regions help assistive technology announce new messages.
- **Page speed.** Load the widget script after the main content so it does not delay the page.

Our [web development service](/services/web-development) page covers this kind of front-end work.

## Privacy and data protection

A chatbot collects what people type, and people type personal details.

1. **Disclose.** Tell visitors it is an automated assistant and link to your privacy policy.
2. **Minimize.** Do not ask for more than you need, and tell visitors not to enter sensitive information such as card numbers.
3. **Check your provider.** Read how the model provider and any chatbot vendor store, retain and use conversation data, and whether it is used for training.
4. **Set retention.** Decide how long to keep transcripts and who can read them.
5. **Respect regional rules.** If you have visitors in the EU, UK or other places with data protection laws, check requirements for consent, notices and data transfers. Ask a lawyer who knows your case.
6. **Guard against misuse.** Add rate limits and bot protection so no one runs up your model bill or tries to extract your instructions.

## Test before launch

- Build a list of at least fifty real questions, including ones the bot should refuse and ones it cannot answer.
- Check each answer against the source. Mark correct, partly correct, wrong and wrongly confident.
- Try attempts to make it ignore its rules.
- Test the handover path end to end.
- Launch to a small share of traffic first, then read the transcripts every day for the first weeks.

## Questions people ask

### How long does it take to add an AI chatbot to a website?

A hosted product can be live in an afternoon. A custom build with your own retrieval, handover and design takes longer, depending on your content, integrations and the quality bar you set. Preparing the content often takes more time than the code.

### Will the chatbot make things up?

It can, which is why you ground it in your content, instruct it to say when it does not know and test with real questions. You cannot remove the risk completely, so show sources and keep a route to a person.

### Does an AI chatbot work with WordPress, Shopify or a custom site?

Most chatbot products offer a script you add to any site, and plugins for common platforms. A custom build can sit on any stack. Our pages on [Shopify](/technologies/shopify) and [Next.js](/technologies/nextjs) cover two common cases.

### How do I know the chatbot is helping?

Track whether visitors get an answer, ask for a person, leave the chat unsatisfied or go on to take an action you care about. Review transcripts regularly. Numbers without reading real conversations hide the failures.

If you would like a team to build a chatbot on your own content, see [our AI chatbot development service](/services/ai-chatbot-development) and tell Hicaso what you want visitors to be able to do.
