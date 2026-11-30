---
headline: Legacy app rewrite cost: what decides it and cheaper alternatives to a full rewrite
seoTitle: Legacy App Rewrite Cost and Alternatives — Hicaso
description: Learn what decides the cost of rebuilding old software, how to estimate it, and when refactoring, wrapping or replacing parts beats a full rewrite.
category: cost-guides
date: 2027-06-28
keyword: legacy app rewrite cost
---

Legacy app rewrite cost depends mainly on how much the old system does, how well you understand it, how much data must move across and how long the old and new systems must run side by side. A full rewrite is rarely the cheapest path, and it often costs more than teams first estimate because the old software contains years of hidden rules.

Before you commit, compare a rewrite with the alternatives: fixing the worst parts, wrapping the old system, or replacing it one piece at a time.

## Why rewrites cost more than they look

A legacy system is not just code. It is a record of every decision, workaround and edge case the business has met. The code encodes rules that nobody wrote down, such as how a certain customer type is billed or what happens when two orders arrive at once.

When you rewrite, you must rediscover all of it. The visible features are easy to list. The invisible ones appear late, usually as bugs in the new system that the old one never had.

Three things make this worse:

- **No tests or documentation.** Without them, the code is the only specification.
- **Original developers are gone.** Knowledge has to be reconstructed by reading code and asking users.
- **The business keeps moving.** The old system gets fixes and new features during the rewrite, so the target keeps shifting.

## What decides the cost

Think of the cost as hours for each part, multiplied by the team's rate, plus a larger-than-usual contingency. These factors change the hours.

### Size and breadth of functionality

How many screens, reports, user roles, integrations and scheduled jobs does the system have? Count them. A system with a few core workflows is a different project from one with hundreds of reports.

### Quality of what you know about it

If there are specifications, test suites and people who understand the system, the rewrite is cheaper. If not, add a discovery phase to document behavior before building. This phase is not optional, and skipping it moves the cost into the end of the project as defects.

### Data migration

Moving data is often a project of its own. Questions to ask:

- How much data is there, and in what format and database?
- Is it clean, or does it have duplicates, missing fields and inconsistent formats?
- Does the new system use a different data model, so each record must be transformed?
- Can the system go offline during cutover, or must it run continuously?

Plan test migrations on a copy of real data, repeatedly, before the final one.

### Integrations

Each connection to payments, accounting, partners, hardware or internal systems has to be rebuilt or kept working. Some of these use old protocols or file formats that are poorly documented.

### Technology choice

Moving to a mainstream, well-supported stack is cheaper to maintain and to hire for. Choosing something unusual raises future cost. Frameworks such as [Laravel](/technologies/laravel), [Next.js](/technologies/nextjs) and [Node.js](/technologies/nodejs) have large talent pools, which matters for the next ten years of maintenance, not only the rewrite.

### Parallel running

You will probably run old and new together for some period, keeping data in sync or routing some users to each. That adds infrastructure cost and engineering effort, and it extends the timeline.

### Testing and acceptance

Proving the new system matches the old one takes time: comparing outputs on real data, user acceptance testing, performance testing under real load, and a rollback plan. Budget for it explicitly.

### Training and change management

Users have to learn the new system, and processes may change. This is a real cost in time and in lost productivity during the switch.

## Alternatives to a full rewrite

Many teams choose a rewrite because the old system is painful, when the pain comes from a specific part. Consider these first.

### 1. Refactor and stabilize

Add automated tests around the critical paths, upgrade the runtime and dependencies, and clean the worst modules. This keeps the working logic and reduces risk. It is the right choice when the system still does its job and the problem is maintainability.

### 2. Replatform

Move the application to modern infrastructure, such as containers or a managed cloud database, without changing its behavior. This addresses hosting cost, deployment pain and scaling problems. See our [cloud and DevOps service](/services/cloud-devops).

### 3. Wrap with an API

Put a modern API in front of the old system so new applications and integrations talk to the API rather than the legacy internals. The old code keeps running behind it, and you build new interfaces on top.

### 4. Replace one piece at a time

Often called the strangler approach. You build new functionality around the old system, route traffic to the new parts as they become ready, and retire old parts gradually. Each step is small, shippable and reversible. It reduces the single large risk of a big-bang switch.

### 5. Buy instead of build

If the system does something that a commercial product now does well, such as invoicing, CRM or ecommerce, adopting that product may cost less than rebuilding. The trade-off is fit and customization. For stores, see our pages on [Shopify](/technologies/shopify) and [WooCommerce](/technologies/woocommerce).

### 6. Do nothing, with a plan

If the system is stable and rarely changes, the cheapest option can be to keep it running with security patches, documented procedures and monitoring. It is a legitimate choice if the risks are understood.

Our [app modernization service](/services/app-modernization) covers these approaches.

## When a full rewrite does make sense

A rewrite becomes reasonable when:

- The technology is unsupported, with no security updates and no realistic upgrade path.
- The architecture blocks something the business needs, such as multi-tenant use, mobile access or real-time features.
- The code is so tangled that every change breaks something else, and refactoring has been tried.
- The system is small enough that rebuilding is a bounded task.
- You are changing the product significantly anyway, so the old behavior is not the target.

Even then, rewrite in stages and keep the old system running until the new one has worked reliably.

## How to estimate your rewrite

1. **Inventory.** List every feature, report, job, integration, user role and data store.
2. **Discovery.** Hours to document behavior and agree what to keep, change or drop. Dropping features is the cheapest way to reduce cost.
3. **Build.** Hours per area, multiplied by the team's rate.
4. **Data migration.** Hours to design, script, test and rehearse.
5. **Testing.** Hours for comparison testing, acceptance and performance checks.
6. **Parallel run and cutover.** Infrastructure and engineering during the overlap.
7. **Training and support.** Time for documentation, sessions and first-weeks help.
8. **Contingency.** Larger than for new software, because unknown behavior surfaces late.

Where your confidence is low, run a small paid discovery first and re-estimate from what it finds. A related decision on contract models is covered in [fixed price versus time and materials](/blog/fixed-price-vs-time-and-materials); rewrites with unclear scope are usually a poor fit for fixed price.

## Questions people ask

### How do I know if I should rewrite or refactor?

Ask what the real problem is. If the system works but is hard to change, refactoring and tests may be enough. If the platform is unsupported or blocks a business need, replacing it may be justified.

### Why do rewrites often run over budget?

Hidden business rules, data quality problems and a moving target. The old system holds undocumented behavior, and finding it during the build is expensive.

### Can I rewrite without stopping the business?

Yes, with an incremental approach: build new components alongside the old system, migrate users gradually and keep a rollback path. It takes longer in calendar time and keeps risk lower.

### What should I ask a vendor before they quote a rewrite?

Ask how they will discover existing behavior, how they will test equivalence, how data will be migrated and verified, and what the rollback plan is. A quote that skips discovery is a warning sign.

If you are weighing a rewrite against other options, [get in touch with Hicaso](/contact) and share what the current system does and what is hurting.
