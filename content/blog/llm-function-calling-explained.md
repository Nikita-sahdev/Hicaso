---
headline: LLM function calling explained: how tool use works and how to design tools
seoTitle: Function Calling Explained: LLM Tool Use — Hicaso
description: How LLM function calling works, how to write tool definitions the model uses well, and how to handle errors, loops and risky actions.
category: ai
date: 2027-10-01
keyword: function calling
---

Function calling, also called tool use, lets a language model ask your application to run a function and then use the result in its reply. The model never runs anything itself. It returns a structured request such as "call `get_order_status` with order ID 4821", your code runs the real function, and you send the result back so the model can answer.

This is how chatbots check an order, book an appointment or search a database instead of guessing.

## How the loop works

Every provider names things a little differently, but the flow is the same.

1. **You describe the tools.** Along with the user's message, you send a list of tools, each with a name, a plain-language description and a schema for its parameters.
2. **The model decides.** It either answers in text, or returns one or more tool calls with arguments that follow your schemas.
3. **Your code executes.** You check the call, run the function and capture the result or error.
4. **You send the result back.** The tool result is added to the conversation as a new message.
5. **The model continues.** It may call another tool, or write the final answer using the results.

Steps 2 to 5 repeat until the model replies in text. That repetition is the basis of agent behavior, discussed in [what an AI agent is](/blog/what-is-an-ai-agent).

Two consequences are worth stating plainly:

- The model only sees what you put in the conversation. It does not see your code, your database or your secrets.
- The model's tool call is a request, not a command. Your code decides whether to honor it.

## A concrete example

A support assistant has two tools:

- `get_order_status(order_id)` returns the status and expected delivery.
- `create_return_request(order_id, reason)` starts a return.

A user writes: "Where is my order 4821? Also I want to send back the red jacket."

The model might return a call to `get_order_status` with `order_id` set to 4821. Your code queries your order system and returns the result. The model then sees the order includes a red jacket, and asks the user to confirm before it calls `create_return_request`. Notice that the answer comes from your system, with the model handling language and sequence.

## Writing tool definitions the model can use

The model chooses tools by reading your definitions, so they are effectively part of the prompt.

### Name and describe tools for the decision

Give each tool a clear verb-first name and a description that says what it does, when to use it and when not to. "Looks up the current status of one order by its ID. Use when the user asks where an order is. Do not use to change an order." is far better than "order tool."

### Keep parameters few and typed

- Use the narrowest type that fits: an enum for fixed choices, a string with a described format for dates, a number for amounts.
- Mark required fields as required, and describe each parameter, including an example value.
- Avoid parameters the model cannot know. If the user's ID comes from the session, inject it in your code instead of asking the model to supply it.

### Prefer a small set of well-separated tools

A model handles a handful of distinct tools well. With dozens of overlapping tools, it picks the wrong one more often. If you have many, group them by task, or route to a subset of tools based on the user's request. Merge tools that differ only by a parameter.

### Return results the model can use

Return compact, relevant data, not an entire database row. Use clear field names, and include units and statuses in words. A result of `"status": "shipped", "carrier": "..."` is easier to use than a block of internal codes. Large results cost tokens and can crowd out the context (see [how token pricing works](/blog/how-llm-token-pricing-works)).

## Validate every call

A tool call is output from a model, so treat it as untrusted input.

- **Validate arguments** against the schema again on your side. Types, ranges and allowed values should be checked in code, like any API request. See [structured output from LLMs](/blog/structured-output-from-llms) for the same idea applied to JSON.
- **Check permissions** using the real user's identity from your session, not anything the model says. If a user asks for someone else's order, your function must refuse.
- **Never build queries or shell commands by string concatenation** with model-supplied values. Use parameterized queries and allow-lists.

## Handle errors in a way the model can recover from

Tools fail: timeouts, missing records, invalid arguments. Do not crash the conversation, and do not return a raw stack trace.

Return an error result that explains what went wrong in plain words and, where it helps, what to try: "No order found with ID 4821. Ask the user to check the number." The model can then ask the user for the right information or try another approach.

Practical rules:

1. Set a timeout on every tool.
2. Catch exceptions and convert them to short, safe messages.
3. Do not include secrets, internal paths or personal data of other users in error text.
4. Log the full error on your side for debugging.

## Stop runaway loops

Because the model can keep calling tools, you need limits.

- **Maximum steps.** Cap the number of tool-call rounds per user message. Choose a number based on your most complex legitimate task, and stop with a polite message if it is reached.
- **Repeat detection.** If the model calls the same tool with the same arguments twice in a row, break the loop.
- **Budgets.** Track tokens and time per conversation, and stop when a budget is spent.
- **Idempotency.** Make actions safe to repeat, such as a return request that checks whether one already exists.

## Risky actions need a human in the loop

Reading data is low risk. Changing it is not. Split your tools into read tools and write tools, and add extra steps for the second group.

- Ask the user to confirm in plain words before an action that costs money, deletes data or sends a message to someone else.
- For irreversible or high-value actions, route to a person for approval.
- Give the model the least access it needs. A bot that answers order questions does not need a refund tool.
- Be careful with tools that read untrusted content, like web pages or emails, because that content can contain instructions aimed at the model. Our post on [prompt injection](/blog/prompt-injection-explained) explains how to limit the damage, and [AI agent security risks](/blog/ai-agent-security-risks) covers agent-specific cases.

## Parallel calls and tool choice settings

Some models can return several tool calls in one turn, for example to look up three orders at once. Run independent calls concurrently and return all results together. Many providers also let you control tool choice: let the model decide, require it to call some tool, or force a specific one. Forcing a tool is a simple way to get structured output. Look in your provider's official documentation for the current options, since names and behavior differ.

## Testing tool use

Test the decision as well as the function. Build a set of user messages with the expected tool and arguments, including cases where no tool should be called and cases with missing information where the model should ask a question. Check also that unauthorized requests are refused. Rerun the set whenever you change a description, add a tool or switch models. More in [how to test AI features](/blog/how-to-test-ai-features).

## Questions people ask

### Does the model run the function?

No. The model returns a request naming the function and its arguments. Your application runs the code and sends the result back.

### What is the difference between function calling and an agent?

Function calling is the mechanism for a single tool request. An agent is a system that uses it repeatedly, with goals, memory and decisions about what to do next.

### How many tools can I give a model?

There is no fixed limit that fits every case, but accuracy tends to fall as tools multiply and overlap. Keep the set small and distinct, or show only the tools relevant to the current task.

### Is function calling the same as RAG?

They are related but different. RAG retrieves text to put in the prompt, while function calling lets the model request actions or data on demand. Many systems use retrieval as one of the tools.

If you want a team to connect a model to your systems safely, see [our AI automation service](/services/ai-automation) and get in touch with Hicaso.
