---
headline: Caching LLM responses: exact, semantic and provider prompt caching compared
seoTitle: LLM Cache: Exact, Semantic and Prompt Caching — Hicaso
description: Compare exact-match caching, semantic caching and provider prompt caching for LLM apps, with when each saves time and money and when it hurts.
category: ai
date: 2027-10-18
keyword: llm cache
---

There are three different things people call an LLM cache. Exact caching stores the answer to an identical request. Semantic caching returns a stored answer when a new question means the same thing as an old one. Provider prompt caching, offered by some model vendors, reuses the already-processed start of a long prompt so you pay less for it and wait less.

They solve different problems, carry different risks, and you can use more than one together.

## Why cache at all

Each model call costs tokens and takes time, often a second or more for the first token and longer for a full answer. If many requests are repeats or near-repeats, you pay for the same work again and again. Caching trades a little complexity for lower cost and faster replies.

It does not suit every feature. If every request is unique, or answers depend on private per-user data, a cache will rarely hit and may leak information if built carelessly.

## Exact-match caching

You compute a key from everything that affects the output, store the response under that key, and return it when the same key appears again.

### What belongs in the key

The key must include every input that changes the answer, or you will serve wrong results:

- The full prompt text, including the system prompt and any retrieved documents.
- The model name and version.
- Settings such as temperature, maximum output length and the tool definitions.
- The prompt version identifier you use for [prompt engineering](/blog/prompt-engineering-for-production-apps).
- The tenant or user ID, when the answer depends on who is asking.

Hash these into a single string and use it as the cache key in Redis, a database table or even an in-memory map for a small app.

### When it works

- Fixed content that gets processed repeatedly, such as classifying the same product description or summarizing the same published page.
- Batch jobs that may rerun after a failure.
- Development and test runs, where replaying stored responses saves money and makes tests repeatable.
- Popular questions in a public FAQ bot, if the wording is often identical.

### Limits

Exact caching hits only on byte-identical requests. "What are your hours?" and "when are you open" are different keys. In a free-text chat, hit rates tend to be low unless you normalize the input.

Normalizing helps a little: trim whitespace, lowercase, and strip punctuation before hashing. But be careful that normalization does not merge requests that should differ.

## Semantic caching

A semantic cache stores each question as an embedding, which is a list of numbers representing meaning, alongside its answer. For a new question, you compute its embedding, search for the nearest stored question, and if it is close enough, return the stored answer without calling the model.

### Components

1. An embedding model to turn text into vectors.
2. A vector store, which can be a dedicated vector database, or a Postgres table with the pgvector extension.
3. A similarity threshold that decides what counts as "the same question."
4. Metadata for expiry, tenant, language and content version.

### Why it is riskier

The threshold is the weak point. Set it too loose and the cache answers a different question with the wrong answer. "How do I cancel my subscription?" and "How do I cancel my order?" are close in meaning and need different replies. Set it too tight and it rarely hits.

Guidelines:

- Start strict and loosen only with evidence from a labeled set of question pairs.
- Only cache answers that do not depend on the user, the date or live data.
- Do not cache answers to questions that contain personal data.
- Scope the cache by tenant, language and content version so one customer never sees another's answer.
- Store the original question with each entry so you can audit hits.
- Expire entries when the underlying content changes, such as when a help article is edited.

### When it works

Semantic caching suits public, repetitive support or documentation questions where a small set of answers covers a large share of traffic. It suits poorly any case where answers are personalized, time-sensitive or high-stakes.

## Provider prompt caching

Some providers can cache the processed form of the beginning of your prompt. When your next request starts with the same long prefix, the provider reuses the work, and bills the repeated part at a reduced rate and with lower latency. The details, such as how long entries live, minimum prompt length and whether you mark cacheable sections yourself or it happens automatically, differ by provider and change over time. Read the provider's official documentation and pricing page for the current rules.

### How to get the most out of it

- **Put stable content first.** The cache matches on the start of the prompt. Place the system prompt, tool definitions and reference documents before anything that changes.
- **Put variable content last.** The user's question and recent turns go at the end. A timestamp or user name near the top breaks the match for everything after it.
- **Keep the prefix identical.** A one-character change in the shared part is a miss.
- **Send requests close together.** Cached prefixes usually expire after a period, so steady traffic keeps them warm.

### When it works

It helps most when you send the same long context repeatedly: a big system prompt, a long document the user is asking several questions about, or a large set of tool definitions. It gives little benefit for short prompts.

Unlike the other two types, provider caching does not change the answer. The model still generates a fresh reply, so there is no staleness risk from the cache itself.

## Comparison

| | Exact cache | Semantic cache | Provider prompt cache |
|---|---|---|---|
| What is reused | The full response | The full response | Processing of the prompt prefix |
| Model call skipped | Yes | Yes | No |
| Hit condition | Identical request | Similar enough meaning | Same prefix |
| Main risk | Low hit rate, stale data | Wrong answer to a similar question | Little, mostly design effort |
| Where it runs | Your code | Your code | The provider |
| Best for | Repeated identical jobs | Public FAQ-style questions | Long repeated context |

## What not to cache

- Answers containing personal or confidential data, unless the cache is scoped to that user and protected like the rest of your data.
- Anything that depends on live data, such as stock, balances or order status. Fetch these from your systems every time.
- Outputs where variety is the point, such as brainstorming.
- Responses that were flagged by moderation or failed validation.

## Invalidation and monitoring

A cache needs a plan for going stale.

1. Set a time-to-live on entries, based on how quickly the underlying facts change.
2. Include a content or prompt version in the key, so a prompt release or a document update bypasses old entries.
3. Provide a way to clear entries by tenant or topic.
4. Track the hit rate, the cost saved and user feedback on cached answers, and compare against uncached ones.

Measure before building. Log a sample of real requests, count how many are exact repeats, and estimate how many are near-repeats. If the numbers are small, skip the cache and spend the effort on shorter prompts or a smaller model instead; see [how token pricing works](/blog/how-llm-token-pricing-works).

## Questions people ask

### Does caching change the quality of answers?

Exact and semantic caches return old answers, so quality depends on whether those answers are still right. Provider prompt caching does not change answers.

### Is semantic caching safe for customer support?

For general, public questions it can be, with a strict threshold and clear scoping. For account-specific questions it is not, because answers depend on who is asking.

### Can I cache streaming responses?

Yes. Store the finished text and, on a hit, send it to the client, optionally in chunks to match the streaming interface. See [streaming LLM responses in web apps](/blog/streaming-llm-responses-in-web-apps).

### Where should I store the cache?

For exact caching, Redis or a database table is common. For semantic caching, you need vector search, which pgvector or a vector database provides.

If you are designing a model-backed feature and want the cost side planned properly, see [our generative AI service](/services/generative-ai) and tell Hicaso what you are building.
