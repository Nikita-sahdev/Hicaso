---
headline: RAG cost: what a retrieval-augmented generation system really costs to build and run
seoTitle: RAG Cost: What to Budget For — Hicaso
description: Break down RAG cost into ingestion, embeddings, storage, retrieval, model calls, evaluation and upkeep, with a way to estimate your own.
category: cost-guides
date: 2027-04-30
keyword: rag cost
---

RAG cost comes from seven places: ingesting your documents, creating embeddings, storing them, retrieving from them, calling a language model for each answer, evaluating quality, and maintaining the system after launch. For most products the largest line over time is not the model call but the engineering and upkeep around it.

This guide walks through each cost, shows which choices raise or lower it, and gives you a way to build an estimate from your own numbers instead of a vendor's headline figure.

## What you are paying for in a RAG system

Retrieval-augmented generation, or RAG, answers a question by first finding relevant passages in your own content and then asking a language model to write an answer using only those passages. If you need a refresher on the pattern, our post on [what an LLM is](/blog/what-is-an-llm) covers the basics.

A RAG system has two pipelines, and each has its own costs:

- **The indexing pipeline.** Runs when content is added or changed. It reads documents, cleans them, splits them into chunks, creates embeddings and stores them.
- **The query pipeline.** Runs on every question. It embeds the question, searches the store, optionally re-ranks results, builds a prompt and calls the model.

Indexing costs scale with how much content you have and how often it changes. Query costs scale with how many questions you get and how much text goes into each prompt.

## Ingestion and preparation

This is the cost teams underestimate most. Real company content is messy: scanned PDFs, slide decks, wikis with broken formatting, spreadsheets, email threads and duplicate files with slightly different names.

Work in this stage includes:

1. **Connectors.** Code that pulls content from Google Drive, SharePoint, Confluence, a help center or a database, and keeps pulling it as it changes.
2. **Parsing.** Turning PDFs, tables and images into clean text. Scanned documents need optical character recognition, which adds a processing step and its own errors.
3. **Cleaning and metadata.** Removing headers, footers and navigation text, and attaching fields such as source, author, date and access level.
4. **Chunking.** Splitting text into pieces small enough to retrieve precisely but large enough to make sense on their own.

None of this is glamorous, but poor parsing is the most common reason a RAG system gives bad answers. Budget engineering time here based on how many different source types you have, not how many documents.

## Embeddings

An embedding model turns each chunk of text into a list of numbers that captures its meaning, so the system can find chunks similar to a question. Providers charge by tokens processed, and the current rates are on their pricing pages.

The cost shape is simple:

- **One-time.** Embedding your existing content once.
- **Ongoing.** Embedding every new or changed document.
- **Per query.** Embedding each user question, which is tiny compared with the documents.

Two decisions change this line. First, if you switch to a different embedding model later, you generally have to re-embed everything, because vectors from different models are not compatible. Second, if your content changes constantly, a pipeline that re-embeds whole documents rather than only the changed chunks will cost more than it should.

For most business content, embedding costs are modest compared with the other lines. They matter when you have a very large archive or frequent full re-indexing.

## Vector storage and search

You need somewhere to keep embeddings and search them quickly. The main options trade effort for control:

| Option | What you manage | Cost shape |
|---|---|---|
| Postgres with the pgvector extension | Your existing database, indexes and backups | Added load on a database you may already run |
| Managed vector database | Little; the provider runs it | Usually priced by stored vectors, queries or reserved capacity |
| Search engine with vector support, such as OpenSearch or Elasticsearch | A cluster or a managed service | Cluster size, even when idle |
| Self-hosted vector database | Servers, upgrades, scaling | Infrastructure plus engineering time |

For a few hundred thousand chunks, pgvector on a database you already operate is often enough and avoids a new vendor. At larger scale or higher query rates, a dedicated service may be worth it. Check each provider's pricing page for current numbers, and ask what happens to cost when your content doubles.

Storage also includes the original documents and the metadata, plus backups. If you need per-user access control, so that people only retrieve what they are allowed to see, that adds design and testing work, and it is not optional for internal tools that touch sensitive content.

## Retrieval quality work

Plain vector search is a starting point. Getting reliable answers usually needs extra steps, and each has a cost in engineering and in latency:

- **Hybrid search.** Combining keyword matching with vector similarity so exact terms such as product codes are found.
- **Re-ranking.** Using a second model to reorder the top results by relevance. This adds a model call per query.
- **Query rewriting.** Having a model rephrase a vague question before searching.
- **Filtering.** Restricting results by metadata such as product line, region or date.

Add these because your evaluation shows a problem, not because a blog post listed them. Every step you add is something to maintain and to pay for per query.

## Model calls for generation

Each answer requires a prompt containing the instructions, the retrieved chunks, the conversation so far and the question. The model charges for input tokens and output tokens, and rates vary a lot between model sizes.

You can estimate this line directly:

1. Take the average tokens in your prompt: instructions plus retrieved chunks plus history.
2. Add the average tokens in the answer.
3. Multiply by the provider's input and output rates.
4. Multiply by the number of questions per month.

Choices that raise the cost: retrieving many large chunks, long conversation history, using the largest model for every question, and asking for long answers. Choices that lower it: retrieving fewer but better chunks, trimming history, using a smaller model for simple questions and a larger one only when needed, and caching answers to repeated questions. Some providers also discount repeated prompt prefixes, so check whether your instructions can be cached.

Do not forget extra calls: a guardrail check on the question, a second pass that verifies the answer against its sources, or a classification step. Each is useful in the right product and each adds tokens.

## Evaluation and testing

This is the line most often left out of the first budget, and it is the one that decides whether the system is trustworthy.

You need a test set of real questions with known good answers and the source passages that support them. Someone who knows the content has to write or review these, which takes real time. Then you need tooling to run the set whenever you change the chunking, the embedding model, the prompt or the language model, and to compare results.

Also plan for human review early on, where people read a sample of live answers and mark them good or bad. Model-based grading can reduce that effort, but it still needs a human-checked baseline.

If you skip evaluation, you pay for it later in support tickets and lost trust instead. Our post on [what drives AI agent development cost](/blog/ai-agent-development-cost) makes the same point about testing agents.

## Upkeep after launch

A RAG system is not finished at launch. Ongoing work includes:

- **Content freshness.** Monitoring that connectors still run, that deleted documents disappear from the index and that new formats are parsed.
- **Model changes.** Providers retire and replace models. Plan time to retest when you must move.
- **Monitoring.** Logging questions, retrieved sources, answer quality signals and failure rates, while respecting privacy rules.
- **Feedback loop.** Reading questions the system could not answer and either adding content or improving retrieval.
- **Security.** Reviewing access control and the risk of prompt injection from documents that contain hostile instructions.

A sensible rule is to reserve a recurring monthly allowance of engineering time for upkeep rather than treating it as a surprise.

## How to build your own estimate

Write one line per area, with a quantity and a rate:

1. **Build:** hours for connectors, parsing, retrieval, the answer flow, the interface and security, multiplied by your team's hourly rate, plus a contingency for the messy-content surprises.
2. **Evaluation setup:** hours to build the test set and the test runner.
3. **One-time embedding:** tokens in your archive multiplied by the embedding rate.
4. **Monthly infrastructure:** storage, database or search service, and hosting.
5. **Monthly model usage:** questions multiplied by tokens per question multiplied by the model rate.
6. **Monthly upkeep:** reserved engineering hours.

Run the model-usage line at low, expected and high question volumes. The spread usually tells you more than the single number does.

When you ask a vendor or team for a quote, ask them to separate these lines, to state which model and vector store they assume, and to say who pays the provider bills directly.

## Questions people ask

### Is RAG cheaper than fine-tuning a model?

Usually it is cheaper to start and easier to keep current, because updating a document updates the answers without retraining anything. Fine-tuning suits changing the style or format of outputs, not teaching a model facts that change. Many products use both, with RAG supplying facts.

### What is the biggest hidden cost in RAG?

Content preparation and evaluation. Cleaning source documents and building a trustworthy test set both take human time, and both decide whether the answers are good.

### Does a bigger context window remove the need for RAG?

Not for most cases. Sending large amounts of text on every question raises token costs and can reduce accuracy, and it does not handle access control or a large, changing archive. For a small, stable set of documents, putting everything in the prompt can be a fair choice.

### Can I run RAG on my own servers to save money?

You can, using an open-weight model and your own vector store, and it helps when data must not leave your environment. It trades per-token charges for GPU infrastructure and operations work, so it tends to pay off only at steady, high volume.

If you want a team to scope and build a retrieval system with you, see [our generative AI service](/services/generative-ai) and bring your document types and question volume to the first conversation.
