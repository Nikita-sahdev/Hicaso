---
headline: Real-time features with WebSockets, server-sent events and polling compared
seoTitle: WebSockets vs SSE vs Polling for Real-Time — Hicaso
description: Compare WebSockets, server-sent events and polling for real-time web features, with guidance on authentication, reconnection and scaling.
category: web
date: 2027-12-29
keyword: websockets
---

Use WebSockets when the browser and server both need to send messages at any time, such as chat or collaborative editing. Use server-sent events when the server only pushes updates to the browser, such as notifications or live status. Use plain polling when updates are infrequent and you want the simplest thing that works.

Picking the lightest option that fits is the biggest decision. The rest of this guide covers how each works, how to secure and scale it, and where teams go wrong.

## The three options at a glance

| | Polling | Server-sent events (SSE) | WebSockets |
|---|---|---|---|
| Direction | Client asks, server answers | Server to client only | Both directions |
| Connection | A new request each time | One long-lived HTTP response | One long-lived socket after an upgrade |
| Browser support | Everything | Built-in `EventSource` | Built-in `WebSocket` |
| Reconnect | You write the timer | `EventSource` retries automatically | You write it |
| Works through proxies | Yes | Usually | Needs proxy support for upgrades |
| Good for | Slow-changing data | Notifications, feeds, progress, live tokens | Chat, games, collaboration, trading screens |

## Polling: simple and often enough

In polling, the client calls an API on a timer, for example every 30 seconds, and updates the screen if something changed.

It works with any server, caches and load balancers, and it is easy to test. Its costs are wasted requests when nothing changed and a delay of up to one interval before the user sees an update.

Two improvements:

- **Conditional requests.** Use `ETag` or `Last-Modified` so the server can answer "not modified" cheaply.
- **Long polling.** The server holds the request open until there is something to say or a timeout is reached, then the client immediately asks again. It reduces delay but ties up connections, so it is mostly a stepping stone to SSE or WebSockets.

If a dashboard refreshing every minute is good enough for users, stop here.

## Server-sent events: one-way push over HTTP

With SSE, the browser opens a normal HTTP request, and the server keeps the response open and writes events to it with the `text/event-stream` content type. The browser's `EventSource` API parses messages and reconnects automatically if the connection drops.

```js
const source = new EventSource('/api/notifications');

source.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  // update the UI
});
```

On the server, you set the headers, keep the response open and write lines in the form `data: ...` followed by a blank line. You can also send an `id:` with each event, and on reconnect the browser sends a `Last-Event-ID` header, so the server can resume from where the client left off.

Strengths:

- Plain HTTP, so existing authentication, cookies, logging and many proxies work.
- Automatic reconnection and resume built into the browser.
- Simple server code.

Limits:

- One direction only. The client sends data with ordinary requests.
- Text only, no binary frames.
- Over HTTP/1.1, browsers cap the number of connections per host, which matters if users open many tabs. HTTP/2 raises this limit considerably.
- `EventSource` cannot set custom request headers, so authentication is usually by cookie, or you use a fetch-based stream reader instead.

SSE is a strong fit for streaming AI model output into a page. We cover that in [streaming LLM responses in web apps](/blog/streaming-llm-responses-in-web-apps).

## WebSockets: two-way, low-overhead messaging

A WebSocket starts as an HTTP request that asks to upgrade the connection. After the handshake, both sides can send messages at any time over the same connection, as text or binary, with very little per-message overhead.

```js
const socket = new WebSocket('wss://example.com/ws');

socket.addEventListener('open', () => {
  socket.send(JSON.stringify({ type: 'join', room: 'support' }));
});

socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);
  // handle the message
});
```

Use `wss://`, the encrypted form, in production.

What the browser does not give you, and you must build or take from a library:

- Automatic reconnection.
- Message acknowledgements and retries.
- Rooms, channels or broadcasting.
- Backpressure handling, if a client cannot keep up.

Libraries such as Socket.IO and the `ws` package for [Node.js](/technologies/nodejs) cover parts of this, and managed real-time services can host the connections for you. Decide whether you want to run socket servers yourself.

## Authentication and authorization

Real-time connections need the same care as any API.

- **Authenticate at connection time.** The browser's `WebSocket` API cannot set arbitrary headers. Common approaches are a session cookie (with `SameSite` set and an `Origin` check), or a short-lived token obtained from your API and sent in the first message or as a query parameter. Avoid long-lived tokens in URLs, since URLs can appear in logs.
- **Check the Origin header** on upgrade requests to stop other websites from opening sockets as your logged-in user.
- **Authorize every action,** not only the connection. Joining a room or subscribing to a channel must be checked against the user's permissions.
- **Validate every message.** Treat messages as untrusted input, with schemas and size limits.
- **Expire sessions.** Close sockets when a user logs out or a token expires.

## Reconnection and heartbeats

Connections drop all the time: phones switch networks, laptops sleep, proxies time out idle connections.

1. **Reconnect with backoff.** Wait a short time, then longer after each failure, with some randomness so thousands of clients do not reconnect at the same instant.
2. **Send heartbeats.** WebSockets support ping and pong frames. Idle connections are often closed by load balancers, so keep traffic flowing and use missed pongs to detect dead peers.
3. **Resume state.** After reconnecting, the client should ask what it missed, using the last message ID or a fresh fetch of current state.
4. **Make messages idempotent.** Retries can deliver the same message twice, so handlers should tolerate duplicates.
5. **Show connection state** in the UI, so users know when they are offline.

## Scaling real-time systems

A normal request ends in milliseconds. A socket stays open for minutes or hours, so the shape of the load changes.

- **Concurrent connections, not requests per second, are the limit.** Each connection uses memory and a file descriptor. Test how many one server holds, and raise operating system limits as needed.
- **Multiple servers need a shared channel.** If user A is connected to server 1 and user B to server 2, a message from A must reach B. Use a publish and subscribe layer, such as Redis pub/sub or a message broker, so servers pass messages between themselves.
- **Load balancer settings matter.** It must support the upgrade, have long idle timeouts, and may need sticky sessions for some libraries that fall back to long polling.
- **Deploys disconnect everyone.** Draining servers gradually and having clients reconnect with jitter avoids a stampede.
- **Slow clients.** Set limits on queued messages per connection, and disconnect clients that fall behind.
- **State.** Keep authoritative state in a database, not in socket server memory, so a restart does not lose it.
- **Fan-out cost.** Sending one update to many thousands of users takes real work, so batch updates and send only what changed.

For setup that holds up in production, consider the infrastructure side as well, which we cover in our [cloud and DevOps service](/services/cloud-devops).

## How to choose

1. Do updates need to flow only from server to client? Pick SSE.
2. Is a delay of a few seconds to a minute acceptable? Pick polling.
3. Do both sides send frequent messages, or do you need binary data or very low latency? Pick WebSockets.
4. Is the feature small and your team new to it? Consider a managed real-time service.

You can combine them. Many apps use ordinary requests for actions and SSE for updates, and keep WebSockets for the one screen that truly needs them.

## Questions people ask

### Are WebSockets better than polling?

For frequent, two-way messages, yes. For rare updates they are more machinery than needed, because you take on connection handling, reconnection and scaling.

### Are server-sent events being replaced by WebSockets?

No. SSE is still a good fit for one-way streams and is simpler to operate. They solve different needs.

### Can WebSockets work behind a load balancer?

Yes, if the load balancer supports the HTTP upgrade and has suitable idle timeouts. With several servers you also need a shared channel so messages reach clients connected elsewhere.

### Do I need Socket.IO?

Not always. The native `WebSocket` API is enough for simple cases. Socket.IO adds rooms, reconnection and fallbacks, at the cost of a custom protocol that needs its own client and server libraries.

If you are planning a live feature, such as chat, dashboards or collaborative screens, Hicaso can help design and build it through our [SaaS development service](/services/saas-development).
