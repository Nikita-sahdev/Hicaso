---
headline: Types of AI agents: the classic five and what teams build today
seoTitle: Types of AI Agents Explained for Builders — Hicaso
description: The five classic types of AI agent from textbooks, mapped to how teams build agents with language models today, plus how to pick one for your product.
category: ai
date: 2027-04-14
keyword: types of ai agent
---

AI textbooks usually list five types of agent: simple reflex, model-based reflex, goal-based, utility-based and learning agents. They describe how much an agent remembers, plans and improves. Teams building with language models today mix these ideas rather than choosing one, but the list is still a handy way to decide how smart your agent needs to be.

This post explains each type in plain language, shows what it looks like in a modern product, and ends with a practical way to choose. If you want the definition first, read [what an AI agent is](/blog/what-is-an-ai-agent).

## Why the classic types still matter

The five-type list comes from academic AI, well before language models. It answers one question: what does the agent use to decide what to do? A rule? A memory of the world? A goal? A score? Past experience?

That question is still the right one when you design a product. A language model can play any of these roles, depending on how you set up the system around it. Knowing the roles helps you avoid building something more complicated than the problem needs.

## 1. Simple reflex agents

**The idea.** The agent looks at the current input and applies a fixed rule. If this, then that. It has no memory and no plan.

**Textbook example.** A thermostat that switches the heating on when the temperature drops below a set point.

**What it looks like today.** A rules engine or a classifier. An email filter that routes any message containing "invoice" to finance. A model that labels a ticket as billing, shipping or technical and passes it to the matching queue.

**When it fits.** The decision depends only on the current input, the rules are stable and the cost of a mistake is low. This is the cheapest and most predictable type, and it is the right answer more often than people expect.

## 2. Model-based reflex agents

**The idea.** The agent keeps an internal picture of the world, a state, that it updates as it receives inputs. It decides using both the current input and that state.

**Textbook example.** A robot vacuum that remembers which rooms it has already cleaned.

**What it looks like today.** A support assistant that carries the conversation history and a record of what it already tried. A workflow that tracks an order's status across several messages and uses it to decide the next reply. The "model of the world" is the stored state, such as a session record or a database row, passed back into the prompt each time.

**When it fits.** The right action depends on what happened earlier. Most useful chat assistants are at least this type.

## 3. Goal-based agents

**The idea.** The agent is given a goal and chooses actions that move it closer. It can consider sequences of actions, not just the next reflex.

**Textbook example.** A route planner that works out a path to a destination.

**What it looks like today.** This is what most people mean by an LLM agent. The model receives a goal such as "find the cause of this failed payment," chooses a tool, reads the result and decides the next step, looping until it reaches the goal or a limit. The pattern is explained in our post on [AI agent architecture](/blog/ai-agent-architecture).

**When it fits.** The steps vary from case to case and you cannot list them in advance. The costs are higher: more model calls, less predictable routes and more testing work.

## 4. Utility-based agents

**The idea.** The agent does not only ask "does this reach the goal?" It also asks "which way is better?" It scores options by a utility function that captures trade-offs such as cost, time, risk and quality.

**Textbook example.** A system that chooses a delivery route balancing time against fuel cost.

**What it looks like today.** An agent that must weigh competing considerations and has an explicit way to compare them. A scheduling assistant that balances urgency, travel time and priority. A support agent that decides whether to answer, ask a clarifying question or hand over, using a score for how confident it is and how costly a wrong answer would be.

Language models are not natively good at consistent numerical trade-offs. In practice, teams compute the scores in ordinary code and let the model supply inputs and explanations, which keeps the decision rule inspectable.

**When it fits.** There are several acceptable ways to finish the task and you care which one is chosen.

## 5. Learning agents

**The idea.** The agent improves its own behavior from experience. Textbooks describe parts for acting, judging how well it did, and proposing changes.

**Textbook example.** A game-playing system that gets better with each match.

**What it looks like today.** This is the type to be most careful about. A language-model agent does not change its model weights while it runs. Learning usually happens around the model, in controlled ways:

- Saving notes or examples of past successes and feeding relevant ones back into the prompt.
- Collecting human corrections and using them to update prompts, tools or examples.
- Retraining or fine-tuning a model periodically, offline, on reviewed data.

Letting an agent rewrite its own instructions in production with no review is risky, because errors can compound unseen. Keep a person approving changes, and keep a test set so you can tell whether a change helped.

**When it fits.** You have a stream of feedback you can trust and a process to review what is learned.

## The classic types at a glance

| Type | Decides using | Modern equivalent | Predictability |
|---|---|---|---|
| Simple reflex | Current input and a rule | Classifier, rules engine | Highest |
| Model-based reflex | Input plus stored state | Assistant with session memory | High |
| Goal-based | A goal and a plan | LLM agent with tools in a loop | Medium to low |
| Utility-based | A score across options | Agent with a coded decision rule | Medium |
| Learning | Feedback over time | Reviewed updates to prompts or models | Depends on review |

## Other ways teams group agents

The textbook list is about internal design. In project conversations you will also hear groupings by how agents are arranged and what they do:

- **Single agent vs multi-agent.** One agent with several tools, or several specialized agents that pass work to each other. Start with one unless you have a specific reason to split. We compare options in [AI agent frameworks compared](/blog/ai-agent-frameworks-compared).
- **Task-specific vs general.** A narrow agent for refunds, or a broad assistant that can do many things. Narrow is far easier to test and secure.
- **Conversational vs background.** Some agents chat with a user; others run on a trigger such as a new email or an alert with no chat interface.
- **Supervised vs autonomous.** Whether a person approves actions. This is a design choice about risk, covered in [AI agents vs agentic AI](/blog/ai-agents-vs-agentic-ai).

## How to choose the type for your product

Work from the simplest type upward and stop when the problem is solved.

1. **Can fixed rules or a classifier do it?** Build a simple reflex system.
2. **Does it depend on earlier steps?** Add state and you have a model-based agent.
3. **Do the steps vary and depend on what is found?** You need a goal-based agent. Limit its tools and its number of steps.
4. **Are there trade-offs to weigh?** Put the scoring in code so it is transparent.
5. **Do you want it to improve over time?** Add a review loop for feedback. Do not let it modify itself unattended.

Many strong products are a combination: a classifier at the front, a workflow in the middle and a goal-based agent only for the hard cases. That layering also keeps cost down, because the expensive agent loop runs only when it is needed. See [AI agent workflows vs agents](/blog/ai-agent-workflows-vs-agents) for how to make that call.

## Questions people ask

### How many types of AI agents are there?

The classic textbook list has five: simple reflex, model-based reflex, goal-based, utility-based and learning agents. Other lists exist, such as hierarchical or multi-agent systems, but the five are the common starting point.

### Which type is ChatGPT-style agent software?

Most language-model agents with tools are goal-based, with some model-based behavior from conversation memory. They are not learning agents in the textbook sense, since the model does not update itself while running.

### Is a chatbot an AI agent?

A basic chatbot that answers questions is closer to a reflex or model-based system. It becomes agent-like when it takes actions toward a goal, using tools to do so.

### What is the simplest type worth building?

A simple reflex or model-based system, often just a classifier with a few rules. If it solves the problem, it is cheaper to run and easier to trust.

If you are unsure which level of agent your product needs, Hicaso can help you decide through our [agentic AI service](/services/agentic-ai).
