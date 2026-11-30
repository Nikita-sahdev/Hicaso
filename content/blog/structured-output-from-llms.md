---
headline: Structured output from LLMs: getting reliable JSON from a language model
seoTitle: LLM JSON Output: Reliable Structured Output — Hicaso
description: How to get reliable JSON from an LLM using schemas, validation, retries and tool calls, and what to do when the output is malformed.
category: ai
date: 2027-09-22
keyword: llm json output
---

To get reliable JSON from an LLM, define the shape you want as a schema, use your provider's structured output or tool-calling feature to constrain the model to it, and validate every response in your own code before using it. Asking nicely in the prompt works most of the time, which is exactly the problem: "most of the time" will eventually break a production pipeline.

Treat model output as untrusted input, the same way you treat a form submitted by a stranger.

## Why free-text JSON fails

If you just write "Reply only with JSON" in a prompt, you will see these failures sooner or later:

- A sentence before or after the JSON, such as "Here is the result:".
- JSON wrapped in a markdown code fence.
- A trailing comma, a missing quote or an unclosed bracket.
- A missing field, or an extra one you did not ask for.
- The wrong type: the string `"12"` where you needed the number `12`.
- A value outside the allowed set, such as a category you never defined.
- A truncated response because the model hit its output limit mid-object.

Each of these either throws an exception in your parser or, worse, passes parsing and corrupts data downstream.

## Four levels of reliability

You can combine these, from weakest to strongest.

### 1. Prompt instructions and examples

Describe the fields, give one or two examples of correct output, and say what to do when a value is unknown, such as using `null`. This raises the success rate but gives no promise of valid output. Use it as a base layer.

### 2. JSON mode

Several providers offer a mode that makes the model emit syntactically valid JSON. This removes the broken-bracket and extra-sentence problems, but it generally does not enforce which fields or types appear. You still need schema validation.

### 3. Schema-constrained structured output

Many providers now let you pass a JSON Schema, and the model's output is constrained to match it, including required fields, types and allowed values. Check your provider's current documentation for the exact parameter name, supported schema features and any limits, because these differ by provider and change over time. This is the strongest option when it is available for your model.

### 4. Tool calls

You can describe the output as the arguments of a function and have the model "call" it. The model returns the function name and an arguments object that follows your parameter schema. This is the same mechanism used for real actions, explained in [function calling explained](/blog/llm-function-calling-explained). It also works as a structured output technique when no action is performed: you define a tool such as `record_ticket_summary`, read the arguments and never execute anything.

Tool calls are a good choice when your provider lacks a schema-constrained mode, or when the model should sometimes answer in text and sometimes produce structured data.

## Design the schema carefully

A good schema makes correct output easy and wrong output impossible.

```json
{
  "type": "object",
  "properties": {
    "category": { "type": "string", "enum": ["billing", "bug", "feature_request", "other"] },
    "urgency": { "type": "string", "enum": ["low", "normal", "high"] },
    "summary": { "type": "string" },
    "order_id": { "type": ["string", "null"] }
  },
  "required": ["category", "urgency", "summary", "order_id"],
  "additionalProperties": false
}
```

Points worth copying:

- **Use enums** for any field with a fixed set of values. The model cannot invent a fifth category.
- **Allow null** for facts that may not be in the input, and require the field. This gives the model a legitimate way to say "not found" instead of making something up.
- **Keep it flat and small.** Deeply nested schemas with many optional fields raise the error rate and the token cost.
- **Name fields clearly and describe them.** Field names and descriptions are part of the prompt. `due_date_iso` with a description of the format beats `date`.
- **Put reasoning before the answer when you need it.** If you want the model to think first, include a short `reasoning` field ahead of the decision field, or use a separate call. Models write left to right, and an answer committed first cannot benefit from later reasoning.
- **Forbid extras** with `additionalProperties: false` where the schema language supports it.

## Always validate on your side

Even with constrained output, validate. The model may satisfy the schema and still be wrong in meaning, and your own code may sit behind an older model or a different provider.

Use a schema validation library for your language, such as Zod for TypeScript or Pydantic for Python, and parse the model's output through it. Validation should check:

1. The text parses as JSON.
2. Required fields exist and types match.
3. Values are inside allowed sets and ranges.
4. Business rules hold, for example that a refund amount does not exceed the order total, which you check against your database, not the model.

Never pass model output straight into SQL, shell commands or file paths. Treat it like user input, because a user's text may have influenced it.

## Retries and fallbacks

When validation fails, you have options. Pick them in order.

1. **Retry with the error.** Send the original request again along with the validation error message, and ask the model to correct it. One retry fixes most cases. Cap retries at two or three so a bad input cannot loop and burn tokens.
2. **Repair deterministically.** For known, harmless problems, such as a markdown fence around valid JSON, strip it in code rather than spending another call.
3. **Fall back to a safe default.** Mark the item as "needs review" and route it to a person or a queue.
4. **Fail visibly.** Log the raw output, the prompt version and the error so you can add the case to your test set.

Check the stop reason or finish reason that your provider returns. If it says the output hit the length limit, the JSON is probably truncated, and a retry with a higher limit or a smaller task is the real fix.

## Where structured output is used

- Extracting fields from invoices, emails and forms into database rows (see [AI document processing](/blog/ai-document-processing)).
- Classifying and routing support tickets.
- Turning a natural-language request into search filters or an API call.
- Producing data that a UI renders, such as cards, tables or form fields.
- Passing results between steps in an agent workflow.

For many of these, the model only turns messy language into clean data, while your code does the actual work. That division keeps the system testable.

## Streaming and structure

If you stream tokens to a user, partial JSON is not valid until the end. Either stream plain text to the user and request structure in a separate call, or use a parser that handles incomplete JSON, and do not act on fields until the object is complete. For streaming basics, see [streaming LLM responses in web apps](/blog/streaming-llm-responses-in-web-apps).

## Test it like any other interface

Build a test set of real inputs and the output you expect, and run it whenever you change the schema, prompt or model. Track the validation failure rate and the retry rate in production; a rising number is the earliest sign that something changed. More in [how to test AI features](/blog/how-to-test-ai-features).

## Questions people ask

### Is JSON mode enough?

It makes the output parseable, but it does not enforce your fields or types. You still need schema validation, or a schema-constrained output feature if your provider offers one.

### Should I use tool calls or structured output?

If your provider supports schema-constrained output for your model, it is often the simplest choice for pure extraction. Tool calls fit when the model must choose between answering and acting, or when constrained output is unavailable.

### Why does the model sometimes return extra text around the JSON?

Without a constraint, it is writing a helpful reply and the JSON is part of it. Use a structured output mode, a tool call, or a strict parse step that rejects anything else.

### How many retries should I allow?

One or two is usually enough. If a third attempt is still failing, the input or schema is the problem, so send the item to review and log it.

If you are building extraction or automation on top of language models, our [AI automation service](/services/ai-automation) covers how Hicaso approaches it.
