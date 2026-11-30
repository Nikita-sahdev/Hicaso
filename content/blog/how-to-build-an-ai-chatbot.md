---
headline: How to build an AI chatbot: a step-by-step walkthrough from content to launch
seoTitle: How to Build an AI Chatbot: Step-by-Step — Hicaso
description: A practical walkthrough for building an AI chatbot: pick the job, gather content, choose a model, build retrieval, add a UI, test and launch.
category: ai
date: 2027-08-04
keyword: how to make ai chatbot
---

To build an AI chatbot, you choose one job for it, gather the content it should answer from, pick a language model, build a retrieval step that finds the right content for each question, add a chat interface, test it on real questions and launch it to a small group first. The model call is the easy part. The content, the retrieval and the testing take the time.

This walkthrough covers each step in order, with the decisions that matter at each one.

## Step 1: pick one job

Write one sentence: "This chatbot helps [who] do [what]." For example, "helps customers find answers about shipping and returns" or "helps new hires find answers in the HR handbook."

A narrow job makes everything easier: the content is smaller, the testing is clearer and the failures are easier to spot. You can widen the scope after it works.

Also write what it must not do, such as give legal advice or discuss topics outside the job.

## Step 2: gather and clean the content

The chatbot is only as good as what it can read.

- **List the sources.** Web pages, PDFs, help articles, spreadsheets, a database, past tickets.
- **Pull them into one place.** Use a crawler, an export or an API.
- **Clean them.** Remove navigation text, duplicate pages and out-of-date material. Fix conflicts between documents.
- **Keep metadata.** The title, URL, last updated date and any access level for each document.

If your content is thin, the chatbot will be too. Writing the missing answers is often the most useful work in the whole project.

## Step 3: choose a model

You will pick between a hosted model through an API and a model you run yourself. For a first build, a hosted model is the simpler route. Compare candidates on:

- **Answer quality on your own questions.** Test two or three with a sample of real questions.
- **Speed.** Visitors notice slow replies.
- **Cost.** Providers charge by tokens. Estimate tokens per question times questions per month, and check the current pricing page.
- **Context window.** How much text you can send per request.
- **Data terms.** How the provider stores and uses what you send.
- **Features.** Streaming, structured output and tool calling, depending on your needs.

Keep the model behind one function in your code so you can switch providers later. Our [OpenAI technology page](/technologies/openai) gives an idea of how this integration usually looks, and our post on [what an LLM is](/blog/what-is-an-llm) explains the model's limits.

## Step 4: build retrieval

Retrieval is how the chatbot finds the right content for each question. The standard approach is retrieval-augmented generation, or RAG.

### Chunk the content

Split each document into pieces of a few paragraphs, ideally along natural boundaries such as headings. Keep a little overlap so meaning is not cut mid-thought. Store the source title and URL with each chunk.

### Create embeddings

An embedding model turns each chunk into a list of numbers that represents its meaning. Providers document their embedding models. Use the same model for chunks and for questions.

### Store and search

Put the embeddings in a vector store. Options include PostgreSQL with the pgvector extension, a search engine with vector support or a managed vector database. If you already run PostgreSQL, pgvector avoids adding another system.

At question time, embed the question, find the closest chunks and take the top few.

### Improve the search

Pure vector search can miss exact terms such as product codes or names. Hybrid search, which combines keyword and vector results, often works better. A re-ranking step that reorders the top results with a second model can improve relevance further. Add these when your tests show retrieval is the weak point, not before.

## Step 5: write the prompt

For each question, you send the model:

1. **Instructions.** Its role, tone and rules. State that it must answer only from the supplied content and say when the answer is missing.
2. **The retrieved chunks,** labeled with their sources.
3. **The conversation so far,** trimmed to fit.
4. **The new question.**

Ask it to cite the sources it used. Keep instructions short and specific, and save the prompt in version control so changes are tracked.

A short example of the call shape, using placeholder names:

```ts
const answer = await model.generate({
  system: instructions,
  messages: [
    ...history,
    { role: "user", content: buildPrompt(question, chunks) },
  ],
});
```

The exact API differs by provider, so follow your provider's documentation.

## Step 6: add the interface

Choose where the chat lives: a web page widget, a mobile app screen, Slack, WhatsApp or an internal tool.

For a web chat:

- **Stream the reply** with server-sent events or a similar method so text appears as it is written.
- **Show sources** as links under each answer.
- **Handle errors** with a plain message and a retry, not a blank window.
- **Add a handover** path to a person or a contact form.
- **Make it accessible.** Keyboard use, focus handling and screen reader announcements for new messages.

For a mobile build, see our [mobile app development service](/services/mobile-app-development) and, for the web side, [web development](/services/web-development). If you want it on WhatsApp, read about [building a WhatsApp assistant](/blog/whatsapp-ai-chatbot-for-business) first because it adds rules of its own.

## Step 7: add memory and tools if needed

A simple question-answering bot needs only the recent conversation. Add more only when the job demands it.

- **Memory across sessions** requires storing user data, with consent and a retention plan.
- **Tools** let the bot do things, such as look up an order or create a ticket. Define each tool with a clear description and strict inputs, validate those inputs in code and confirm before actions that cannot be undone.

Every tool is new surface for mistakes and for prompt injection, where text from outside tries to redirect the model, so add them one at a time.

## Step 8: test properly

Build a test set before you ship.

1. Collect fifty or more realistic questions. Include typos, vague questions, multi-part questions and ones outside scope.
2. Write the expected answer or the expected source for each.
3. Run the bot and mark each result correct, partly correct, wrong or wrongly confident.
4. Look at failures by cause: content missing, retrieval missed, model ignored instructions.
5. Fix, then rerun the whole set. Rerun it whenever you change the model, prompt or content.

Also test safety: attempts to override instructions, requests for private data and abusive input.

## Step 9: launch and watch

- Release to a small group or a share of traffic.
- Log questions, retrieved sources, answers and feedback, and read conversations every day at first.
- Add rate limiting and monitoring for errors, latency and spend.
- Give someone ownership of content updates.
- Write a short note on what to do when the model provider changes or retires a model.

## Questions people ask

### Do I need to train my own model to build a chatbot?

No. Most chatbots use an existing model and retrieval over your content. Fine-tuning can help with style or format, but it is not the usual way to teach a model your changing facts.

### How long does it take to build an AI chatbot?

It depends on the amount of content, the integrations, the interface and how rigorous your testing is. A simple prototype on a small set of documents can come together quickly. A product-grade chatbot with handover, logging and evaluation takes much longer.

### Which programming language should I use?

Python and TypeScript are the most common, because providers and libraries support them well. Choose the one your team already knows. See our pages on [Python](/technologies/python) and [Node.js](/technologies/nodejs).

### Should I use a framework such as LangChain?

Frameworks can speed up a prototype, but they add a layer you must learn and keep updated. For a small chatbot, plain API calls and a few functions are often clearer. Decide based on how much of the framework you will use.

If you want a team to build and launch a chatbot with you, see [our AI chatbot development service](/services/ai-chatbot-development) and tell Hicaso what content and channels you have.
