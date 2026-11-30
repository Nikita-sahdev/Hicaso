---
headline: Vector databases explained: do you need one, or is Postgres enough?
seoTitle: Vector Database Explained: pgvector or Dedicated? — Hicaso
description: What a vector database does, when Postgres with pgvector is enough, and what to compare between options before you commit.
category: ai
date: 2027-02-15
keyword: vector database
---

A vector database stores embeddings, which are lists of numbers that represent the meaning of text, images or other data, and finds the ones closest to a query. It is how an AI app answers "which of my documents is most like this question?" quickly. For many products, Postgres with the pgvector extension does this job well enough, and a dedicated vector database is worth adding only when scale or special features demand it.

This guide explains what the database does, how the search works, when pgvector is enough and what to compare if you need something more.

## What a vector database actually does

Every piece of content, for example a paragraph of a help article, is converted by an embedding model into a vector. Similar meanings land near each other in this space, so "cancel my subscription" sits near "how do I stop my plan" even though the words differ. For the details, see [embeddings explained](/blog/embeddings-explained).

A vector database has three jobs:

1. **Store** the vectors along with the original text and metadata such as source, date and language.
2. **Search** for the vectors nearest to a query vector, which is called similarity search or nearest neighbor search.
3. **Filter** by metadata at the same time, for example "only documents for this product that this user may read."

It is the retrieval layer in a RAG system. See [what is RAG in AI](/blog/what-is-rag-in-ai).

## How similarity search works

"Closest" needs a measure of distance. The common ones are:

- **Cosine similarity or distance.** Compares the direction of two vectors and ignores their length. It is a common default for text embeddings.
- **Dot product.** Related to cosine, and equal to it when vectors are normalized.
- **Euclidean distance.** The straight-line distance between points.

Use the measure your embedding model's documentation recommends.

### Exact versus approximate search

The simplest search compares the query with every stored vector. This is exact, and it is fine for thousands or tens of thousands of vectors. It slows as the collection grows.

Larger collections use approximate nearest neighbor (ANN) indexes. They trade a little accuracy for large speed gains by searching only a smart subset. Two index families come up constantly:

- **HNSW** builds a layered graph of vectors and walks it toward the query. It usually gives fast, accurate searches at the cost of memory and build time.
- **IVF** groups vectors into clusters and searches only the nearest clusters. It uses less memory, and results depend on how many clusters you search.

Both have settings that trade speed against recall, which is the share of the true nearest neighbors you actually find. You tune them with your own data and your own test questions.

## The options

### Postgres with pgvector

pgvector is an open-source extension that adds a vector column type, distance operators and ANN indexes to PostgreSQL. Many managed Postgres services offer it. Check your provider's documentation for support and for which index types are available.

**Why teams choose it:**

- Your vectors live next to your normal data. A single query can combine similarity with ordinary SQL filters and joins.
- Permissions, backups, transactions and monitoring are what you already run.
- One fewer system to learn, pay for and keep in sync.
- Deleting or updating a document is an ordinary database operation.

**Where it strains:**

- Very large collections, or very high query rates, may need careful tuning or a bigger machine.
- Vector search and your application queries share the same database resources.
- Some advanced features offered by specialized systems, such as built-in hybrid ranking, may need extra work.

### Dedicated vector databases

These are systems built mainly for vector search, offered as managed services or software you host. Well-known names include Pinecone, Weaviate, Qdrant, Milvus and Chroma. Capabilities change quickly, so read each one's current documentation.

**Why teams choose them:**

- Designed for large-scale similarity search and high query volume.
- Built-in features such as hybrid search, metadata filtering at scale, multi-tenancy and replication, depending on the product.
- A managed service removes the work of tuning and scaling.

**Where they cost you:**

- An additional system to operate or pay for.
- Data lives in two places, so you must keep them in sync, and you cannot join vectors with your application data in one query.
- Another vendor and another security review.

### Search engines with vector support

Elasticsearch, OpenSearch and similar engines now support vector fields. If you already run one for full-text search, adding vectors there can give you hybrid search with little new infrastructure. Check the version and feature set you run.

### Libraries and in-memory indexes

Libraries such as FAISS let you build an index inside your own application. They suit prototypes, research and small, static collections. You become responsible for persistence, updates and filtering.

## When pgvector is enough

For a first product, pgvector is usually the right place to start. It is likely enough if:

- the collection is in the range from thousands to a few million chunks, a range to confirm with your own tests
- you already use Postgres
- you need to filter by user, tenant or product in the same query
- query volume is modest
- your team is small and you want fewer moving parts

A quick prototype and a measured load test will tell you more than any rule of thumb. Insert realistic data, run realistic queries and watch latency and recall.

## When to consider a dedicated database

Look beyond Postgres when you measure a real problem:

- Query latency stays too high after sensible indexing and tuning.
- The collection is large enough that memory and index builds strain your database.
- You need features you would otherwise build yourself, such as advanced hybrid ranking or quick re-indexing at scale.
- Vector search load is hurting the rest of your application, and you want to isolate it.
- Many tenants each need isolated indexes.

Move because of evidence, not because a vendor's page makes the choice look urgent.

## What to compare between options

| Question | Why it matters |
|---|---|
| Which index types and distance measures are supported? | Must match your embedding model and speed needs |
| How good is metadata filtering? | Permission filters are mandatory in many products |
| Is hybrid search (vector plus keyword) available? | Exact terms such as product codes still need keyword matching |
| How are updates and deletes handled? | Documents change; stale vectors give wrong answers |
| Where is data stored, and what are the security options? | Compliance and data residency |
| How does pricing scale? | Per vector, per query, per node; read the current pricing page |
| What is the operational load? | Backups, scaling, upgrades, monitoring |
| How hard is it to leave? | Export formats and portability |

## Practical advice that applies to any choice

1. **Keep the original text and an ID.** You will need to re-embed when you change models.
2. **Store the embedding model name and version** with each vector, so you know which space it lives in.
3. **Match the vector size** to your embedding model. A mismatch fails or gives nonsense.
4. **Filter by permissions in the database query**, not after retrieval.
5. **Measure recall on your own questions**, because the index settings that look fine on a benchmark may fail on your data.
6. **Plan for deletion.** If a user asks for their data to be removed, you must be able to delete the corresponding vectors.
7. **Keep the access layer thin.** A small retrieval function, so the store can change without rewriting the app.

For the full pipeline around the database, see [build a RAG chatbot over company documents](/blog/build-a-rag-chatbot-over-company-documents), and for choosing chunk boundaries, [chunking strategies for RAG](/blog/chunking-strategies-for-rag). Our [AI consulting](/services/ai-consulting) engagements often include a short load test like this before a store is chosen.

## Questions people ask

### What is the difference between a vector database and a normal database?

A normal database looks up exact values or ranges, such as an ID or a date. A vector database finds items that are similar in meaning, by comparing numerical vectors. Many normal databases, including Postgres, can now do both.

### Do I need a vector database for RAG?

You need somewhere to store and search embeddings, but that does not have to be a separate product. Postgres with pgvector, or the vector features of a search engine you already run, can work.

### Is pgvector fast enough for production?

For many production workloads, yes, with the right index and settings. The honest answer for your case comes from a test with your data size and query load.

### Can I switch vector databases later?

Yes, if you kept the original text and metadata. You can re-embed or copy the vectors into the new system, so keep your ingestion pipeline scripted.

If you want a team to design the retrieval layer for your product, see [our AI consulting service](/services/ai-consulting) and contact Hicaso.
