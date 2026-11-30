---
headline: Recommendation systems for apps: from simple rules to embeddings and models
seoTitle: Recommendation System for Apps: A Guide — Hicaso
description: How to build a recommendation system for your app, from simple rules to embeddings and ranking models, what data you need, and how to prove it helps.
category: ai
date: 2028-01-03
keyword: recommendation system
---

A recommendation system suggests items a user is likely to want, such as products, articles, videos or contacts, based on what the user and similar users have done and on what the items are. You do not need machine learning to start. Most apps should begin with simple rules, move to item similarity and embeddings when there is enough data, and add a trained ranking model only when measurements show it is worth the cost.

The most useful question is not "which algorithm?" but "what data do we have, and how will we know it helps?" Both answers are covered below.

## Start by deciding what a recommendation is for

"Recommended for you" can serve very different goals, and the goal shapes the design:

- **Discovery:** help people find things they would not search for, such as new music or articles.
- **Conversion:** show products someone is likely to buy, such as "frequently bought together."
- **Retention:** bring people back with relevant content or reminders.
- **Efficiency:** shorten a long list, such as suggesting the next form field value or contact.

Pick one primary outcome and one way to measure it. A system tuned for clicks can lower satisfaction if it surfaces clickbait, so pair a click measure with a downstream one such as purchases, completed reads or return visits.

## The ladder of approaches

Think of recommendation methods as a ladder. Climb only as far as your data and measurements justify.

### Rung 1: rules and popularity

These need almost no data and are easy to explain:

- Most popular items overall, or in the last week.
- Newest items.
- Popular within a category, region or user segment.
- Editorial picks.
- "Because you viewed X": other items from the same category or brand.

This is a legitimate first version and a useful baseline. Anything fancier must beat it to be worth keeping. Popularity also solves the **cold start** problem, where a new user or new item has no history: show popular or editorial items until you learn more.

### Rung 2: item-to-item and co-occurrence

Item-to-item recommendation says that people who interacted with this item also interacted with these others. You count how often items appear together in sessions, orders or watch histories, then recommend the strongest pairs. It needs interaction data but no per-user model, and it powers the familiar "customers also bought" shelf.

Implementation can be as plain as a scheduled job that computes pairs and stores the top few per item in a table. Precomputing keeps responses fast.

### Rung 3: content-based similarity with embeddings

Here you describe items by their content, such as title, description, tags and images, and convert that to an embedding, a list of numbers where similar items sit close together. Recommending similar items becomes a nearest-neighbor lookup. Our posts on [embeddings](/blog/embeddings-explained) and [vector databases](/blog/vector-databases-explained) explain the pieces.

Strengths:

- It works for brand-new items that have no interaction history.
- It can be explained: "similar to what you read."
- It needs only content, not user behavior.

Weakness: it recommends more of the same and does not capture taste patterns that content does not reveal, such as people who like two otherwise unrelated things.

You can also build a user vector, for example by averaging the embeddings of items a person engaged with recently, and fetch items nearest to it. That makes a personalized feed with little machinery.

### Rung 4: collaborative filtering and learned models

Collaborative filtering learns from patterns across many users. Matrix factorization and its neural relatives learn a vector for each user and item from interaction data, so that the score for a pair reflects likely affinity. These find non-obvious links but need enough interactions per user and item, and they struggle with cold start unless blended with content features.

### Rung 5: two-stage retrieval and ranking

Large systems separate the problem into two steps:

1. **Candidate generation** picks a few hundred plausible items quickly, using any of the approaches above.
2. **Ranking** scores those candidates with a model that uses many features, such as user history, item attributes, time of day, device and price, and orders them.

Then a final step applies business rules: remove items already purchased, out of stock or restricted, enforce variety, and respect any paid placements.

Many teams never need to go beyond the first three rungs. Move up only when your measurements show a gap.

## What data you need

At minimum, log these events with a user or anonymous session identifier and a timestamp:

- Impressions: what was shown.
- Clicks or opens.
- Strong actions: purchases, saves, completions, shares.
- Negative signals: dismissals, "not interested", returns, quick bounces.

Logging impressions is the step teams skip and regret. Without knowing what was shown, you cannot tell "not clicked" from "never seen," and you cannot measure click-through properly.

You also need a clean item catalog with stable identifiers and useful attributes, and you need to handle privacy: collect only what you need, honor consent and deletion requests, and avoid sensitive inferences. Check the regulations that apply where your users are.

## Where language models fit

Language models are not a replacement for the methods above, but they help in specific places:

- Creating or enriching item descriptions and tags used for content-based similarity.
- Generating the embeddings themselves.
- Explaining a recommendation in plain language.
- Handling requests phrased in natural language, such as "something light to read on a flight." This is closer to search than to a feed, and overlaps with [semantic search](/blog/ai-search-for-websites).

Be careful about asking a model to pick items from a large catalog directly. It does not know your inventory, so retrieve candidates first and let the model choose or explain among them.

## Measuring whether it helps

Offline numbers are a starting point. Online experiments are the proof.

**Offline.** Hold out recent interactions, ask the system to predict them, and measure whether the held-out items show up among the top suggestions. This is useful for comparing methods quickly, but it favors popular items and does not capture the effect on real behavior.

**Online.** Run an A/B test: one group sees the old experience, another sees the new recommendations. Compare the outcome you chose at the start, such as purchases per visitor or reading time, over enough time to cover normal weekly patterns. Also watch for harm: lower variety, complaints, a rise in returns. A feature flag lets you switch off the new version immediately.

Good practice:

- Compare against the popularity baseline, not against nothing.
- Decide what result would make you ship before the test starts.
- Look at segments. A method may help new users and hurt long-time ones.
- Track long-term effects. A system that pushes the same few items can lift clicks now and reduce discovery later.

Our post on [how to test AI features](/blog/how-to-test-ai-features) covers building evaluation habits for models whose output varies.

## Practical pitfalls

- **Feedback loops.** If you only recommend what is already popular, those items get more clicks and you learn nothing about the rest. Reserve a small share of slots for exploration.
- **Stale results.** Precomputed lists age. Refresh on a schedule suited to how fast your catalog changes.
- **Over-personalization.** Users sometimes want to see something different. Offer variety and a way to adjust.
- **Fairness and bias.** Check whether certain sellers, creators or groups are systematically hidden.
- **Latency.** Recommendations often load on the home screen. Precompute and cache where you can.

## Questions people ask

### Do I need machine learning for recommendations?

No. Popularity, category rules and item-to-item counts are a solid first version and a baseline for anything more advanced. Add learned models when tests show they beat the simple approach.

### How much data do I need?

It depends on the method. Rules need very little. Co-occurrence needs enough sessions per item to give stable pairs. Collaborative filtering needs many interactions per user and item. Start simple and let the data volume guide you.

### What is the cold start problem?

It is the lack of information about a new user or a new item. Handle it with popular or editorial items for new users, and content-based similarity for new items, then switch to behavior-based methods as data accumulates.

### How do I know the recommendations are working?

Run an A/B test against a baseline and measure a business outcome such as purchases or completed reads, not clicks alone. Define the success threshold before you start.

If you want a team to design and build personalization for your product, see [our generative AI service](/services/generative-ai) and talk to Hicaso about your data.
