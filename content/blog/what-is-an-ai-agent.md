---
headline: What is an agent in AI? A plain definition with real examples
seoTitle: What Is an Agent in AI? Plain Definition — Hicaso
description: An AI agent is a model that plans, calls tools and acts in a loop toward a goal. Learn how it works and how it differs from a chatbot.
category: ai
date: 2027-03-19
keyword: what is an agent in ai
---

An agent in AI is a system that pursues a goal by deciding what to do next, taking actions through tools, looking at the results and repeating until the job is done. In current products the "brain" is usually a large language model, and the tools are things like search, a database query, an email draft or an API call.

A chatbot answers. An agent acts. That one difference changes how you design, test and secure the system, so it is worth understanding before you scope a project.

## The definition, in one loop

Most agents run a version of the same loop:

1. **Receive a goal.** "Find out why this customer's invoice failed and fix it if you can."
2. **Decide the next step.** The model reads the goal and what has happened so far, and picks an action.
3. **Call a tool.** The system runs it, for example a query against the billing database.
4. **Observe the result.** The output goes back into the model's context.
5. **Repeat or stop.** The model either takes another step or decides the goal is met and reports back.

Two things make this different from a single model call. The model chooses the path rather than following a fixed script, and the system really does things in the world rather than only producing text.

## What an agent is made of

You can describe nearly every agent with the same parts. They are covered in more detail in our post on [AI agent architecture](/blog/ai-agent-architecture), but at a glance:

- **A model** that reads context and decides what to do. See [what an LLM is](/blog/what-is-an-llm) if the term is new.
- **Tools.** Functions the model is allowed to call, each with a name, a description and typed inputs. The model does not run them itself; your code does, then returns the result.
- **Instructions.** A system prompt that sets the role, the rules and the limits.
- **Memory or state.** What the agent has done so far in this task, and sometimes notes from earlier tasks.
- **A stopping rule.** A step limit, a time limit or a success condition, so the loop cannot run forever.
- **Logs.** A record of every step, which you will need the first time something goes wrong.

The mechanism that lets a model call a tool is usually called function calling or tool use. Our explainer on [LLM function calling](/blog/llm-function-calling-explained) walks through it.

## Agent vs chatbot vs workflow

These three get mixed up, and the mix-up causes bad scoping.

| | Chatbot | Workflow | Agent |
|---|---|---|---|
| Who decides the steps | The conversation | You, in code, in advance | The model, as it goes |
| Can take actions | Usually not | Yes, fixed ones | Yes, chosen ones |
| Predictability | High | Highest | Lowest of the three |
| Typical cost per task | One call | A few calls | Many calls, varying |
| Good for | Questions and answers | Repeatable processes | Open-ended tasks with unknown steps |

A chatbot that looks up an order status is still a chatbot if the steps are fixed. A pipeline that always extracts fields from an email, checks them and files a ticket is a workflow, even though a model is inside it. It becomes an agent when the model decides which steps to take, in which order, and how many.

Many successful products are workflows with a model inside, not agents. We compare the two in [AI agent workflows vs agents](/blog/ai-agent-workflows-vs-agents).

## A concrete example

Imagine a support agent that handles "where is my refund?"

1. It reads the customer's message and the account ID.
2. It calls a tool that fetches the refund record.
3. The record says the refund was issued but the payment provider reports a pending settlement. The agent calls a second tool for the provider's status.
4. It drafts a reply explaining the delay and the expected timeline from the provider's own data.
5. Because refunds are sensitive, it does not send the reply. It places the draft in front of a support person for approval.

Notice what the agent did and did not do. It chose which tools to call and in what order. It also stopped at a point where a person takes over. That handover is a design decision, not a weakness.

## What agents are good at

Agents earn their extra complexity when the steps are not known in advance.

- **Research and gathering.** Search several sources, compare them and summarize.
- **Triage with lookups.** Read a message, fetch related records, decide what to do.
- **Multi-step data tasks.** Clean, check and reconcile records across systems.
- **Coding assistance.** Read files, run tests, propose changes, fix the failures.
- **Operations tasks.** Investigate an alert by checking logs and recent deployments.

See [AI agent examples for business](/blog/ai-agent-examples-for-business) for department-by-department cases.

## Where agents struggle

- **Compounding errors.** A wrong early step can send every later step in the wrong direction.
- **Cost and delay.** Each loop is another model call, and the number of loops varies.
- **Unpredictability.** The same goal can take different routes on different runs, which makes testing harder.
- **Security.** An agent with tools can do harm if it is tricked or given too much access. Untrusted text such as an email or web page can contain instructions aimed at the model. See [AI agent security risks](/blog/ai-agent-security-risks).
- **Vague goals.** "Improve our sales" is not a task an agent can finish. "Draft a follow-up for each lead that has not replied in a week" is.

## How to decide whether you need one

Ask these questions in order:

1. **Can you write the steps down?** If yes, build a workflow. It will be cheaper, faster and easier to test.
2. **Do the steps depend on what the agent finds along the way?** If yes, an agent may fit.
3. **What is the worst thing it could do with its tools?** Give it the smallest set of permissions that gets the job done, and require approval for anything irreversible.
4. **How will you measure success?** Write down twenty real tasks and what a correct outcome looks like before you build.
5. **Who handles the cases it cannot solve?** Plan the handover to a person from day one.

Start small. One agent, a few tools, a clear goal and a step limit is a better first project than a general assistant that can do everything.

## Questions people ask

### Is ChatGPT an AI agent?

A plain chat reply is not agent behavior. When a chat product searches the web, runs code or uses connected apps on your behalf, it is acting as an agent within the limits the product allows.

### What is the difference between an AI agent and an LLM?

The LLM is the model that reads and writes text. The agent is the whole system around it: the tools, instructions, memory, loop and safety limits that let it take actions toward a goal.

### Do AI agents work without a human?

Some can run unattended on low-risk tasks, but most business deployments keep a person in the loop for decisions that cost money, affect customers or cannot be undone. Autonomy should match the cost of a mistake.

### What does "agentic" mean?

It describes systems that plan and act with some independence, rather than only responding. We cover the terms in [AI agents vs agentic AI](/blog/ai-agents-vs-agentic-ai).

If you are weighing whether your use case needs an agent or a simpler workflow, Hicaso can help you scope it through our [agentic AI service](/services/agentic-ai).
