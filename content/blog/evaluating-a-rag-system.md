---
headline: Evaluating a RAG system: test retrieval and answers separately
seoTitle: RAG Evaluation: How to Test Your System — Hicaso
description: How to test RAG retrieval and answers separately, build a question set, choose metrics and catch regressions before your users do.
category: ai
date: 2027-03-05
keyword: rag evaluation
---

To evaluate a RAG system, build a set of real questions with known answers and test two things separately: whether retrieval brings back the right passages, and whether the generated answer is correct and supported by them. Run the set every time you change anything, so regressions show up in a test and not in a customer complaint.

Without this, every change is a guess. A new chunk size, embedding model or prompt may help some questions and quietly break others, and you will not know which. Evaluation is how a RAG system moves from a demo to something you can maintain. If you are new to the architecture, start with [what is RAG in AI](/blog/what-is-rag-in-ai).

## Why test retrieval and generation separately

A RAG answer can be wrong for two very different reasons.

1. **Retrieval failed.** The passage that contains the answer was never given to the model. No prompt or model change can fix that.
2. **Generation failed.** The right passage was in the prompt, but the model ignored it, misread it or added claims of its own.

If you only grade the final answer, you cannot tell which happened, and you will tune the wrong part. Scoring each stage tells you where to work. Most teams find that retrieval is the larger source of errors.

## Step 1: build the question set

The question set is the foundation. Spend time on it.

1. **Collect real questions.** Use support tickets, chat logs, search queries and questions from the people who will use the system. Invented questions tend to be too clean and too easy.
2. **Write the reference answer** for each, and note which document and passage contains it. This is called the ground truth.
3. **Cover the range.** Include simple lookups, questions that need several passages, questions with synonyms or different wording than the documents, and vague or short questions.
4. **Include questions with no answer.** The right response is "I do not know" or a handoff. These test whether the system invents answers.
5. **Include risky questions.** Requests for restricted content, attempts to override instructions, and questions about topics out of scope.
6. **Start at a few dozen and grow.** Add every real failure from production.

Keep a small part of the set unused while you tune, as a final check. If you only ever tune against the same questions, scores rise without the system getting better in general.

## Step 2: evaluate retrieval

Retrieval can be checked without calling the language model at all, which makes it fast and cheap.

For each question, run retrieval and compare the returned chunks with the known correct chunk or document. Common measures:

- **Hit rate (recall at k).** For a question, did the correct passage appear in the top k results, where k is how many chunks you send to the model? This is the most useful single check. If the hit rate at your k is low, generation cannot succeed.
- **Mean reciprocal rank (MRR).** Rewards putting the correct passage near the top. If the right chunk is first, the score is highest, and it falls as the chunk moves down.
- **Precision at k.** Of the k chunks returned, how many are relevant? Low precision means the prompt is full of noise.
- **nDCG.** A ranking measure that handles several passages with different levels of relevance. Useful when answers need more than one chunk.

You do not need all of them. Hit rate at k plus a look at the ranks of correct passages tells you most of what you need.

### What to check when retrieval is weak

- **Chunk boundaries.** Is the answer split across chunks? See [chunking strategies for RAG](/blog/chunking-strategies-for-rag).
- **Vocabulary mismatch.** The question uses words the document does not. Try hybrid search, query rewriting or a different embedding model. See [embeddings explained](/blog/embeddings-explained).
- **Exact terms.** Product codes and error messages need keyword matching.
- **Missing content.** Is the answer in the corpus at all?
- **Filters.** A metadata filter may be excluding the right document.
- **Too few results.** Raise k and see whether hit rate improves, then consider a re-ranker.

## Step 3: evaluate the generated answer

Once retrieval is good, grade the answer. Four checks cover most needs.

- **Correctness.** Does the answer match the reference answer in substance?
- **Faithfulness, also called groundedness.** Is every claim supported by the retrieved passages? An answer can be correct by luck and still be unfaithful, which is risky.
- **Relevance.** Does it answer the question that was asked, and not a nearby one?
- **Completeness and tone.** Does it include the needed details, in the length and style you want?

Also check behavior:

- Does it say "I do not know" when the passages lack the answer?
- Does it cite sources correctly?
- Does it ignore instructions that appear inside the documents? See [prompt injection explained](/blog/prompt-injection-explained).

## How to grade answers

There are three practical methods, and most teams combine them.

**Programmatic checks.** Cheap and exact. Does the answer contain the required value or phrase? Does every citation point to a retrieved chunk? Is the response valid JSON? Is it under the length limit?

**Human review.** The most reliable for nuance. Give reviewers a short rubric and the context, and have two people grade a sample so you can see whether they agree. It is slow, so use it for a sample and for disputed cases.

**Model as judge.** Ask a strong language model to compare the answer with the reference and the retrieved passages, and score it against your rubric. This scales well, but judge models have biases, such as preferring longer answers or answers like their own. Check the judge by comparing its scores with human scores on a sample, and write the rubric as specific yes or no questions rather than a vague quality score. Some open-source frameworks, such as Ragas, provide ready-made RAG metrics, which are worth reading about, with the same caution about verifying their scores on your data.

## Step 4: a simple evaluation loop

1. Store the question set as a file in your repository, with the question, reference answer and source passage.
2. Write a script that, for each question, runs retrieval, records the chunks and ranks, runs generation, and saves the answer.
3. Compute retrieval metrics first, then answer metrics.
4. Save each run with the date, the model names, the prompt version, the chunking settings and the scores.
5. Print the questions that got worse since the last run, with the old and new answers side by side.
6. Run it before merging any change to retrieval, prompts or models, and on a schedule in your CI system.

Because model output varies, run uncertain questions more than once and look at the spread. A result that flips between runs is a signal that the prompt or settings are fragile.

## Step 5: use what you learn

Read the failures in groups.

| Pattern | Likely cause | Where to fix |
|---|---|---|
| Right passage never retrieved | Chunking, embeddings, filters, missing content | Retrieval and content |
| Right passage retrieved but ranked low | Weak ranking | Hybrid search, re-ranker |
| Right passage present, answer wrong | Prompt or model | Prompt, model, fewer chunks |
| Answer includes unsupported claims | Weak grounding | Stricter instructions, citations |
| Answers when it should decline | No fallback rule | Prompt and similarity threshold |
| Declines when the answer exists | Overly strict rule or low recall | Prompt and retrieval |

Change one thing at a time, rerun and keep a short log of what helped. That log becomes valuable when a new engineer joins or a model is retired.

## Step 6: monitor in production

Offline tests do not cover everything real users ask.

- Log each question, the retrieved chunks, the answer and the user's feedback, respecting your privacy rules.
- Review a random sample each week, plus every thumbs-down.
- Track questions with no good retrieval match, as they reveal gaps in your documents.
- Add real failures to the question set.
- Watch for drift after content updates, model version changes and new products.

## Common mistakes

- Grading only the final answer and never retrieval.
- Writing questions from the documents, so they match the wording too closely.
- Tuning and testing on the same questions.
- Relying on a model judge without checking it against people.
- Not testing "no answer" and adversarial questions.
- Evaluating once at launch and never again.

Build the habit early. A short evaluation script is far cheaper than discovering a regression through support tickets. For the general method of building your own test sets, see [LLM benchmarks explained](/blog/llm-benchmarks-explained), and for the construction of the whole system, [build a RAG chatbot over company documents](/blog/build-a-rag-chatbot-over-company-documents). Our [QA and testing service](/services/qa-testing) covers this kind of test planning for AI features too.

## Questions people ask

### How many test questions do I need for RAG evaluation?

Start with a few dozen real, varied questions and grow the set as you find failures. Variety and realism matter more than the raw count.

### What is the most important RAG metric?

Retrieval hit rate at the number of chunks you send to the model is the most useful first check. If the right passage is not retrieved, nothing downstream can recover.

### Can I use an LLM to grade my RAG answers?

Yes, and it scales well, but verify it. Compare its grades with human grades on a sample, and use a specific rubric of yes or no questions to reduce bias.

### How often should I rerun the evaluation?

Run it on every change to prompts, chunking, embeddings, retrieval settings or the language model, and on a regular schedule, because content and models change underneath you.

If you want help setting up evaluation for a retrieval system, see [our AI consulting service](/services/ai-consulting) and speak to Hicaso.
