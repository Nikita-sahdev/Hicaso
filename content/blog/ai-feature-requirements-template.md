---
headline: AI project requirements: a template for specifying an AI feature
seoTitle: AI Project Requirements: A Template to Copy — Hicaso
description: How to write requirements for an AI feature, with a template covering the job, examples, quality bar, failure handling and data.
category: ai
date: 2028-03-13
keyword: ai project requirements
---

Requirements for an AI feature differ from requirements for ordinary software, because the output is not exact. A good document states the job the feature does, shows real examples of good and bad output, sets a measurable quality bar, says what happens when the model fails, and names the data it needs. This post gives you a template you can copy and fill in.

Skipping this step is the usual reason AI projects drift. Without it, the team argues about whether the demo is good enough, because nobody wrote down what good means.

## Why AI requirements are different

In a normal feature, a requirement is a rule: "when the user clicks Save, the record is stored." A test passes or fails. With a language model, the same input may produce slightly different output, and many outputs are acceptable.

So the requirements must do three extra things:

- Describe quality with **examples and scores**, not just sentences.
- Define **acceptable failure**: how often it can be wrong, and what the user sees then.
- Pin down the **data and context** the model gets, because the model can only use what you give it.

## The template

Copy this structure into a document and fill every section. A section you cannot fill is a question to answer before you build.

### 1. The job

One paragraph in plain words: who uses this, what they are trying to do, and what the feature does for them.

- Who is the user, and where in the product do they meet this feature?
- What do they do today without it?
- What does the feature produce: an answer, a draft, a label, a summary, an action?
- What is explicitly out of scope?

Example: "Support agents reading a long ticket thread get a three-sentence summary and a suggested category, which they can accept or edit. It does not send anything to the customer."

### 2. Why AI, and what the fallback is

Say why a model is needed rather than a rule or a search box. If a simple approach would do, use it. Also say what happens if the feature is switched off, because you will want that switch.

### 3. Inputs and context

List everything the model will receive:

- The user's input and its format and length limits.
- Documents or records retrieved for it, and where they come from.
- Account or user details, and which fields are allowed.
- Instructions and tone, including a first draft of the prompt.

Name the **source of truth** for every fact the output may contain. If a fact is not in the inputs, the model should not state it.

### 4. Outputs

Specify the shape of the result:

- Format: free text, a fixed set of labels, or JSON that matches a schema.
- Length, language and reading level.
- Required elements, such as citing the source passage or showing a confidence indicator.
- Things it must never include, such as legal advice, prices not from your system, or personal data about other people.

If another system consumes the output, define the schema and validate it in code.

### 5. Examples

This is the most valuable section. Collect real inputs and write the answer you would want for each.

- Gather 30 to 50 real examples to begin with, from actual tickets, documents or queries.
- Include **easy cases**, **typical cases** and **hard cases**: ambiguous, messy, rude, off-topic, in another language.
- Include examples where the right answer is "I do not know" or "hand off to a person."
- Mark each example with the expected output, or a short description of what an acceptable output contains.

This set becomes your test set. Keep it in version control, and rerun it whenever the prompt, the model or the retrieval changes.

### 6. Quality bar

Turn "good" into something you can score. Pick two or three measures and a target for each.

| Measure | How to score it | Example target form |
|---|---|---|
| Correctness | Reviewer marks each answer right or wrong against the source | At least a stated share correct on the test set |
| Groundedness | Does every claim appear in the supplied text? | No unsupported claims in a sample review |
| Format validity | Does the output parse and match the schema? | Every output valid, retried if not |
| Tone | Reviewer checks against a short style guide | Reviewed on a sample |
| Latency | Time to first token and to full answer | A stated maximum at a stated percentile |

Choose the targets with the people who live with the feature, and write them down before the first demo. A target agreed after seeing results is just a description of what you got.

### 7. Failure handling

Every AI feature fails sometimes, so specify what the user experiences.

- **Low confidence or missing information.** Does it ask a follow-up, say it does not know, or hand off?
- **Model or network error.** Retry, then fall back to a non-AI path or a clear message.
- **Invalid output.** Validate, retry once, then fall back.
- **Unsafe or off-topic input.** Refuse politely, and log it.
- **Human review.** Which outputs a person must approve before they take effect, especially anything irreversible such as sending, paying or deleting.
- **User feedback.** A way to mark an answer wrong, stored with the input for later review.

### 8. Data, privacy and security

- What personal or sensitive data does the feature touch?
- What may be sent to an external model provider, and what must be redacted? See [data privacy with LLM APIs](/blog/data-privacy-with-llm-apis).
- Who can see logs of prompts and responses, and for how long are they kept?
- How does retrieval respect each user's permissions?
- What are the risks of prompt injection if the model reads untrusted text, and what limits its tools? Our post on [prompt injection](/blog/prompt-injection-explained) covers this.

### 9. Data readiness

Models answer from the data you give them, so check it early.

- Do the documents exist, and are they current, complete and in a readable format?
- Who owns them, and how are updates handled?
- Are there duplicates or contradictions? A model will repeat whichever it finds.
- Do you have the right to use them for this purpose?

### 10. Cost and performance limits

State the expected volume, the budget per request or per month, and the latency users will tolerate. Estimating tokens per request times requests is the starting point, and [how to estimate LLM API costs](/blog/estimate-llm-api-costs) walks through it.

### 11. Rollout and monitoring

- Who sees it first: internal staff, a pilot group, everyone?
- What do you watch after launch: quality samples, user feedback, cost, errors?
- What triggers a rollback?
- Who reviews a weekly sample of real outputs?

### 12. Open questions and assumptions

List what you do not know yet. This keeps the document honest and shows where a short prototype would help.

## How to use the template

Fill sections 1 to 6 first, in a single workshop with the product owner, the person who will use the feature, and an engineer. Then build a small prototype and run your examples through it. The results will show gaps in the examples, the context or the quality bar, and you update the document.

A prototype built on real data answers the feasibility question more cheaply than another meeting. Treat the document as living, and keep the version history so you can explain later why a decision changed.

## Common mistakes

- Writing "should be accurate" with no way to score it.
- Using invented examples that are cleaner than real input.
- Leaving out the failure path, so the first bad answer becomes an incident.
- Forgetting that the model cannot see data nobody supplied.
- Putting every idea in version one. Pick one job and do it well.

## Questions people ask

### How many examples do I need to start?

A few dozen real examples is enough to compare prompt versions and spot obvious failures. Grow the set as you find new failure types, and add each bug report as a new example.

### Who should write AI requirements?

The product owner should own them, with input from the people who will use the feature and an engineer who knows what the model can do. Writing them alone, without real examples from users, is the common cause of a feature that demos well and disappoints later.

### Should the requirements name a specific model?

Name constraints, such as data location, latency and budget, and let the team choose the model against your test set. Models change often, so a requirement tied to one name ages quickly.

### What is a reasonable quality target?

It depends on the cost of a wrong answer and on whether a person reviews the result. A drafting tool with human editing can tolerate more errors than a feature that acts on its own, so set the target with the people who bear the risk.

If you would like help scoping an AI feature, Hicaso offers [AI consulting](/services/ai-consulting) and can turn a document like this into a working prototype.
