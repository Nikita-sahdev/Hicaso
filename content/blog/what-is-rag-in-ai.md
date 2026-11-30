---
headline: What is RAG in AI? Retrieval-augmented generation explained
seoTitle: What Is RAG in AI? RAG LLM Explained — Hicaso
description: Retrieval-augmented generation explained in plain terms: how RAG works, when it helps your LLM app, and the problems it cannot fix.
category: ai
date: 2027-01-11
keyword: rag llm
---

RAG, short for retrieval-augmented generation, is a way of making a language model answer from your documents. The system first retrieves the passages most relevant to the question, then passes them to the model along with the question, and the model writes an answer based on that text.

It exists because a model on its own knows only what was in its training data. It does not know your pricing, your policies or last week's changes. RAG gives it that information at the moment of the question, without retraining anything.

## The problem RAG solves

Ask a general model "What is our refund window for annual plans?" and it has two options: say it does not know, or guess in a confident voice. The second is called hallucination, and it is the main reason teams add RAG.

You could paste your whole policy into every request, but that fails fast. Documents are long, context windows are limited, and you pay for every token you send. RAG solves this by sending only the few passages that matter for each question.

## How RAG works, step by step

A RAG system has two phases: preparing your content ahead of time, and answering questions at request time.

### Preparing the content

1. **Collect documents.** Help articles, product pages, manuals, contracts, wiki pages, tickets.
2. **Clean them.** Remove navigation text, duplicates and out-of-date versions.
3. **Split them into chunks.** Each chunk is a passage small enough to be useful on its own, such as a section or a few paragraphs. See [chunking strategies for RAG](/blog/chunking-strategies-for-rag).
4. **Create embeddings.** An embedding model turns each chunk into a list of numbers that captures its meaning. Chunks with similar meaning get similar numbers. See [embeddings explained](/blog/embeddings-explained).
5. **Store them.** The vectors and the original text go into a vector index or a database that supports vector search. See [vector databases explained](/blog/vector-databases-explained).

### Answering a question

1. **Embed the question** with the same embedding model.
2. **Retrieve.** Search the store for the chunks whose vectors are closest to the question's vector. Often you also run a keyword search and merge the results.
3. **Build the prompt.** Put the question, the retrieved chunks and instructions into one prompt. A typical instruction is "answer only from the context below; if the answer is not there, say so."
4. **Generate.** The language model writes the answer.
5. **Cite.** The system shows which passages the answer came from, so a reader can check.

The model never "learns" your documents. It reads the right pages each time, like an open-book exam.

## What RAG is good for

- **Question answering over your own content.** Support assistants, internal policy bots, documentation search.
- **Keeping answers current.** Update a document and the next answer reflects it. No retraining.
- **Showing sources.** Because the answer is built from specific passages, you can link them.
- **Permissions.** You can filter retrieval by what the current user is allowed to see, which is harder to do with a trained model.
- **Reducing, not removing, invented answers.** Grounding makes the model more likely to stay with the facts.

Many [AI chatbot development](/services/ai-chatbot-development) projects are RAG systems at heart: a chat interface in front, and retrieval over company content behind it.

## What RAG cannot fix

RAG is often sold as a cure for every model problem. It is not.

### Bad or missing documents

If the answer is not in your content, or the content is out of date or contradicts itself, RAG will retrieve the wrong thing or nothing. The quality of the answer cannot exceed the quality of the source material.

### Poor retrieval

If the right passage is not retrieved, the model cannot use it. Retrieval can fail when chunks cut a thought in half, when the question uses different words than the document, or when the answer needs facts from several places. Most RAG quality problems are retrieval problems, not model problems.

### Reasoning and math

If the task needs exact calculation or multi-step logic over many numbers, retrieval does not help. Use code or a database query for the exact part and let the model explain it.

### Style and behavior

If you want the model to always write in a certain format or tone, a clear prompt is usually enough, and fine-tuning is the next option. RAG supplies facts, not habits. See [RAG vs fine-tuning](/blog/rag-vs-fine-tuning).

### Hallucination, completely

The model can still ignore the context, misread it or blend it with its own guesses. You reduce this with strong instructions, requiring citations, letting the model say "I do not know," and testing. You do not remove it.

### Security risks

Retrieved text is untrusted input. A document or web page could contain instructions aimed at the model. Treat retrieved content as data, limit what tools the model can use, and review [prompt injection explained](/blog/prompt-injection-explained).

## When to use RAG and when not to

Use RAG when:

- the answers live in documents that change
- users need to see sources
- the content is too large to paste into a prompt
- different users may see different content

Consider something else when:

- the knowledge fits in a short prompt that rarely changes, since a plain prompt is simpler
- the data is structured, such as orders and balances, where a database query or an API call gives exact answers
- you need a consistent style or format across all outputs, where fine-tuning may fit better
- the task is not about looking things up at all

A good rule: if a person would answer by searching a document, RAG fits. If they would answer by running a calculation or a database query, call the tool directly.

## RAG components you will choose

| Component | What it does | Typical choices |
|---|---|---|
| Loader | Reads PDFs, web pages, wikis, tickets | Custom code, document parsers |
| Chunker | Splits text into passages | By heading, by size with overlap |
| Embedding model | Turns text into vectors | Hosted API or open model |
| Vector store | Finds similar chunks | Postgres with pgvector, dedicated vector databases |
| Retriever | Picks the chunks to send | Vector search, keyword search, a mix, re-ranking |
| Generator | Writes the answer | A hosted or self-hosted LLM |
| Evaluator | Tests the whole thing | Your own question set |

You can start small. A first version can use one embedding model, Postgres with pgvector and one language model, and it can run on a modest server.

## How to start

1. Pick one narrow use case, such as the help center for a single product.
2. Gather the real questions people ask, with the correct answers.
3. Build the simplest pipeline: load, chunk, embed, store, retrieve, answer with sources.
4. Measure it against your question set before showing it to anyone. See [evaluating a RAG system](/blog/evaluating-a-rag-system).
5. Fix retrieval problems first, then adjust the prompt.
6. Add monitoring, so you see questions the system could not answer, and use them to improve your documents.

For a full walkthrough, see [build a RAG chatbot over company documents](/blog/build-a-rag-chatbot-over-company-documents).

## Questions people ask

### What does RAG stand for in AI?

It stands for retrieval-augmented generation. "Retrieval" is finding relevant text. "Generation" is the model writing an answer. "Augmented" means the retrieved text is added to the prompt.

### Is RAG better than fine-tuning?

They solve different problems. RAG supplies facts that change and can show sources. Fine-tuning changes how a model behaves, for instance its format or tone. Many products use RAG first, and some use both.

### Does RAG stop hallucinations?

It reduces them by grounding answers in your text, but it does not stop them. The model can still misread or ignore the context, so you need citations, an "I do not know" path and testing.

### Do I need a vector database for RAG?

Not necessarily. For a modest amount of content, Postgres with the pgvector extension is often enough. A dedicated vector database becomes worth considering at larger scale or with special search needs.

If you want a team to design and build a retrieval system on your content, see [our generative AI service](/services/generative-ai) and speak to Hicaso.
