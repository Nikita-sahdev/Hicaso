---
headline: AI agent architecture: the parts of an agent system and how they fit
seoTitle: AI Agent Architecture: Core Components — Hicaso
description: The building blocks of an AI agent system: model, tools, memory, planner, guardrails and logs, and how they connect in a working design.
category: ai
date: 2027-04-23
keyword: ai agent architecture
---

An AI agent architecture has six core parts: a model that decides, tools that act, memory that holds state, a planner or loop that sequences steps, guardrails that limit what can happen, and logs that record everything. Around those sits ordinary software: authentication, queues, a database and monitoring.

Most agent problems in production come from the parts around the model rather than the model itself. This post walks through each component, how data flows between them, and the choices that matter when you build.

## The big picture

At runtime, an agent request flows like this:

1. A trigger arrives: a user message, an email, a scheduled job or an alert.
2. Your application loads context: the user's identity, permissions, relevant history and instructions.
3. The model is called with that context and the list of tools it may use.
4. The model returns either a final answer or a request to call a tool.
5. Your code checks the request against guardrails, runs the tool and gets a result.
6. The result is added to the context and the loop returns to step 3.
7. When the model gives a final answer, or a limit is hit, the application returns the result and stores the log.

The key point is that the model never touches your systems directly. Your code sits between the model and the world. That gap is where you put checks.

## The model

The model reads the context and decides the next step. It is the one component you rent rather than build in most projects, from a hosted provider or from an open-weight model you run yourself. See [open-source LLMs vs API models](/blog/open-source-llm-vs-api-models).

Choices that matter:

- **Capability for the task.** Tool selection and multi-step reasoning need a capable model. Simple classification steps may work on a smaller, cheaper one.
- **Tool-calling support.** Check that the model and provider support function calling and structured output in the form you need. Our explainer on [function calling](/blog/llm-function-calling-explained) covers the mechanics.
- **Context window.** The loop adds every tool result to the context, so long tasks can fill the window.
- **Cost and delay.** Each loop iteration is a model call. Estimate both before you commit, using [how LLM token pricing works](/blog/how-llm-token-pricing-works).

Many systems use more than one model: a stronger one to plan and a lighter one for routine extraction.

## Tools

Tools are the functions the agent can call. Each has a name, a description the model reads, and typed inputs. Good tool design is the most underrated part of agent work.

- **Make tools narrow.** "get_order_status(order_id)" is better than "run_sql(query)". A narrow tool is easier for the model to use correctly and safer to expose.
- **Write clear descriptions.** The model chooses tools by reading them. Say what the tool does, when to use it and what it returns.
- **Validate inputs in code.** Never trust the arguments the model produces. Check types, ranges and that the user is allowed to access that record.
- **Return compact, useful results.** A giant JSON dump wastes context and confuses the model. Return the fields it needs.
- **Separate reading from writing.** Read-only tools are low risk. Tools that change data should be few, narrow and often gated by approval.
- **Make errors informative.** A clear error message lets the model correct itself on the next step.

Typical tools include search over documents, database lookups, calls to internal APIs, calculators, code execution in a sandbox and "draft an email" actions.

## Memory and state

An agent needs to know what has happened. There are three levels, and you often need only the first two.

- **Working memory.** The running context for this task: the instructions, the goal, the steps and results so far. It lives in the prompt and is rebuilt on each loop.
- **Session state.** Facts that persist across messages in a conversation, stored in your database so the agent can resume. Keep it structured, such as a customer ID and a list of actions taken.
- **Long-term memory.** Information from earlier tasks or documents, usually stored in a database and retrieved when relevant. For documents, this is the retrieval pattern in [what RAG is](/blog/what-is-rag-in-ai), often backed by a vector index such as pgvector.

Two cautions. Long context is not free: more tokens cost more and can dilute attention, so summarize or trim. And stored memory can carry wrong or malicious content forward, so treat it as data to validate, not as trusted instructions.

## The planner or control loop

This component decides how steps are sequenced. There is a spectrum:

- **Fixed workflow.** You write the order in code. The model fills in individual steps. Predictable and cheap.
- **Model-driven loop.** The model picks the next tool each time until it finishes. Flexible, less predictable. This is what is usually called an agent.
- **Plan then execute.** The model writes a plan first, your code runs the steps and the model revises when something fails. Easier to inspect than a free loop because the plan is visible.

Whatever you choose, add hard limits: a maximum number of steps, a time limit and a spending cap per task. Without them, one confused run can loop and run up costs. Our post on [workflows vs agents](/blog/ai-agent-workflows-vs-agents) explains how to choose.

## Guardrails

Guardrails are the checks around the model. Put them at three points:

1. **Before the model.** Authenticate the user, load only data they may see, strip or label untrusted text, filter inputs that are out of scope.
2. **Between the model and tools.** Check each tool call against an allow list and the user's permissions. Require approval for risky actions. Rate-limit calls.
3. **After the model.** Validate output format, check claims against sources, block disallowed content and redact sensitive data.

The principle is to give the agent the least power that gets the job done. See [guardrails for LLM apps](/blog/guardrails-for-llm-apps) and [AI agent security risks](/blog/ai-agent-security-risks).

## Human in the loop

Approval gates are part of the architecture, not an afterthought. Decide for each action:

- **Act alone,** for safe, reversible steps.
- **Propose for approval,** for anything that spends money, contacts customers or changes records.
- **Advise only,** for areas where you do not want the system to act at all.

Build the review interface early. A reviewer who sees the goal, the steps taken and the proposed action in one screen makes approval fast and meaningful.

## Logging and evaluation

Log every run: the input, the context sent, each model response, each tool call with arguments and result, the final output and the cost. You will use these logs to debug, to audit, to estimate cost and to build your test set.

Then evaluate. Collect real tasks with known good outcomes, run the agent against them whenever you change a prompt, tool or model, and track the failure types. Agents behave differently from run to run, so measure across many examples, not one.

## The software around the agent

The model is a small part of the code. You will also need:

- **Authentication and per-user permissions** so the agent acts as a specific user, not as an all-powerful service account.
- **A queue or background worker** for tasks that run longer than a web request.
- **Retries and timeouts** for model and tool calls, which fail occasionally.
- **A database** for state, logs and review queues.
- **Monitoring and alerts** on error rates, cost and latency.
- **Streaming to the user** for chat interfaces. See [streaming LLM responses in web apps](/blog/streaming-llm-responses-in-web-apps).

## A simple reference design

For a first agent, a sensible layout looks like this:

- One model, with a clear system prompt.
- Three to five narrow tools, mostly read-only.
- Session state stored in your database.
- A loop limited to a small number of steps.
- An approval gate on any write action.
- Full logging and a test set of real tasks.

Resist adding more agents, more memory or more tools until the evidence from your logs says they are needed.

## Questions people ask

### What are the main components of an AI agent?

A model, tools, memory or state, a control loop or planner, guardrails and logging. Production systems add authentication, queues, monitoring and a review interface for approvals.

### What is the difference between an agent and a workflow in architecture terms?

In a workflow your code fixes the order of steps. In an agent the model chooses the next step in a loop. Both can use the same tools and guardrails.

### Do I need a vector database for an agent?

Only if the agent must search a large body of text. Many agents work with structured tools and a small amount of session state. Add retrieval when documents are the main source of facts.

### Should I use an agent framework?

You can build a simple agent with a model API and a loop of a few dozen lines. Frameworks help when you need features like tracing or multi-agent coordination. We compare approaches in [AI agent frameworks compared](/blog/ai-agent-frameworks-compared).

If you want a team to design and build the system around your model, see our [agentic AI service](/services/agentic-ai) or talk to Hicaso about [AI consulting](/services/ai-consulting) first.
