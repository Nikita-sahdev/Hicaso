---
headline: Site search for web apps: database search, a search engine or semantic search
seoTitle: Site Search for Web Apps: Three Options — Hicaso
description: Compare database search, a dedicated search engine and semantic search for your web app, and learn how to pick one based on your data and users.
category: web
date: 2028-01-07
keyword: site search
---

Site search for a web app comes in three levels. You can query your existing database, run a dedicated search engine next to it, or add semantic search that matches meaning instead of exact words. Start with the database, and move up only when real users show that it is not finding what they type.

Most teams reach for a search engine too early. Others stay with a plain `LIKE '%term%'` query long after it stops working. This post shows where the lines are so you can choose with your data and your users in mind.

## What users expect from search

Before you pick a tool, write down what a good search result means for your product. Users do not think in terms of indexes. They expect a few things:

- **Typo tolerance.** Someone types "invoce" and still finds invoices.
- **Relevance ordering.** The best match comes first, not the oldest or the newest.
- **Speed.** Results appear as they type, or close to it.
- **Filters.** They narrow by date, status, category or owner.
- **Matches on partial words.** "cust" finds "customer".

A tool that cannot do the ones you need is the wrong tool, however popular it is. A small internal app with a few thousand rows has very different needs from a marketplace with a million listings.

## Option 1: search inside your database

If your data already lives in PostgreSQL or MySQL, the first thing to try is the search that ships with it. No new service, no sync job, and your results are always consistent with your data.

### PostgreSQL full-text search

PostgreSQL has built-in full-text search. You turn text into a `tsvector`, turn the user's input into a `tsquery`, and match them. A GIN index keeps it fast. It handles stemming, so "running" matches "run", and it can rank results with `ts_rank`.

```sql
SELECT id, title
FROM articles
WHERE to_tsvector('english', title || ' ' || body) @@ plainto_tsquery('english', 'invoice export')
ORDER BY ts_rank(to_tsvector('english', title || ' ' || body), plainto_tsquery('english', 'invoice export')) DESC
LIMIT 20;
```

In practice you store the `tsvector` in a generated column and index that column, so it is not rebuilt on every query. The `pg_trgm` extension adds trigram matching, which gives you typo tolerance and partial-word matching.

MySQL also has full-text indexes, with fewer ranking and language options.

### Where database search stops working

Database search is a good fit when:

- You have thousands to a few hundred thousand records.
- Users search one or two fields, such as names or titles.
- Filters matter more than ranking.

It starts to strain when you need ranking tuned by field weight, synonyms, "did you mean" suggestions, faceted counts across many fields, or search-as-you-type across a large data set. Heavy search queries can also compete with your normal traffic on the same database.

## Option 2: a dedicated search engine

A search engine is a separate service built to index text and answer queries quickly. Common choices are Elasticsearch, OpenSearch, Meilisearch, Typesense and Algolia. The first four can be self-hosted. Algolia is a hosted service. Check each project's own documentation for current features and limits.

What you gain:

- Typo tolerance and prefix matching that work well out of the box in tools like Meilisearch and Typesense.
- Relevance tuning: boost a title over a body, rank by popularity, apply synonyms.
- Facets, which are the "Category (42)" counts beside a result list.
- Fast response under heavy read load, away from your main database.

What it costs you:

- **Another system to run.** Hosting, upgrades, backups and monitoring. A hosted service moves this off your plate and onto a bill.
- **Syncing.** Your database is the source of truth, so every create, update and delete has to reach the search index. Miss one and users see stale or ghost results.
- **Two places to secure.** Search results must respect permissions. If a user cannot open a record, it cannot appear in their results.

### Keeping the index in sync

You have three common patterns:

1. **Write in the same request.** After saving to the database, send the change to the search index. Simple, but a failure between the two leaves them out of step.
2. **Background job or queue.** Save to the database, enqueue a job, and let a worker update the index. Retries handle temporary failures.
3. **Change data capture.** A tool reads the database's change log and feeds the index. More setup, but it catches every change, including ones made outside your app code.

For most teams, pattern 2 plus a nightly full re-index as a safety net is enough.

## Option 3: semantic search

Keyword search matches words. Semantic search matches meaning. A user typing "how do I get my money back" finds the refund policy even though the word "refund" is not in the query.

It works with embeddings. An embedding model turns a piece of text into a list of numbers that places similar meanings close together. You embed your content once, store the vectors, then embed each query and find the nearest vectors. You can store vectors in PostgreSQL with the pgvector extension, or in a dedicated vector database. See our explainer on [vector databases](/blog/vector-databases-explained) for the trade-offs.

### When semantic search is worth it

- Users describe a problem in their own words, not in your product's terms.
- Your content is long-form: help articles, documents, tickets, listings with descriptions.
- Users search in several languages, and the embedding model supports them.

It is weaker when users search for exact things such as order numbers, SKUs, names or error codes. A model that "understands" meaning can rank an exact code below a similar-looking one.

### Hybrid search

The practical answer is usually both. Run a keyword query and a vector query, then merge the two ranked lists, often with a method called reciprocal rank fusion. Several engines, including Elasticsearch and OpenSearch, support hybrid queries, and PostgreSQL can do it with full-text search plus pgvector. This is also the base for question-answering over your own content, covered in our post on [what RAG is in AI](/blog/what-is-rag-in-ai).

## How to choose

| Situation | Start with |
|---|---|
| Internal tool, small data, filters matter | Database search or plain filters |
| Customer-facing search, thousands to millions of items | Dedicated search engine |
| Help center or documents, vague queries | Semantic or hybrid search |
| Exact identifiers (SKUs, order IDs) | Keyword search first, semantic as a supplement |

A useful rule is to ship the smallest option, log every query, and look at what users type and what they click. Queries with no results and queries followed by no click show you exactly where search is failing.

## Build the search experience, not just the index

The tool matters less than the interface around it.

1. **Debounce input.** Wait a short moment after the last keystroke before sending a request, so you do not fire one per letter.
2. **Show loading and empty states.** A blank panel looks broken. Say "No results for X" and offer a next step.
3. **Highlight matches.** Show the matching words in the snippet so users see why a result appeared.
4. **Support the keyboard.** Arrow keys, Enter to open, Escape to close. A command-palette style search is often the fastest way around an admin or SaaS app.
5. **Apply permissions at query time.** Filter by tenant and role inside the search query, not after the results come back.
6. **Plan for relevance review.** Keep a list of ten to twenty real queries and the results you expect. Re-run it whenever you change the index or ranking.

If search touches customer data, add it to your threat model. A search endpoint is a data-exposure path, and our [web app authentication](/blog/web-app-authentication) guide covers the access rules it must follow.

## Questions people ask

### Can I use Google or a site search widget instead of building my own?

For a public marketing site or blog, a hosted site-search widget may be enough. For logged-in app data, no. Private records should not be exposed to a third-party crawler, and a widget cannot apply your user permissions.

### Is Elasticsearch overkill for a small app?

Often, yes. It is powerful but takes real effort to run and tune. PostgreSQL full-text search, or a lighter engine such as Meilisearch or Typesense, covers many small and mid-size apps with less operational work.

### Do I need a vector database for semantic search?

Not always. If you already use PostgreSQL, the pgvector extension can hold embeddings next to your data and is enough for many products. Move to a dedicated vector store when scale or filtering needs outgrow it.

### How do I keep search results fresh?

Update the index whenever the source data changes, usually through a queue and a background worker. Add a scheduled full re-index as a safety net, and monitor the gap between your database count and your index count.

If you are planning search for a product and want a team to build it with you, see [our web development service](/services/web-development) and tell Hicaso what your users need to find.
