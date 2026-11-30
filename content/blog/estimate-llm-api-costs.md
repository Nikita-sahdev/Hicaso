---
headline: How to estimate LLM API costs from your own traffic
seoTitle: Estimate LLM API Costs From Your Traffic — Hicaso
description: Learn to estimate LLM API cost from tokens per request, requests per day, caching and model choice, with a worked method you can reuse.
category: cost-guides
date: 2027-04-19
keyword: llm api cost
---

LLM API cost is tokens in, plus tokens out, multiplied by the provider's price per token, multiplied by how many requests you make. You can estimate it before building anything by measuring a few real requests, counting their tokens, and scaling by the traffic you expect.

This guide gives you a method with a worked structure you can fill in with current prices from your provider's pricing page. It does not print prices, because they change often, and it shows which choices move the bill most.

## The basic formula

For each request:

> cost per request = (input tokens x input price per token) + (output tokens x output price per token)

Then:

> monthly cost = cost per request x requests per month

Almost every provider prices input and output separately, and output tokens usually cost more than input tokens. Providers usually quote prices per million tokens, so convert carefully.

## What a token is

A token is a piece of text, often a word or part of a word. Models read and write in tokens, and providers meter by them. Different models use different tokenizers, so the same text can have a different token count on different models. A rough rule of thumb in English is that a token is a bit shorter than a word, but do not rely on it for budgeting. Use the provider's tokenizer tool or the token counts returned in API responses, which show exactly how many tokens each request used.

## Step 1: Measure tokens per request

Pick the real task and run ten to fifty typical requests. Record input and output tokens for each from the API's usage data. Then take the average, and also note the longest, since long inputs drive cost.

Break the input into parts, because each can be managed separately:

- **System prompt.** Your instructions, sent with every request.
- **Retrieved or pasted context.** Documents, search results, product data.
- **Conversation history.** For chat, earlier turns are usually sent again with each new message.
- **The user's message.**
- **Tool definitions and results,** if the model calls functions.

The output is the model's answer, including any reasoning tokens if you use a reasoning model. Some providers bill hidden reasoning tokens as output, so check how yours counts them.

## Step 2: Estimate requests per day

Work from your product, not from hope.

- For a user-facing feature: active users per day times requests per user per day.
- For a background job: items to process per day, times requests per item.
- For chat: conversations per day times turns per conversation.

Then add a growth assumption, and a range: low, expected and high. Ranges are more useful than one figure, because usage is rarely stable.

## Step 3: Apply the model's prices

Look up the current input and output prices for the model you plan to use on the provider's pricing page. Also check:

- Whether there are different prices for large context sizes
- Discounts for cached input
- Discounts for batch processing, which suits non-urgent jobs
- Rate limits, which may require a higher tier at volume
- Fees for extras such as web search, file search or image input

## A worked structure

Fill in this table with your own numbers.

| Item | Your value |
|---|---|
| Average input tokens per request | from your measurement |
| Average output tokens per request | from your measurement |
| Input price per million tokens | from pricing page |
| Output price per million tokens | from pricing page |
| Requests per day (expected) | from your product |
| Days per month | 30 |

Calculate:

1. Input cost per request = input tokens divided by one million, times the input price.
2. Output cost per request = output tokens divided by one million, times the output price.
3. Cost per request = the two added together.
4. Daily cost = cost per request times requests per day.
5. Monthly cost = daily cost times 30.

Do this for low, expected and high traffic, and for two candidate models. The comparison between models often shows more than the absolute numbers.

## What moves the bill most

### Model choice

Larger, more capable models cost more per token than smaller ones. For many tasks, such as classification, extraction and routing, a smaller model does the job. Test both on your own examples. A common design is to use a small model for easy requests and a larger one only when needed. See [how to choose an LLM for your app](/blog/how-to-choose-an-llm-for-your-app).

### Context size

Long prompts cost money on every call. Sending a whole document when the answer is in one paragraph wastes tokens. Retrieval, which sends only the relevant passages, reduces input size; see [what is RAG in AI](/blog/what-is-rag-in-ai).

### Conversation history

In a chat, each turn resends earlier turns, so cost grows as the conversation gets longer. Summarizing older turns or trimming history keeps it in check.

### Output length

Output tokens are usually the pricier kind. Ask for concise answers, set a maximum output length, and request structured output instead of long prose where you only need fields. See [structured output from LLMs](/blog/structured-output-from-llms).

### Caching

Some providers discount repeated input when a prompt starts with the same prefix, so put stable content such as instructions first and variable content last. You can also cache whole responses in your own system when the same question repeats; our post on [caching LLM responses](/blog/caching-llm-responses) explains when that is safe.

### Retries and failures

Failed calls, retries and loops where an agent calls the model repeatedly all consume tokens. Set limits on retries and on the number of steps in an agent. Agent systems are especially variable; see [AI agent development cost](/blog/ai-agent-development-cost).

### Tools and extras

Each tool definition adds input tokens. Search, code execution and image or audio input may carry their own fees.

## Self-hosting is a different cost shape

Instead of paying per token, you pay for GPUs and operations, whether or not they are busy. That can make sense at steady, high volume or under strict data rules, but it adds engineering work. Our post on [open-source LLM vs API models](/blog/open-source-llm-vs-api-models) compares the two shapes.

## Add the costs around the API

The model API is rarely the only line:

- A vector database or search index, if you use retrieval
- Hosting for your backend
- Logging and monitoring
- Embeddings, which are priced separately from chat models
- Engineering time to maintain prompts and evaluations

Include them in your total, so you see cost per user or per task, not only per token.

## Control cost without losing quality

1. **Measure first.** Log token usage per request and per feature from day one.
2. **Set budgets and alerts** in your provider's dashboard, and per-user limits in your product.
3. **Trim prompts.** Remove redundant instructions and unneeded context.
4. **Choose the smallest model that passes your tests.** You need a test set to know; see [evaluating a RAG system](/blog/evaluating-a-rag-system) for an approach.
5. **Cache** stable prefixes and repeated answers.
6. **Batch** work that is not urgent.
7. **Review monthly,** since prices and models change.

If you are planning an AI feature and want help sizing it, our [AI consulting service](/services/ai-consulting) can do a short feasibility and cost review, and our [OpenAI technology page](/technologies/openai) covers hosted model APIs.

## Questions people ask

### How do I know how many tokens my text has?

Use the provider's tokenizer tool, or read the usage fields in the API response, which report input and output tokens per call. For planning, count tokens on real samples rather than guessing from word counts.

### Why is my bill higher than my estimate?

Common causes are longer-than-expected conversations, retrieved context that is larger than you assumed, retries, reasoning tokens counted as output, and heavier real-world usage. Compare your logs to your estimate to find which input is off.

### Are output tokens really more expensive?

Most providers price output tokens higher than input tokens, but check the current pricing page, because structures differ and change. This is why limiting output length helps.

### Should I use the cheapest model?

Use the cheapest model that meets your quality bar on your own test examples. A model that costs less per token but needs several retries or produces wrong answers may cost more overall.

If you want a team to build and cost an LLM feature with you, see [our generative AI service](/services/generative-ai) and share your use case with Hicaso.
