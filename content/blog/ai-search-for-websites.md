---
headline: Semantic search for websites: how it differs from keyword search and how to roll it out
seoTitle: Semantic Search for Websites and Apps — Hicaso
description: Learn how semantic search differs from keyword search, why hybrid search usually wins, and how to roll AI search out on your site step by step.
category: ai
date: 2027-12-24
keyword: semantic search
---

Semantic search finds results by meaning instead of by matching the exact words typed. A visitor who searches "cheap laptop for students" can find a page titled "Budget notebooks for school" because the system compares the meaning of the query with the meaning of each page, using numerical representations called embeddings. For most sites the practical choice is hybrid search, which combines semantic matching with classic keyword search.

The change is not magic and it is not always needed. This guide explains how the two approaches differ, when each one fails, and how to roll semantic search out without breaking a search box people already use.

## Keyword search and what it misses

Traditional search, built on engines such as Elasticsearch, OpenSearch, PostgreSQL full-text search or a hosted search service, works on words. It builds an index of terms and ranks documents by how often and how prominently the query terms appear, usually with a scoring method called BM25. It also handles typo tolerance, stemming (matching "running" and "run") and filters.

It is fast, predictable and easy to explain. If someone searches for a product code or a person's name, it finds the exact match, which is often what they want.

Its weakness is vocabulary mismatch:

- Synonyms: "sofa" versus "couch".
- Different phrasing: "how do I get my money back" versus a page called "Refund policy".
- Questions written as sentences instead of keywords.
- Different languages for the same idea.

Teams patch this with synonym lists and manual boosts, which work until the catalog or content grows and nobody maintains them.

## How semantic search works

Semantic search uses an embedding model that converts text into a list of numbers, so that texts with similar meaning end up close together in a high-dimensional space. Our post on [embeddings explained](/blog/embeddings-explained) covers this idea in more detail.

The flow has two phases:

1. **Indexing.** Split your content into searchable units, such as products, articles, or passages of a long document. Create an embedding for each, and store it in a vector index.
2. **Querying.** Embed the visitor's query with the same model, find the stored items whose embeddings are nearest, and return them ranked by similarity.

Where you store the vectors is a design decision. If you already use PostgreSQL, the pgvector extension lets you keep vectors beside your other data. Dedicated vector databases and the search engines mentioned above also support vector search. [Vector databases explained](/blog/vector-databases-explained) compares the options.

## Where semantic search is weaker

Meaning-based search has its own failure modes:

- **Exact identifiers.** A query for a SKU, error code or invoice number may return items that merely feel similar. Keyword matching is better here.
- **Rare names and jargon.** The model may not have seen your internal terms, so it blurs them.
- **Negation and precision.** "Laptops without a touchscreen" can still surface touchscreen laptops.
- **Explainability.** It is harder to say why result three outranks result four, which complicates debugging.
- **Cost and latency.** Each query needs an embedding call, and indexing means embedding all your content and re-embedding whatever changes.

None of this makes semantic search a bad idea. It means it should not simply replace what you have.

## Hybrid search: usually the right default

Hybrid search runs a keyword query and a vector query, then merges the two ranked lists. A common merging method is reciprocal rank fusion, which scores each item by its position in each list and needs no tuning of incompatible scores. Many search engines and databases now offer hybrid queries natively.

Then, optionally, add a **reranker**: a second model that takes the top results from the first stage and reorders them by how well each actually answers the query. It improves relevance at the cost of some latency, so apply it only to a short list.

Hybrid retrieval gives you exact matches for codes and names, meaning-based matches for descriptive queries, and filters (category, price, language, permissions) applied in both.

## Rolling it out step by step

### 1. Collect real queries

Pull your current search logs. Look at the top queries, the queries that return nothing, and the ones where people search again immediately. These show where keyword search is failing and give you material for testing. If you have no search yet, use support questions and sales-call questions as a proxy.

### 2. Build a small relevance test set

For a sample of queries, write down which results should appear near the top. Then run your current search against them. This baseline is what makes the project measurable. Our post on [how to test AI features](/blog/how-to-test-ai-features) describes how to keep such a set and track scores. Useful measures include whether the right result appears in the top few and how highly it ranks.

### 3. Decide what to index

Start with the content that matters most, usually products or help articles. Chunk long text sensibly, with each chunk understandable on its own. Attach metadata such as category, language and access rights, so filters and permissions still work. Never let vector search return documents a user is not allowed to see.

### 4. Prototype hybrid search

Pick an embedding model and a place to store vectors, index a slice of content, and compare results with your current search on the test set. Check the failures by hand, not only the scores. Try keyword-only, vector-only and hybrid, and see where each wins.

### 5. Run it in shadow, then as an experiment

Before changing what users see, run the new search silently alongside the old one and compare results. Then serve it to a share of traffic with a feature flag. Compare outcomes that matter to you: searches followed by a click, searches with no result, searches repeated immediately, and downstream actions like purchases or ticket deflection.

### 6. Add answers carefully

Once results are good, you can place a language model on top to write a direct answer from the retrieved passages, a pattern covered in [what is RAG in AI](/blog/what-is-rag-in-ai). Keep the list of results visible, show sources, and let the model say it could not find an answer. Do this after retrieval quality is solid, since a model cannot answer well from poor results.

### 7. Maintain it

Content changes, so index updates need to be automatic: new items embedded when added, changed items re-embedded, deleted items removed. If you change the embedding model, you must re-embed everything, because vectors from different models are not comparable. Keep logging queries and review the failures regularly.

## Practical details that save time

- **Autocomplete and typos** are still best handled by keyword techniques.
- **Filters and facets** should stay deterministic. Do not ask a model to decide a price range.
- **Multilingual sites** benefit from embedding models that support several languages, which allow a query in one language to match content in another. Test the languages you need.
- **Latency** matters on a search box. Cache embeddings of frequent queries and keep the reranker short.
- **Cost** has three parts: embedding your content once, embedding each query and any reranking or answer generation. Check your provider's pricing page for current rates.

For ecommerce, relevance work ties closely to merchandising, filters and catalog quality. See [our ecommerce development service](/services/ecommerce-development) if search is part of a wider storefront project.

## Questions people ask

### Is semantic search better than keyword search?

It is better for descriptive and differently phrased queries and worse for exact codes and names. Most sites get the best result from hybrid search, which combines both.

### Do I need a vector database?

Not necessarily. If you already run PostgreSQL, pgvector may be enough for a moderate amount of content, and some search engines support vectors directly. A dedicated vector database makes sense when scale or features demand it.

### How do I know if the new search is working?

Build a test set of real queries with the results you expect, measure the current search first, then compare. Follow up with a live experiment that tracks clicks, no-result searches and conversions.

### Can I add semantic search without rebuilding my site?

Usually yes. Search is typically a separate service behind an API, so you can build the new index and swap the search box's data source behind a feature flag.

If you want a team to design and build search for your site or app, see [our web development service](/services/web-development), and Hicaso can help you plan a rollout.
