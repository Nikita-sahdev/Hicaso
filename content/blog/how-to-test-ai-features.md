---
headline: LLM evaluation: how to test AI features whose output changes every run
seoTitle: LLM Evaluation: How to Test AI Features — Hicaso
description: Learn how to test AI features with eval sets, automated graders and human review, and how to track scores so a prompt or model change never ships blind.
category: ai
date: 2027-11-22
keyword: llm evaluation
---

You test an AI feature by building a fixed set of realistic inputs with known good outcomes, running the feature against that set, scoring each result with a mix of code checks, model-based graders and human review, and comparing the scores before every release. This is called LLM evaluation, or "evals", and it plays the role that unit and integration tests play for ordinary code.

The reason you cannot just reuse your normal test suite is that a language model's output varies. The same input can produce different wording on different runs, and "correct" is often a matter of degree. Evals replace exact-match assertions with scores you can track over time.

## Why ordinary tests are not enough

A conventional test says: given this input, expect exactly this output. That works for a function that adds tax to an invoice. It fails for a feature that summarizes a support thread, because ten valid summaries exist and none matches a string you wrote in advance.

AI features also change underneath you in ways normal code does not:

- The provider updates or retires a model version.
- You edit a prompt to fix one case and quietly break three others.
- You change the documents a retrieval step can see.
- You switch to a cheaper model to cut cost.

Each of these is a code change in disguise. Without evals, you find out about regressions from users. With evals, you find out in a pull request.

## Start with an eval set

An eval set is a list of test cases. Each case has an input, any context the feature needs, and a description of what a good result looks like. It does not need to be large to be useful. A small set drawn from real traffic beats a big set of invented examples.

Where to get cases:

1. **Real inputs.** Pull anonymized examples from logs, support tickets, emails or whatever the feature will actually read. Remove personal data before storing them.
2. **Known failures.** Every bug report becomes a new case. This is how the set grows into something that protects you.
3. **Edge cases.** Empty input, very long input, another language, rude input, an attempt to make the model ignore its instructions.
4. **Cases that should be refused.** If the feature must say "I do not know" or decline a request, include inputs where that is the right answer.

For each case, write down the expected behavior, not necessarily the exact text. "Mentions the refund window and links the policy" is a better expectation than a full sentence.

Keep the set in version control next to the code, in a plain format such as JSON or CSV, so changes to it are reviewed like any other change. Split off a small portion that you never tune against. If you adjust prompts until every case passes, the set stops telling you anything, so a held-out portion shows whether you have overfitted.

## Three kinds of graders

A grader turns a model output into a score. Use the cheapest kind that works for each check, and combine them.

### Code-based checks

These are deterministic and should come first. They cover anything you can verify with a program:

- The output is valid JSON and matches the schema you asked for.
- A required field is present and a date parses.
- The answer contains (or does not contain) a specific phrase, such as a banned claim.
- A cited document identifier actually exists in the documents you supplied.
- The length is within limits.

If the feature produces structured data, most of your evals can be code checks. See our post on [structured output from LLMs](/blog/structured-output-from-llms) for how to make that output reliable in the first place.

### Model-based graders

For qualities code cannot judge, such as "is this summary faithful to the source" or "is the tone polite", you can ask a second model to grade the first. This is often called LLM-as-judge.

It works when you give the judge a narrow question, a clear rubric and the source material. A prompt like "Does the summary contain any claim not supported by the text below? Answer yes or no and quote the unsupported claim" works far better than "Rate this summary from one to ten."

Treat the judge as a tool you also have to validate:

- Have a person grade a sample of the same outputs and compare. If the judge and the person disagree often, fix the rubric.
- Prefer yes/no or small scales over a wide numeric scale.
- Use a strong model as the judge and pin its version so scores stay comparable.
- Be aware that judges can favor longer answers or answers that resemble their own style.

### Human review

People are the final reference. Use them to build the first version of the set, to calibrate your model-based graders, and to review a sample of production outputs on an ongoing basis. A simple internal page where a reviewer sees the input and output side by side and clicks pass or fail is enough to start. Record the reason for each failure, because those reasons become your next test cases.

## Test the parts, not just the whole

If your feature has several steps, evaluate each one separately as well as end to end.

For a feature built on retrieval-augmented generation (RAG), that means checking:

- **Retrieval.** For a given question, did the right document passage appear among the results?
- **Generation.** Given the right passage, did the model answer faithfully?
- **End to end.** Did the user get a correct, useful answer?

When the end-to-end score drops, the step-level scores tell you where to look. We cover this in more depth in [evaluating a RAG system](/blog/evaluating-a-rag-system).

The same idea applies to agents that call tools. Check whether the model chose the right tool, passed correct arguments and stopped at the right point, not only whether the final message reads well.

## Run evals on every change

An eval that runs only when someone remembers is not much use. Wire it into your normal workflow:

1. A script loads the eval set, runs the feature on every case and writes the scores to a file.
2. The script runs in continuous integration on any pull request that touches prompts, model settings, retrieval code or the documents the feature reads.
3. The pull request shows scores against the main branch, and a drop beyond a threshold you chose blocks the merge.

Because outputs vary, run each case more than once when the budget allows, or set the model's temperature low for the eval run. Judge changes by whether the average moves clearly, not by a single case flipping.

Cost matters here. Every eval run calls the model, so keep a small fast set for each pull request and a larger set for nightly or pre-release runs. Our guide to [estimating LLM API costs](/blog/estimate-llm-api-costs) shows how to budget for this.

## Track scores across releases

Store each run's results with the model name, prompt version, code version and date. A simple table is enough. Over time you can answer questions that otherwise turn into arguments:

- Did the new model actually improve answer quality for our data, or only on the vendor's benchmarks?
- Which prompt change caused the drop in refusals?
- Is quality drifting downward in production?

Production monitoring is the other half. Log inputs and outputs (respecting privacy rules), let users flag bad answers with a thumbs-down, and review a sample each week. Feed the failures back into the eval set. This loop is what separates a demo from a feature you can maintain.

## Common mistakes

- **Evals written after launch.** Build the first set before you tune prompts, or you will tune to your own opinions.
- **Only happy-path cases.** The failures that hurt are the odd inputs.
- **A single overall score.** Break scores down by category so a gain in one area does not hide a loss in another.
- **Trusting a judge model blindly.** Calibrate it against people.
- **Ignoring safety cases.** Include prompt-injection attempts and requests the feature should refuse. Our post on [prompt injection](/blog/prompt-injection-explained) explains the risk.

## Questions people ask

### How many test cases do I need?

Enough to cover the kinds of input you expect, with several examples of each. A few dozen well-chosen cases will catch many regressions, and the set should grow every time you find a new failure. There is no magic number, so judge the set by whether it would have caught your last three bugs.

### Can I use an LLM to grade another LLM?

Yes, and it is common. Give the judge a narrow question and a rubric, pin its version, and compare its grades with a person's on a sample before you trust it.

### What is the difference between evals and unit tests?

Unit tests check exact, repeatable behavior of code. Evals score fuzzy output on a set of cases and track the score over time, so you judge change by trend rather than by a single pass or fail.

### Do I need evals for a simple chatbot?

If real users will rely on the answers, yes. Even a small set of questions with expected behaviors protects you when you change the prompt or the model.

If you want a team to set up evaluation as part of an AI feature build, see [our AI consulting service](/services/ai-consulting), where Hicaso can help you scope the work.
