---
headline: Webhooks explained: how they work and how to receive them reliably
seoTitle: Webhooks Explained: Signatures, Retries — Hicaso
description: Learn what webhooks are and how to receive them safely, with signature checks, retry handling, idempotency and a queue between the endpoint and your logic.
category: web
date: 2027-07-05
keyword: webhooks
---

A webhook is an HTTP request that another service sends to your server when something happens, such as a payment succeeding or a repository receiving a push. Instead of you asking "has anything changed?" on a timer, the other service tells you the moment it does.

Sending a webhook is easy for the provider. Receiving one reliably is your job, and it comes down to four habits: verify the signature, answer fast, expect duplicates, and do the real work somewhere else.

## Webhooks versus polling

With polling, your code calls the provider's API every few minutes and compares the result with what it saw last time. It works, but it wastes requests and always lags behind reality.

With a webhook, you give the provider a URL. When an event happens, the provider sends a `POST` request to that URL with a body, usually JSON, that describes the event. Your server reads it and acts.

| | Polling | Webhooks |
|---|---|---|
| Who starts the call | Your server | The provider |
| Delay | Up to one polling interval | Usually seconds |
| Wasted requests | Many, when nothing changed | None |
| Risk | Rate limits, missed changes between polls | Missed or repeated deliveries, forged requests |

Most teams use webhooks as the fast path and keep a slow reconciliation job that polls now and then, to catch anything that slipped through.

## What a webhook request looks like

A typical delivery has three parts you care about:

- **A body** with an event type (for example `invoice.paid`), an event ID and the data.
- **Headers**, including one that carries a signature and often a timestamp.
- **An expectation** that you reply with a `2xx` status code quickly. Anything else, or a timeout, is treated as a failure.

Read your provider's documentation for the exact header names and event shapes. They differ between Stripe, GitHub, Shopify, Twilio and the rest, and you should never guess.

## Step 1: verify the signature

Your webhook URL is public. Anyone who finds it can send a fake "payment succeeded" request. The defense is a signature: the provider computes a hash-based message authentication code (HMAC) of the request body using a secret only you and the provider know, and sends it in a header. You compute the same value and compare.

Three rules matter:

1. **Use the raw body.** If your framework parses the JSON and you re-serialize it, the bytes change and the signature will not match. Most frameworks have an option to keep the raw body for webhook routes.
2. **Compare in constant time.** A normal string comparison can leak information through timing. Use your language's constant-time compare.
3. **Check the timestamp if the provider sends one.** Reject requests that are much older than a few minutes, which stops an attacker replaying a captured request.

Here is the shape of the check in Node.js, assuming the provider signs the body with HMAC-SHA256 and sends the hex digest in a header:

```js
import crypto from "node:crypto";

function isValidSignature(rawBody, signatureHeader, secret) {
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signatureHeader ?? "");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
```

Some providers sign a string made of the timestamp and the body, or encode the digest differently. Many also ship an official library with a verify function, and using it is safer than writing your own. If the signature fails, return `400` or `401` and do nothing else.

## Step 2: acknowledge fast, work later

Providers wait only a short time for your reply, often a few seconds. If your handler calls three other APIs and writes to several tables before responding, it will time out, and the provider will retry an event you already half processed.

The reliable pattern is:

1. Verify the signature.
2. Store the raw event, or push it onto a queue.
3. Return `200` immediately.
4. Process the event in a background worker.

The queue can be a table in your database with a `status` column, a Redis-backed job library such as BullMQ, or a managed queue from your cloud provider. For a small app, a database table is enough and has one less moving part. For higher volume, a proper queue gives you retries with backoff and visibility into what is stuck.

## Step 3: expect retries and duplicates

Providers retry when you do not return a `2xx`. Most use some form of exponential backoff over hours or days, and the details are in each provider's docs. The consequence is simple: **you will receive the same event more than once**, and sometimes out of order.

Make your handler idempotent, meaning that running it twice has the same effect as running it once.

- **Store event IDs.** Keep a table of processed event IDs with a unique constraint. When an event arrives, try to insert its ID. If the insert fails because it already exists, skip the work and still return `200`.
- **Prefer state over deltas.** "Set the order to paid" is safe to repeat. "Add one credit" is not, unless you guard it with the event ID.
- **Do not trust arrival order.** An `order.updated` event may arrive before `order.created`. If order matters, fetch the current object from the provider's API using the ID in the webhook, and treat the webhook as a nudge rather than the source of truth.

The unique-constraint approach is the one to reach for first, because the database enforces it even when two copies of the same event arrive at the same instant.

## Step 4: handle failures on purpose

Decide what your endpoint returns in each case, and write it down:

- **Bad signature:** `400` or `401`. Do not retry-bait the attacker with details.
- **Valid event, but you do not care about this type:** `200`. Returning an error for unknown event types makes the provider retry something you will never handle.
- **Temporary problem on your side (database down):** `5xx`, so the provider retries later.
- **Permanent problem with this one event (malformed data):** log it, store it for inspection, and return `200` so it does not retry forever.

For events that fail in your background worker, retry a limited number of times, then move them to a dead-letter state you can review. An alert on that state tells you something is wrong before a customer does.

## Step 5: test and monitor

- **Local development.** Providers cannot reach `localhost`, so use a tunnel tool or the provider's own command-line tool, which often forwards test events to your machine.
- **Replay.** Keep stored raw events so you can re-run them after fixing a bug. Many providers also let you resend an event from their dashboard.
- **Logs.** Log the event ID, type and outcome for every delivery. When a customer says "I paid and nothing happened," you can find the event in seconds. For more on what to record, see [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps).
- **Secrets.** Keep the signing secret in environment variables, rotate it if it leaks, and use a separate secret for test and live modes.

## Common mistakes

- Parsing the body before verifying the signature.
- Doing slow work inside the request handler.
- Assuming each event arrives exactly once, in order.
- Returning `500` for events you intentionally ignore.
- Using the same endpoint and secret for every provider, with no way to tell them apart.
- Having no reconciliation job, so one lost delivery means permanently wrong data.

Webhook endpoints are small, but they sit on the boundary between your system and someone else's, so they deserve the same care as any public API. Our [web development service](/services/web-development) page covers how we approach that kind of integration work, and the [Node.js technology page](/technologies/nodejs) lists the stack used for many of these handlers.

## Questions people ask

### What is the difference between a webhook and an API?

An API is something you call to ask for data or make a change. A webhook is the reverse: the provider calls your URL to tell you something happened. Most systems use both, with webhooks announcing events and the API used to fetch full details.

### Why is my webhook not firing?

Check that the URL is public and uses HTTPS, that you subscribed to the right event types, and that your server returned a `2xx` the last time. Provider dashboards usually show recent delivery attempts with the status code and response, which is the fastest way to see what went wrong.

### How do I secure a webhook endpoint?

Verify the provider's signature on the raw body, check the timestamp where one is sent, use HTTPS, and keep the secret out of your code. Some providers also publish the IP ranges they send from, which you can use as an extra filter but not as a replacement for the signature.

### What happens if my server is down when a webhook is sent?

Most providers retry for a period, so you will usually receive the event once you are back up. The retry window differs by provider, so check it, and run a reconciliation job for anything outside that window.

If you want a team to design and build integrations like this, see [Hicaso's web development service](/services/web-development) and get in touch.
