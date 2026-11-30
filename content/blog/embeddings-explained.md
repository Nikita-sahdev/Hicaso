---
headline: Embeddings explained: what they are and how to use them in your app
seoTitle: Embeddings Explained for Engineers — Hicaso
description: Embeddings for engineers new to ML: what the numbers mean, how similarity search works, and how to choose and update an embedding model.
category: ai
date: 2027-02-24
keyword: embeddings
---

An embedding is a list of numbers that represents the meaning of a piece of content, such as a sentence, a document or an image. Content with similar meaning gets similar numbers, so a program can find related items by measuring the distance between their embeddings, even when they share no words.

If you build search, recommendations, duplicate detection or a RAG system, you will use embeddings. You do not need a machine learning background. You need to know what the numbers mean, how to compare them and what to watch when you change models.

## What an embedding is

An embedding model takes input and returns a vector, an ordered list of numbers, usually hundreds or a few thousand of them. The length, called the dimension, is fixed for a given model.

You can picture each vector as a point in a very high-dimensional space. The model has learned, from huge amounts of data, to place items with related meaning close together. "How do I reset my password?" and "I forgot my login" land near each other. "Quarterly revenue report" lands far from both.

A few things worth knowing:

- **The individual numbers are not human-readable.** No single number means "is about passwords." Meaning is spread across all of them.
- **Position is relative.** An embedding only makes sense compared with others from the same model.
- **Different models, different spaces.** Vectors from two different models cannot be compared with each other, even if the lengths match.

## Where embeddings are used

- **Semantic search.** Find documents by meaning, not exact keywords. A user types "cheap flights in spring" and finds a page titled "Low-cost travel in March to May."
- **RAG.** Retrieve relevant passages to give a language model. See [what is RAG in AI](/blog/what-is-rag-in-ai).
- **Recommendations.** Suggest products, articles or videos similar to ones a user liked.
- **Clustering and topic discovery.** Group thousands of support tickets by theme.
- **Duplicate and near-duplicate detection.** Find reworded copies of the same content.
- **Classification with little data.** Compare an item to a few labeled examples per class.
- **Anomaly detection.** Flag items far from every cluster.

Embeddings can represent text, images, audio and code, depending on the model. Some multimodal models place text and images in the same space, so a text query can find pictures.

## How similarity is measured

Once content is embedded, you compare two vectors with a distance or similarity measure.

- **Cosine similarity** compares direction and ignores length. It is the usual choice for text.
- **Dot product** multiplies matching positions and adds them. When vectors are normalized to unit length, it ranks results exactly as cosine does.
- **Euclidean distance** measures straight-line distance.

Your embedding model's documentation says which measure it was trained for. Using the recommended one is usually safest.

A simple, correct example of cosine similarity in JavaScript or TypeScript:

```ts
function cosine(a: number[], b: number[]): number {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}
```

A score near one means very similar, near zero means unrelated. Do not treat any particular score as a universal "match" line. Thresholds depend on the model and your data, so find yours by testing.

For more than a few thousand items, you do not loop in application code. You store vectors in a database with an index. See [vector databases explained](/blog/vector-databases-explained).

## How to get embeddings

Most teams call an embedding API from a model provider, and the response is the vector for each input. Another route is running an open-weight embedding model on your own server, often with a library such as Sentence Transformers, which keeps data in-house and removes per-call fees but adds infrastructure. The choice mirrors the one in [open source LLM vs API models](/blog/open-source-llm-vs-api-models).

Practical points for either route:

- **Batch your inputs.** Sending many texts per request is faster and often cheaper than one at a time.
- **Respect the input limit.** Each model has a maximum input length. Longer text is cut or rejected, so split it first. See [chunking strategies for RAG](/blog/chunking-strategies-for-rag).
- **Cache.** Embedding the same text twice is waste. Store the vector with a hash of the text.
- **Normalize if required.** Some measures expect unit-length vectors. Check your model's guidance.

## Choosing an embedding model

Do not choose by the largest vector or by a leaderboard alone. Consider:

1. **Language coverage.** If your content is in Hindi, German or several languages, pick a model that supports them and test each.
2. **Domain.** Legal, medical or code content may do better with a model suited to it.
3. **Input length.** Does the maximum input fit your chunks?
4. **Dimension.** Longer vectors cost more to store and search. Some models let you shorten the vector with a small quality loss. Read the model's documentation to see whether it supports that.
5. **Cost and speed.** Per-token pricing for hosted models, or hardware for your own. Check the current pricing page.
6. **Data handling.** Where does your text go, and what do the terms say?
7. **Retrieval quality on your data.** This is the deciding factor.

To test quality, take 30 to 100 real queries, mark the correct document for each and measure how often it appears in the top few results for each candidate model. The same approach is described in [evaluating a RAG system](/blog/evaluating-a-rag-system). Public embedding leaderboards help you shortlist, with the same caveats as in [LLM benchmarks explained](/blog/llm-benchmarks-explained).

## Updating and changing embedding models

Embeddings have a lifecycle that surprises many teams.

### When content changes

Re-embed the changed documents and replace their old vectors. Track a content hash and a version so you only re-embed what changed.

### When you change the model

Vectors from the old and new models live in different spaces, so you cannot mix them. You must re-embed everything with the new model, then switch queries to it. Plan for this:

1. Keep the original text for every item. Never store only the vector.
2. Record the model name and version beside every vector.
3. Build the new index alongside the old one.
4. Run your test queries against both and compare.
5. Switch over, then delete the old index.

A provider may retire an embedding model, which forces this migration on their timetable. Watch deprecation notices.

### When your data drifts

New products, new jargon and new languages can lower retrieval quality over time. Keep a set of test queries and rerun it regularly.

## Embeddings are not magic: limits to expect

- **They capture similarity, not truth.** Two contradictory statements about the same topic can be near each other.
- **Exact terms can be missed.** Product codes, error numbers and names may match poorly. Combining vector search with keyword search, known as hybrid search, helps.
- **Negation and numbers are weak spots.** "Refunds are allowed" and "refunds are not allowed" can embed close together.
- **Short or vague queries retrieve vaguely.** A query of one word gives little to match.
- **Bias.** Embeddings reflect their training data, and that can affect search results and recommendations. Test with real users.
- **Privacy.** A vector can sometimes be used to recover information about the original text, so protect stored embeddings as you would the source content.

## A minimal workflow

1. Choose an embedding model and record its name and dimension.
2. Embed each chunk of your content, in batches.
3. Store the vector, text, ID and metadata.
4. At query time, embed the query with the same model.
5. Search for nearest vectors, with filters.
6. Evaluate on real queries, and iterate.

Teams building this with [Python](/technologies/python) or [Node.js](/technologies/nodejs) end up writing small ingestion jobs and a thin retrieval function around steps 2 to 5.

## Questions people ask

### What is the difference between an embedding and a vector?

A vector is any ordered list of numbers. An embedding is a vector produced by a model to represent the meaning of some content. In everyday use the words are often interchangeable.

### Do embeddings understand meaning?

They capture patterns of meaning learned from data well enough to find related content, but they do not reason about it. Treat them as a similarity tool, and always test them on your own examples.

### Can I use embeddings without a language model?

Yes. Semantic search, recommendations and clustering all work with embeddings alone. A language model is needed only when you want to generate text from what you find.

### How many dimensions should an embedding have?

It is set by the model you choose. More dimensions can hold more detail but cost more to store and search, so test whether a smaller option is enough for your task.

If you need help adding semantic search or retrieval to your product, see [our generative AI service](/services/generative-ai) and contact Hicaso.
