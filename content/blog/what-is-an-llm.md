---
headline: What is an LLM? A plain explanation for founders and product teams
seoTitle: What Is an LLM? Plain Guide for Founders — Hicaso
description: Learn what a large language model is, what it does well, where it fails, and how to decide if one belongs in your product.
category: ai
date: 2026-12-07
keyword: what is an llm
---

An LLM, or large language model, is a program trained on a very large amount of text so that it can predict what text should come next. Given a question, an email thread or a block of code, it produces a likely continuation, and that is how it answers, summarizes, translates and writes.

It is not a database, a search engine or a person who understands your business. It is a pattern engine that is very good with language and unreliable with facts it was never given. Knowing that difference is most of what a founder or product lead needs to make sensible decisions.

## How an LLM works, without the math

An LLM is a neural network trained on text. During training it sees huge numbers of sentences with the next piece missing, guesses the missing piece, and gets corrected. Repeat that enough times and the network builds an internal model of grammar, facts, writing styles and common reasoning patterns.

Two terms come up in every conversation, so it helps to know them:

- **Token.** The unit a model reads and writes. A token is usually a word or part of a word. Providers charge and set limits by tokens, not by words.
- **Context window.** The amount of text the model can consider at once, covering your instructions, any documents you paste in, the conversation so far and the answer it is writing. Anything outside the window does not exist for the model.

When you send a request, the model does not look anything up. It reads your tokens, then generates its answer one token at a time, each chosen from a probability distribution. That is why the same question can produce slightly different answers on different runs.

## Training, fine-tuning and prompting

People mix these three up, and they lead to very different budgets.

1. **Training (pretraining).** Building the base model from scratch on a vast text collection. This takes specialist teams and very large compute. Almost no product company does this.
2. **Fine-tuning.** Continuing to train an existing model on your own examples so it adopts a style, format or narrow task. It is useful, but it is not the way to teach a model your changing company facts.
3. **Prompting.** Giving the model instructions and context at request time. This is where most products start and, often, where they stay.

For facts that change, such as product catalogs, policies and support articles, the usual approach is to retrieve the relevant text and put it in the prompt. This pattern is called retrieval-augmented generation, or RAG.

## What LLMs do well

LLMs are strongest where the input and output are language and a human can quickly check the result.

- **Summarizing and rewriting.** Long documents, call transcripts, support threads, release notes.
- **Extracting structure from messy text.** Pulling names, dates, amounts and intent out of emails or PDFs into fields your system can store. Most providers support structured output formats for this.
- **Classifying and routing.** Tagging tickets by topic or urgency, or deciding which team should see a message.
- **Drafting.** First versions of replies, descriptions and documentation for a person to edit.
- **Answering questions over supplied material.** When the answer is in the text you provide, a model is good at finding and phrasing it.
- **Code assistance.** Explaining, drafting and reviewing code, with a developer in the loop.
- **Conversation.** Natural-language interfaces on top of your existing data and actions. See our work on [AI chatbot development](/services/ai-chatbot-development).

The pattern is the same each time: the model handles the language, and your system handles the facts and the rules.

## Where LLMs fail

This is the section to read twice before you commit budget.

### Hallucination

A model can state something false in a confident, fluent tone. It does this because it produces plausible text, not verified text. A question about an obscure regulation, a person, a citation or your own pricing can get a made-up answer if the right facts are not in the prompt. The mitigation is to ground the model in your data, ask it to cite the source passage, and let it say "I do not know."

### Weak arithmetic and exact lookups

Models can reason through math and logic, but they are not calculators or databases. For totals, tax, inventory counts or anything with one right answer, call real code or a real query and let the model explain the result.

### Stale knowledge

A model knows what was in its training data, up to a cutoff date. It does not know yesterday's news or your internal changes unless you supply them.

### Inconsistency

Because output is sampled, two runs can differ. You can lower randomness with settings, but you should still test your prompts on a fixed set of examples and rerun them whenever you change the model or prompt.

### Prompt injection and data exposure

If a model reads untrusted text, such as an email or a web page, that text can contain instructions that try to redirect it. If a model also has tools, such as sending email or issuing refunds, that becomes a security problem. Give models the minimum access they need and require human approval for actions that cannot be undone.

### Privacy

Anything you send to a hosted model leaves your systems. Check the provider's data-handling terms, and decide what must never be sent, such as health records or card numbers, before the first prototype.

## Open and hosted models

You will choose between two broad options.

| | Hosted API | Self-hosted open-weight model |
|---|---|---|
| Setup | Call an API, start in days | Needs GPUs and operations work |
| Quality ceiling | Usually the strongest models | Strong, but check the specific model |
| Data control | Data goes to the provider | Data stays in your environment |
| Cost shape | Pay per token | Pay for infrastructure whether used or not |
| Good fit | Most first products | Strict data rules, steady high volume |

Most teams should start with a hosted model, learn what the product really needs, and only then ask whether self-hosting is worth the operational load. You can see how hosted providers are used in practice on our [OpenAI technology page](/technologies/openai).

## How to decide if an LLM belongs in your product

Ask these questions in order:

1. **Is the task about language?** If it is a fixed calculation or a simple rule, write code instead.
2. **Can a wrong answer be caught?** If a human reviews the output, or the cost of a mistake is low, you have room. If a wrong answer causes real harm, add checks or keep a person in charge.
3. **Do the needed facts exist in text you can supply?** If not, the model will guess.
4. **Can you measure quality?** Collect real examples with the answers you want. Without a test set you are judging by feel.
5. **What is the cost per request at your volume?** Estimate tokens per request, multiply by requests per month, and check the provider's pricing page for the current rates.

If you answer yes to most of these, build a small prototype on real data before committing to a full build. A short [AI consulting](/services/ai-consulting) engagement or an internal spike can answer the feasibility question cheaply.

## Questions people ask

### Is an LLM the same as ChatGPT?

No. ChatGPT is a product built on top of language models. An LLM is the underlying model, and many products, including coding tools, support bots and writing assistants, are built on one.

### Does an LLM understand what it says?

It models language and patterns very well, and it can reason through many problems, but it can still be wrong. Treat its output as a draft to verify, not a fact to trust.

### Can an LLM learn from my company data?

Yes, in two ways. You can supply your documents in the prompt at request time, usually through retrieval, or you can fine-tune a model on examples. Retrieval is the usual first choice because it keeps answers current and traceable to a source.

### Will an LLM replace my developers or support team?

It changes the work more than it removes the need for people. Models handle the repetitive language tasks, while people handle judgment, exceptions and accountability.

If you want a team to scope and build an LLM feature with you, see [our generative AI service](/services/generative-ai) and tell Hicaso what you are trying to ship.
