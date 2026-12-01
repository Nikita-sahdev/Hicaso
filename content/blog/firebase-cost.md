---
headline: Firebase cost: how Firebase charges, what drives the bill and how to estimate yours
seoTitle: Firebase Pricing Explained: What Drives the Bill — Hicaso
description: How Firebase pricing works, which features drive the bill most, how to estimate your monthly cost, and how to avoid surprise charges.
category: cost-guides
date: 2027-10-22
keyword: firebase pricing
---

Firebase pricing is usage-based. Some products have a free allowance, and above it you pay per unit: per document read or write in Firestore, per gigabyte stored or downloaded, per function invocation, per verification SMS. The plan you choose controls whether you can go over the free allowance at all.

For most apps the bill is driven by database reads and writes, network egress, Cloud Functions and, if you use phone sign-in, SMS. You estimate yours by counting how often each action happens per user and multiplying by the unit rates on Firebase's official pricing page.

## The two plans

Firebase has a no-cost plan called Spark and a pay-as-you-go plan called Blaze. The details, including which products are available on which plan, change from time to time, so read the current table on the official [Firebase pricing page](https://firebase.google.com/pricing) before you design around either one.

The practical points:

- **Spark** gives free usage limits for many products and does not let you exceed them. If you hit a limit, the feature stops working until the quota resets or you upgrade. It suits prototypes and learning.
- **Blaze** is pay as you go. Typically you still get the free allowances for many products, and you are billed for use beyond them. It requires a billing account.
- Some products, such as Cloud Functions, need the pay-as-you-go plan. Check the current requirements for any product you plan to use.

Because Blaze has no built-in cap, a bug or a traffic spike can produce a large bill. Set up budget alerts first (covered below).

## What drives the bill

### Cloud Firestore

Firestore is the largest cost for many apps. It charges for:

- **Document reads, writes and deletes.** Every document returned by a query counts as a read, even if you only needed one field.
- **Storage** of documents and indexes.
- **Network egress** beyond the free allowance.

The trap is how reads multiply. A screen that loads a list of fifty documents costs fifty reads every time it opens. A real-time listener that re-reads data on each change, a list without pagination, or a dashboard that polls can turn a small user base into a large number of reads. Index entries also add to storage and write cost, since each indexed field is written too.

The Realtime Database is priced differently, mainly on stored data and data downloaded, with limits on simultaneous connections. Compare both models against your access pattern before choosing.

### Cloud Functions

Functions are billed by the number of invocations, the compute time and memory you use, and the outbound network traffic. They also use other Google Cloud services behind the scenes, such as build and logging. A function triggered on every database write can run far more often than you expect, and a function that retries on failure can run again and again.

### Authentication

Email, Google, Apple and many other sign-in methods have been free within generous limits at the time of writing, but check the current pricing. Phone authentication by SMS is charged per verification, and the rate depends on the destination country. Apps with many users in regions with costly SMS routes should plan for this. Enabling multi-factor authentication through SMS adds to it. Features such as Identity Platform upgrades also change what is charged, so check the current docs.

### Cloud Storage for Firebase

Charges for stored data, downloads and operations. Large images and videos served directly to many users produce egress cost. Resize images, use sensible formats, and serve cached files where you can. Check current requirements on plan and bucket location when you create a bucket.

### Hosting

Priced on stored content and data transferred. A static site is cheap; a media-heavy one is not.

### Other products

Cloud Messaging for push notifications has been free of charge, while products such as Test Lab, App Check with certain providers, Crashlytics and Analytics have their own terms. Check each product page for the current rule. Some features use paid Google Cloud services underneath, such as BigQuery export, where you pay for storage and queries.

## How to estimate your monthly cost

You will not get an exact number before launch, but you can get a useful range.

1. **List your user actions.** Sign in, open the home feed, post a message, upload a photo, receive a notification.
2. **For each action, count the operations.** How many Firestore reads and writes? Does it call a function? How much data is downloaded?
3. **Estimate frequency.** Actions per user per day, multiplied by active users and by thirty for a month.
4. **Total each product's units** and subtract the free allowance, if the plan includes it.
5. **Multiply by the official unit rates** from the pricing page for your region.
6. **Run three scenarios.** Current, ten times current, and a bad case where a bug doubles the operations.
7. **Add overhead.** Logging, build, and any Google Cloud services that Firebase products use.

Firebase's pricing page also provides a calculator. A spreadsheet with one row per action and one column per product is often easier to reason about and to share.

A quick check: the single most expensive action is usually the one users do most often. Measure it first.

## Ways to reduce Firebase cost

- **Paginate and limit queries.** Load twenty documents, then more as needed, instead of the whole collection.
- **Read less per screen.** Store summary fields where the list needs them, so you do not read many documents to show a card.
- **Use caching.** The client SDKs can cache data and offline persistence reduces repeat reads. Cache values you can safely reuse.
- **Avoid unnecessary real-time listeners.** Use a listener where live updates matter; use a single read where they do not. Detach listeners when a screen closes.
- **Design indexes deliberately.** Exempt fields you never query from automatic indexing to cut write and storage cost.
- **Make functions idempotent and bounded.** Guard against triggers that fire themselves, and set limits on retries and on how many instances can run.
- **Watch SMS.** Offer email or social sign-in, and limit SMS verification attempts per user and per number.
- **Optimize media.** Compress and resize files before upload, and serve through caching.
- **Clean up old data** with retention rules, such as time-to-live policies where supported.

## Controlling the risk of a surprise bill

1. **Set a budget and alerts** in the Google Cloud console on the billing account linked to your project. Alerts notify you; they do not stop spending by default.
2. **Review usage** in the Firebase console regularly, and look at the daily trend, not only the monthly total.
3. **Use separate projects** for development and production, so tests do not share quotas and costs.
4. **Restrict API keys and use App Check** where it fits, so strangers cannot use your backend.
5. **Write security rules** that block abusive access patterns. A rule that lets anyone read an entire collection can be exploited to run up reads.
6. **Test on realistic data** before launch, and measure operations per screen.

If your bill grows and the pricing model stops fitting your pattern, you can compare it with hosting your own backend. That trade-off is covered in [Firebase pros and cons](/blog/firebase-pros-and-cons).

## Questions people ask

### Is Firebase free?

It has a free plan and free allowances for many products, but it is not free at any scale. Once you pass the allowance on a pay-as-you-go plan, you are charged per unit, and some products need that plan from the start. Read the current pricing page for the exact limits.

### Why is my Firestore bill so high?

Almost always because of reads. Look at which screens and listeners read the most documents, whether queries are paginated, and whether a loop or retry is repeating operations. The usage dashboard shows reads per day, which points to the cause.

### Can I set a hard spending cap on Firebase?

Budget alerts notify you but do not stop services on their own. A hard cap needs extra work, such as automation that disables billing in response to an alert, which has its own risks. The safer approach is alerts plus efficient code and security rules.

### Is Firebase cheaper than building my own backend?

It depends on usage. Firebase saves engineering and operations time at the start, which is valuable for a small team. At large scale or with heavy read patterns, a custom backend can cost less to run but costs more to build and maintain. Compare both using your own numbers.

If you want help choosing a backend and estimating its running cost, Hicaso's [mobile app development](/services/mobile-app-development) team can review your design with you.
