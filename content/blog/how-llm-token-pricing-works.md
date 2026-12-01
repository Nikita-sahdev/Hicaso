---
headline: How LLM token pricing works, and how to estimate the cost of an AI feature
seoTitle: How LLM Token Pricing Works: Estimate Cost — Hicaso
description: Understand tokens, input and output rates, context and caching, then estimate your AI feature's monthly cost from your own traffic numbers.
category: ai
date: 2027-10-11
keyword: llm token
---

An LLM token is a small chunk of text, often a word or part of a word, that a model reads and writes. Providers charge per token, usually with one rate for the tokens you send in and a higher rate for the tokens the model writes back. To estimate a feature's monthly cost, multiply the tokens per request by your requests per month and by the current per-token rates from the provider's pricing page.

This post shows how to do that with your own numbers. It does not quote prices, because they change often; always read the provider's official pricing page for current rates.

## What a token is

Models do not read letters or whole words. A tokenizer splits text into pieces from a fixed vocabulary. Common English words are usually one token, longer or rarer words split into several, and numbers, code, emoji and non-English text often use more tokens than you would expect from the character count.

You do not need to guess. Most providers publish a tokenizer tool or a token-counting function in their SDK or API, and responses report how many tokens each call used. Use those real counts rather than word-count rules of thumb.

Different providers use different tokenizers, so the same text can be a different number of tokens on different models. Compare costs with each model's own count.

## What you pay for

A single request is billed on several parts.

### Input tokens

Everything you send: the system prompt, the conversation history, retrieved documents, tool definitions and the user's message. This is usually the largest part in apps that include documents or long histories.

### Output tokens

Everything the model writes, including tool-call arguments. Output tokens usually cost more per token than input tokens, and they also take longer to produce, so long answers cost money and time.

### Reasoning tokens

Some models can spend tokens "thinking" before they answer. Depending on the provider, those tokens may be billed as output even if you never see them. Check the documentation for the models you use, and look at the usage numbers in the response.

### Cached input

Providers may offer a lower rate for input that repeats across requests, such as a long fixed system prompt. See [caching LLM responses](/blog/caching-llm-responses) for how that works and when it applies.

### Other charges

Embeddings for search, image or audio inputs, fine-tuning, and hosted tools such as web search or code execution may be priced separately. Vector database hosting, logging and your own servers are further costs outside the model bill.

## The context window and why history gets expensive

A model has no memory between requests. If you want it to remember the conversation, you send the earlier messages again each time. So in a chat, request one sends the first message, request two sends the first message, the reply and the second message, and so on. The input grows with every turn, and the total tokens across a long conversation grow faster than the number of messages.

Ways to keep it under control:

- Send only the last few turns, plus a short summary of what came before.
- Retrieve only the few document passages that matter, rather than whole files.
- Keep the system prompt tight, since it is sent every time.
- Cap the output length where a short answer is enough.

## How to estimate the cost of a feature

Work from your own usage, not from a generic average.

1. **Pick a representative task.** For example: "answer a customer's question using three help articles."
2. **Count the input tokens** for a typical request. Add the system prompt, tool definitions, retrieved text, history and the user message. Use the provider's token counter.
3. **Estimate the output tokens** for a typical answer by running real examples and reading the usage figures.
4. **Look up the current rates** for input and output on the provider's pricing page for the model you plan to use.
5. **Compute the cost of one request:** (input tokens × input rate) + (output tokens × output rate), using the per-token rate after converting from the per-million figure the page shows.
6. **Multiply by volume:** requests per user per day, times users, times days in the month.
7. **Add the extras:** retries, tool-call round trips, embeddings, moderation calls and any search or hosting.
8. **Add a margin.** Real usage is messier than your estimate, so include headroom, and recheck after a month of real traffic.

### A worked structure with made-up units

Suppose a typical request has 3,000 input tokens and 400 output tokens. Say input costs X per million tokens and output costs Y per million tokens. One request costs 0.003 × X plus 0.0004 × Y. If your app handles 50,000 requests a month, multiply the per-request figure by 50,000. Plug in the real X and Y from the pricing page, and you have your model cost.

The shape of the formula is the useful part. It shows which lever matters: with these numbers, input is the bulk of the tokens, so trimming retrieved text saves more than shortening answers, unless output is priced much higher.

### Agents and multi-step workflows

A request that calls tools multiple times is multiple model calls, each carrying the growing context. Estimate the typical number of steps, and the worst case, and cost both. Put a step limit in place so a loop cannot run up a bill; see [function calling explained](/blog/llm-function-calling-explained) and [AI agent development cost](/blog/ai-agent-development-cost).

## Ways to reduce cost without hurting quality

1. **Use the smallest model that passes your tests.** Many tasks, such as classification and extraction, do not need the largest model. Run your test set on a cheaper model before assuming you need the top one.
2. **Route by difficulty.** Send easy requests to a small model and hard ones to a larger one.
3. **Shorten prompts.** Remove instructions that do not change test results.
4. **Retrieve less, better.** Good retrieval means fewer, more relevant passages. See [RAG system cost](/blog/rag-system-cost).
5. **Cache.** Reuse results for repeated requests and use provider prompt caching for long stable prefixes.
6. **Limit output.** Ask for a short format, and set a maximum output length.
7. **Batch non-urgent work.** Some providers offer a cheaper batch option for jobs that can wait. Check the current documentation.
8. **Stop wasted calls.** Validate input first, block abuse and rate-limit users so one account cannot drive the bill.

## Track real usage

Estimates are for planning. Once live, record input tokens, output tokens, model and feature name for every call, and chart cost per feature and per user. Set a budget alert with your provider if they offer one, and an internal alert for unusual spikes. A single leaked key or a looping job can cost more in a day than a normal month.

For a wider view on building the estimate, see [how to estimate LLM API costs](/blog/estimate-llm-api-costs).

## Questions people ask

### Why do output tokens cost more than input tokens?

Generating text is more computation than reading it, because the model produces one token at a time. Providers typically price output higher, so check both rates on the pricing page.

### How many tokens is a word?

It varies by language, tokenizer and the word itself. Do not rely on a fixed ratio; count tokens with the provider's tokenizer on your real text.

### Does a long system prompt cost me on every request?

Yes, unless the provider caches it at a lower rate. Every request includes the system prompt as input, so keep it as short as your tests allow.

### Is a cheaper model always better for cost?

Not always. If a cheaper model fails more often and needs retries or human fixes, the total cost can rise. Compare cost per successful result on your own test set.

If you want help sizing the running cost of an AI feature before you commit, see [our AI consulting service](/services/ai-consulting) and speak with Hicaso.
