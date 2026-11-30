---
headline: How to estimate a software project, why estimates slip, and how to get ones you can plan with
seoTitle: Software Estimation: How It Works and Why It Slips — Hicaso
description: How software estimates are made, why they run late, and how to ask for estimates that give you ranges, assumptions and a clear way to plan.
category: cost-guides
date: 2027-09-20
keyword: software estimation
---

A software estimate is a prediction of the effort needed to build something, made before the work is finished. Good ones break the product into small parts, estimate each part, state their assumptions, and give a range instead of a single number.

Estimates slip because the work is new each time, requirements change, and the hardest problems appear late. You cannot remove that uncertainty, but you can make it visible and plan around it.

## What an estimate actually is

Three terms get mixed up:

- **Estimate.** A prediction of effort, with uncertainty.
- **Target.** A number someone wants, such as a launch date tied to an event.
- **Commitment.** A promise to deliver by a date or for a price.

Trouble starts when a target is presented as an estimate. If a team is told "we need this in three months" and then "estimates" three months, the number reflects the wish, not the work. Ask which of the three you are looking at.

## How teams usually estimate

### Breakdown and bottom-up

The most dependable approach for a defined project. The team lists every screen, API endpoint, integration and background job, estimates each in hours or days, and adds them. Small items are easier to judge than large ones, which is why breaking things down improves accuracy.

Then add the work that does not appear as a feature: testing, bug fixing, deployment, code review, project management, and handover.

### Comparison with past work

"The last booking app took this long, and this one is similar but with two extra integrations." It is fast and useful, and only as good as the team's records and honesty about differences.

### Story points and velocity

Agile teams often size tasks in relative units called story points and measure how many a team completes per sprint, which is its velocity. Over a few sprints this gives a forecast of how much of the backlog fits in a given time. Points are not hours, and comparing them between teams does not work.

### Three-point estimates

For each uncertain item, give an optimistic, a likely and a pessimistic figure. The spread tells you where the risk is. A task estimated as one to eight days is a flag to investigate, not a number to average.

### Spikes

When a part is genuinely unknown, such as a third-party API nobody has used, run a short time-boxed experiment first. Spending a day or two to learn is cheaper than guessing and paying for the guess.

## Why estimates slip

Understanding the causes helps you prevent them.

1. **Hidden work.** Authentication, error states, empty states, permissions, notifications, settings, data migration and accessibility are real work that early lists forget.
2. **Unclear requirements.** "Users can share reports" can mean a link, an email, a PDF export or a scheduled delivery. Each is a different amount of effort.
3. **Integration surprises.** Third-party services have rate limits, undocumented behavior, approval processes and sandbox differences.
4. **Optimism.** People estimate the case where nothing goes wrong. The average outcome is worse than the best case.
5. **Scope growth.** Each added feature is small, and together they are not. Without a record of changes, nobody notices the total.
6. **Dependencies on you.** Waiting for content, designs, access to systems or approvals stalls the team. These delays are rarely in the estimate.
7. **Rework.** Feedback after a demo changes things. That is healthy, and it takes time.
8. **Technical debt and legacy code.** Working inside an old system is slower and riskier than building fresh, and the age of the code is hard to judge from outside. Our note on the [cost of rewriting a legacy app](/blog/cost-of-rewriting-a-legacy-app) goes into this.

## What a trustworthy estimate contains

When you receive one, look for these elements:

- **A range**, with a stated level of confidence, rather than a single number.
- **Assumptions written down**, such as "payments through an existing provider" or "one user role."
- **Exclusions**, so you know what is not covered: content, hosting costs, store accounts, post-launch support.
- **A breakdown** into parts you can recognize, with effort for each.
- **Named risks**, and which assumption would change the estimate most.
- **The team shape**: who does what, and for how long.
- **A way of handling changes**: how new requests are estimated and approved.

An estimate that arrives as one line with no assumptions is a number, not an estimate.

## How to get a better estimate from a team

You influence quality by what you provide.

1. **Describe outcomes and users**, not just screens. Include the edge cases you already know: what happens when payment fails, when a user has no data, when two people edit the same record.
2. **Share designs or flows** if you have them. Even rough sketches reduce ambiguity.
3. **Name the fixed points**: required integrations, platforms, compliance rules, data you already hold.
4. **Say what is flexible.** If the date is fixed but scope can shrink, say so; it changes how the team plans.
5. **Pay for discovery** on anything large or unclear. A short phase that produces a written scope and a sharper estimate is usually cheaper than a long project built on a vague one. [Our MVP service](/services/mvp-development) works this way.
6. **Ask for the estimate in phases**, with the first phase detailed and later phases rougher.

## How to plan with an estimate

Treat the estimate as a forecast that improves over time.

- **Use the range.** Plan the budget and schedule around the upper end, and treat the lower end as the good outcome.
- **Add contingency** as a visible line. See [how to budget a software project](/blog/how-to-budget-a-software-project).
- **Re-estimate regularly.** At the end of each sprint or phase, update the forecast with actual progress.
- **Track scope changes** with their estimated effect.
- **Watch the burn-up.** A chart of completed work against total scope shows both progress and scope growth at once.
- **Raise bad news early.** A team that reports a problem in week three gives you options; one that reports it in week twelve gives you a delay.

## Red flags in estimates

- A precise figure given after one short call, with no questions asked.
- Every item estimated at the same size.
- No time for testing, deployment or project management.
- An unwillingness to list assumptions.
- A price that is far lower than the others with no explanation of what is left out.
- Pressure to accept quickly, before scope is understood.

## Questions people ask

### Why are software estimates so often wrong?

Because software work is new each time and most uncertainty hides in details nobody has seen yet. Teams tend to estimate the smooth path, and unplanned work such as integration problems, rework and added scope fills the gap.

### Is it better to estimate in hours or story points?

Hours or days suit a fixed-scope quote, where you need a price. Story points suit an ongoing agile team, where the aim is to forecast how much fits into a sprint. Neither is more accurate by itself; what matters is a good breakdown and honest assumptions.

### Can an estimate be accurate before design is done?

Only roughly. Before requirements are clear, any figure is a wide range. Discovery work narrows it, which is why careful teams estimate in stages and refine as they learn.

### Should I ask for a fixed price instead of an estimate?

A fixed price puts the risk on the vendor and usually includes a cushion for it. It suits stable scope. If your requirements will change, a time-based arrangement with regular re-estimates often fits better.

If you would like a scoped, phased estimate for your product, Hicaso can help through [AI consulting](/services/ai-consulting) and build engagements, and you can start by sending details through the [contact page](/contact).
