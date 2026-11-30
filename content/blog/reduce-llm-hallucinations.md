---
headline: How to reduce LLM hallucination in a product you ship
seoTitle: Reduce LLM Hallucination: 7 Practical Fixes — Hicaso
description: Seven practical ways to cut made-up answers from a language model: grounding, citations, refusing when unsure, structured output and review.
category: ai
date: 2027-03-10
keyword: llm hallucination
---

You cannot remove LLM hallucination completely, but you can cut it a long way. The reliable methods are to give the model the facts it needs, require it to point to where an answer came from, let it say "I do not know," constrain what it is allowed to output, and put a person or a check in front of anything risky.

A hallucination is a confident answer that is not true. The model is not lying and it is not malfunctioning. It produces the most plausible text for the prompt, and plausible text and correct text are not always the same thing. Your job is to make the correct answer the easy one to produce.

## Why models make things up

Understanding the cause tells you which fix to reach for.

- **The fact is missing.** The model never saw your pricing, your refund policy or yesterday's change, so it fills the gap with something that sounds right.
- **The fact is in the prompt but buried.** Long, noisy context makes the model miss or misread the relevant passage.
- **The question invites invention.** Asking for "five sources on this topic" or "the clause that covers this" pushes the model to produce something even when nothing exists.
- **The task is the wrong shape.** Exact arithmetic, counts and lookups are not what a language model is built for.
- **Nothing rewards saying "I am not sure."** Unless you tell the model that declining is acceptable, it will usually try to answer.

If you want the background on how these models work, start with [what an LLM is](/blog/what-is-an-llm). The rest of this post assumes you are building something real and want fewer wrong answers in front of users.

## 1. Ground the answer in your own data

The single biggest improvement for most products is to stop asking the model to remember facts and start handing it the facts. At request time you search your own documents, pick the most relevant passages and put them in the prompt with an instruction such as "answer only from the text below."

This pattern is retrieval-augmented generation, covered in [what RAG is](/blog/what-is-rag-in-ai). It works because the model is now doing what it is good at, reading and rephrasing supplied text, instead of recalling from training.

Grounding is only as good as retrieval. If the search step returns the wrong passage, the model will answer confidently from the wrong passage. Measure retrieval separately from generation, as described in [evaluating a RAG system](/blog/evaluating-a-rag-system).

For anything that is not text, use a tool. If the user asks for an order status, the model should call your order API and report the result, not guess. Our guide to [function calling](/blog/llm-function-calling-explained) explains how that works.

## 2. Require citations you can check

Ask the model to quote or reference the passage that supports each claim, and return it in a fixed field. Then verify the reference in code.

A simple check that catches a lot:

1. Give each retrieved passage an ID in the prompt.
2. Ask the model to return the IDs it used for each statement.
3. Reject or flag any answer that cites an ID that was not in the prompt, or cites none.
4. Optionally check that a quoted phrase really appears in the cited passage with a plain string match.

Citations also help users. A person who can click through to the source can judge the answer for themselves, and that is often the difference between a helpful assistant and one nobody trusts.

## 3. Let the model refuse

Models answer because you implicitly asked them to. Tell them explicitly what to do when the material does not contain the answer.

A system prompt line like this does real work:

```
If the provided documents do not contain the answer, say you do not have
that information and offer to connect the user with a person. Do not guess.
```

Then test it. Build a set of questions whose answers are deliberately not in your documents and check that the model declines. Many teams test only the questions that should be answered and never find out that the assistant invents replies to the ones that should not.

A refusal is a feature. A support assistant that says "I cannot find that, here is how to reach the team" is better than one that invents a refund policy.

## 4. Constrain the output

Free text gives a model room to wander. Narrow the space.

- **Structured output.** Most providers let you require JSON that matches a schema. This stops malformed or invented fields and makes validation easy. See [structured output from LLMs](/blog/structured-output-from-llms).
- **Enumerated choices.** If the model is classifying, give it a fixed list of labels and reject anything outside the list.
- **Validated fields.** Check dates, IDs, amounts and email addresses in code. If a customer ID does not exist in your database, the answer is wrong no matter how fluent it sounds.
- **Short answers.** Long generations drift. Ask for the specific thing you need, not an essay.

The idea is the same each time: let the model produce language, and let your code decide what is allowed through.

## 5. Keep the prompt and context clean

Better inputs give fewer errors.

- **Put the instruction and the question near the material they refer to**, and remove passages that do not help. More context is not always better.
- **Be specific about the task.** "Summarize this contract's termination terms in three bullets" produces fewer inventions than "tell me about this contract."
- **Include the current date** when the answer depends on it.
- **Separate trusted instructions from untrusted text.** If the model reads emails or web pages, label that content as data. This also reduces [prompt injection](/blog/prompt-injection-explained) risk.
- **Lower the randomness setting** for factual tasks. It does not remove errors, but it makes behavior more repeatable and easier to test.

## 6. Add a second check

For answers where an error costs real money or trust, one pass is not enough.

- **A verification pass.** Send the draft answer and the source passages to a second call that only answers "is every claim supported by this text?" Checking is an easier task than writing, so it catches many errors.
- **Rule-based checks.** Numbers must match the database, forbidden phrases must not appear, prices must come from the catalog.
- **Human review.** For anything legal, medical, financial or irreversible, a person approves before it reaches the customer. Our note on [guardrails for LLM apps](/blog/guardrails-for-llm-apps) covers where to put these gates.

A second model call adds delay and cost, so apply it where the risk justifies it, not to every message.

## 7. Measure it, then keep measuring

You cannot tell whether a change helped by reading five outputs. Build a test set instead.

1. Collect real questions, including the awkward and out-of-scope ones.
2. Write down the correct answer or the correct behavior for each.
3. Run the whole set whenever you change the prompt, the model, the retrieval settings or the documents.
4. Track the failures by type: wrong fact, unsupported claim, should have refused, wrong format.

Add every real failure from production to the set. Over time it becomes the most valuable asset in the project, because it lets you change models and prompts without fear.

In production, log the question, the retrieved passages and the answer, and give users a way to flag a bad response. Without logs, a hallucination report is a story you cannot investigate.

## What does not work well

- **Telling the model "do not hallucinate."** Instructions help a little, but a model cannot reliably tell when it is guessing.
- **Only switching to a larger model.** Newer models are usually better, but they still invent facts they were not given. Grounding beats model size for your own data.
- **Fine-tuning to teach facts.** Fine-tuning shapes style and format. For facts that change, retrieval is easier to keep current and to audit. See [RAG vs fine-tuning](/blog/rag-vs-fine-tuning).
- **Trusting the model's own confidence.** A fluent tone says nothing about accuracy.

## Questions people ask

### Can you eliminate LLM hallucinations completely?

No. You can reduce them a lot with grounding, citations, constrained output and checks, but a language model generates likely text, and sometimes likely text is wrong. Design the product so a wrong answer is caught or is low-cost.

### Does RAG stop hallucinations?

It reduces them, because the model answers from supplied text instead of memory. It does not stop them, since retrieval can return the wrong passage and the model can still misread a correct one. Measure both steps.

### How do I know my chatbot is hallucinating?

Compare its answers with the source documents on a fixed test set, and log real conversations so users can flag errors. Citation checks in code also reveal answers that point to nothing.

### Should the assistant ever say it does not know?

Yes. Build and test that behavior on purpose. A clear refusal with a route to a person protects trust better than a confident wrong answer.

If you are planning an AI feature and want a team to design the grounding and checks with you, see [our generative AI service](/services/generative-ai) and talk to Hicaso about what you need to ship.
