---
headline: Chunking strategies for RAG: how to split documents so retrieval works
seoTitle: RAG Chunking Strategies Compared — Hicaso
description: Fixed-size, heading-based, sentence and overlapping chunks compared, with advice on how chunk choice changes RAG answers and how to test it.
category: ai
date: 2027-02-05
keyword: rag chunking
---

Chunking is how you split documents into passages before embedding them for a RAG system, and it decides what the retriever can find. The simple rule is to split along the document's own structure, by headings and paragraphs, keep each chunk about one idea, add a small overlap, and then test your choice against real questions rather than trusting a default.

Teams often tune the language model and the prompt for weeks while leaving chunking at its default. In many systems chunking is the larger lever, because a chunk that cuts an answer in half cannot be retrieved as an answer, no matter how good the model is.

## Why chunking matters

In a RAG system, each question is matched against chunks, and only the top few reach the model. Two things go wrong when chunks are poorly sized.

- **Chunks too large.** One chunk contains several topics. Its embedding is a blurry average, so it matches many questions weakly and none strongly. It also uses up the prompt with text the model does not need.
- **Chunks too small.** A chunk is a fragment, such as "Yes, within 30 days," with no hint of what it refers to. Retrieval may find it, but the model cannot tell what it means, and a question may need information that sits in the next chunk.

Good chunking balances these: each chunk is self-contained enough to be understood alone and focused enough to match the right questions. If you are new to the pipeline, start with [what is RAG in AI](/blog/what-is-rag-in-ai).

## Units to know

Chunk size is usually counted in tokens, the pieces a model reads, which are roughly word fragments. Your embedding model has a maximum input length, so chunks must fit within it. Check the documentation of the model you use. Sizes in the low hundreds of tokens are a common starting range, but the right size depends on your content, so treat any number as a first guess to test.

## Strategy 1: fixed-size chunks

Split every document into pieces of the same length, for example a set number of tokens or characters.

**Good:** trivial to implement, predictable cost, works for text without structure.

**Bad:** it cuts mid-sentence and mid-thought, separates a question from its answer and splits tables and lists. It ignores what the document means.

Use it as a baseline to beat, or for uniform text such as transcripts without headings.

## Strategy 2: fixed-size with overlap

Same as above, but each chunk repeats the end of the previous one. If chunks are a few hundred tokens, an overlap of a small fraction of that is typical.

**Good:** a thought cut at a boundary still appears whole in at least one chunk.

**Bad:** it duplicates text, which raises storage and can return near-identical chunks that crowd out variety. Overlap hides the symptom of bad boundaries instead of respecting them.

## Strategy 3: split by structure

Use the document's own markers: headings, sections, paragraphs, list items, table rows, page breaks. A common version is recursive splitting: try to split on the largest separator first, such as headings, then paragraphs, then sentences, until each piece fits the size limit. Several open-source frameworks offer a recursive text splitter that works this way.

**Good:** chunks match how the author organized the ideas. Help articles, policies, manuals and API docs, which have clear headings, work well.

**Bad:** it needs parsing that preserves structure, and PDFs and scanned files often lose headings during extraction. Sections vary wildly in size, so you still need a maximum and sometimes a minimum.

For most business documents, this is a good starting point.

## Strategy 4: sentence or paragraph chunks

Split into sentences or paragraphs and group a few together up to the size limit.

**Good:** never cuts a sentence, and it is simple.

**Bad:** a single sentence is often too small to stand alone, and grouping by count ignores topic shifts. It works as a building block more than a complete strategy.

## Strategy 5: semantic chunking

Embed sentences, then start a new chunk when the meaning shifts, which you detect by a drop in similarity between neighbors.

**Good:** chunk boundaries follow topic changes, even in text without headings.

**Bad:** it costs extra embedding calls during ingestion, it adds settings to tune and gains over structure-based splitting are not certain. Test it on your data before adopting it.

## Strategy 6: parent and child chunks

Retrieve on small, precise chunks, then pass the model the larger parent passage around the match, for example the whole section.

**Good:** small chunks give sharp matching, and large context gives the model the surroundings it needs.

**Bad:** more moving parts, and larger prompts raise token cost. Worth trying when answers are often right next to the retrieved sentence.

## Strategy 7: add context to each chunk

Prepend metadata to each chunk before embedding or before sending to the model: the document title, section path and date. A chunk that reads "Refunds are available within the stated window" is far more useful as "Pricing policy > Annual plans > Refunds: ..."

Some teams go further and ask a language model to write a one-line summary of where each chunk sits in its document, and prepend that. It adds ingestion cost, so measure whether it improves retrieval for you.

## Special content that needs its own handling

- **Tables.** Splitting rows apart destroys meaning. Keep a table together, or convert each row into a sentence with its column names.
- **Code.** Split by function or class, not by character count, and keep the file path.
- **FAQs.** One question and its answer per chunk is almost always right.
- **Slides and PDFs with layout.** Extract per page or per section, and check the reading order.
- **Chat and email threads.** Group by message or by topic, and include who said what and when.
- **Multiple languages.** Keep each language separate, with a language tag, and use an embedding model that supports them.

## A practical way to choose

1. Look at your documents. If they have headings, start with structure-based splitting and a maximum size. If not, start with fixed-size chunks and some overlap.
2. Add titles and section paths to each chunk as context.
3. Build a test set of real questions, each with the passage that answers it.
4. For each chunking option, measure how often the right passage appears in the top few retrieved chunks. This is a retrieval check and does not need the language model.
5. Then read answers for the questions that failed, to see whether the chunk was too big, too small or cut in the wrong place.
6. Change one setting at a time: size, overlap, structure rules, added context. Keep a record.
7. Pick the option that gives the strongest retrieval on your set, and recheck whenever your content changes shape.

The testing method is covered in [evaluating a RAG system](/blog/evaluating-a-rag-system), and the full pipeline in [build a RAG chatbot over company documents](/blog/build-a-rag-chatbot-over-company-documents).

## Signs your chunking is the problem

- The right document is retrieved but the answer is in a different part of it.
- Answers are vague, because the chunk is mostly unrelated text.
- The model says "the context does not specify" when a human can see the answer one paragraph later.
- Several retrieved chunks are near-duplicates of each other.
- Short, exact questions fail while broad ones succeed.

Each of these points at a boundary or size problem that no change of language model will fix.

## Keeping chunks current

Content changes, so your chunks must too. Store a document ID and a version or hash with every chunk. When a document changes, delete its old chunks and insert new ones, instead of appending. If you change your chunking rules, you will need to rebuild the index, so keep the ingestion pipeline repeatable and scripted. Our [Python](/technologies/python) work typically puts this pipeline in a small, testable job.

## Questions people ask

### What chunk size should I use for RAG?

There is no universal size. Start in the range of a few hundred tokens, keep chunks aligned with headings and paragraphs, and test a few sizes on your own questions.

### How much overlap should I use?

A small overlap, roughly a tenth to a fifth of the chunk size, is a common starting point when you split by fixed size. If you split by structure, you often need little or none.

### Does chunking change with the embedding model?

Yes. Each embedding model has a maximum input length and works better at certain lengths. Check the model's documentation and test your sizes with the model you actually use.

### Should I re-chunk when I change the language model?

Not usually, since chunks are used by the retriever. But if the new model has a larger context window, you may be able to retrieve more or larger chunks, and your tests will show whether that helps.

If you would like a team to tune retrieval on your own documents, see [our generative AI service](/services/generative-ai) and talk to Hicaso.
