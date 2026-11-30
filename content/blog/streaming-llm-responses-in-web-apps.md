---
headline: Streaming LLM responses in web apps with server-sent events
seoTitle: LLM Streaming to the Browser with SSE — Hicaso
description: Why streaming makes AI features feel faster, and how to stream model output to a browser with server-sent events, including proxies and errors.
category: ai
date: 2027-10-27
keyword: llm streaming
---

LLM streaming means showing the model's answer as it is generated, a few tokens at a time, instead of waiting for the whole reply. To do it in a web app, your server asks the model provider for a streamed response, and forwards each piece to the browser over a long-lived HTTP response, most often using server-sent events (SSE).

The total time to finish the answer is about the same. What changes is that the user sees text start to appear within a moment, and the wait stops feeling like a freeze.

## Why streaming matters

A model generates text one token at a time. A longer answer can take several seconds or more to complete, and a model that reasons first adds more delay. Without streaming, the user stares at a spinner for the entire time.

With streaming:

- **Perceived speed improves.** People can start reading while the rest is written. The metric that matters for feel is time to first token, not total time.
- **Users can interrupt.** If the answer is going the wrong way, they can stop it, which also saves tokens (see [how token pricing works](/blog/how-llm-token-pricing-works)).
- **Long tasks show progress.** You can stream status messages such as "Searching your documents" before the answer begins.

Streaming has costs too. Your code is more complex, you cannot validate a complete answer before the user sees it, and some output formats, such as JSON, are hard to use until they finish. If your result is consumed by code instead of read by a person, a normal request is usually simpler; see [structured output from LLMs](/blog/structured-output-from-llms).

## How server-sent events work

SSE is a simple standard on top of HTTP. The server responds with the content type `text/event-stream` and keeps the connection open, writing events as text. Each event is one or more lines starting with `data:` followed by a blank line.

```
data: {"text":"Hello"}

data: {"text":" there"}

```

The browser has a built-in `EventSource` API that reads such a stream and reconnects automatically. SSE is one-way, from server to client, which matches an LLM answer well.

### SSE compared with the alternatives

| | SSE | WebSocket | Plain polling |
|---|---|---|---|
| Direction | Server to client | Both ways | Client asks repeatedly |
| Transport | Ordinary HTTP | Separate protocol after upgrade | Ordinary HTTP |
| Reconnect | Built in | You write it | Not needed |
| Complexity | Low | Higher | Low but slow |
| Fits | Streaming answers, progress | Live collaboration, games | Rare for LLMs |

WebSockets make sense if you need two-way real-time messaging for other reasons, but for a chat answer, SSE or a streamed `fetch` response is usually enough.

## The flow end to end

1. The browser sends the user's message to your server.
2. Your server calls the model provider with streaming turned on. Check the provider's official documentation for the parameter and the event format, since they differ.
3. As each chunk arrives, your server writes it to the browser's response.
4. The browser appends each chunk to the message on screen.
5. When the model finishes, the server sends a final event and closes the response.

Never call the model provider directly from the browser with your API key. The key must stay on your server, and your server is also where you apply authentication, rate limits and moderation.

## A server example

This sketch uses the standard `Response` and `ReadableStream` objects, which work in many modern runtimes, including Next.js route handlers. `modelStream` stands in for whatever async iterator your provider SDK gives you.

```ts
export async function POST(req: Request) {
  const { message } = await req.json();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const text of modelStream(message)) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: true })}\n\n`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
  });
}
```

Always encode the payload as JSON. Raw text containing a newline would break the line-based format.

## A browser example

`EventSource` only supports GET requests and cannot send a body or custom headers. Chat requests are normally POSTs, so a common approach is to read the streamed response with `fetch`.

```ts
const res = await fetch("/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message }),
});

const reader = res.body!.getReader();
const decoder = new TextDecoder();
let buffer = "";

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  buffer += decoder.decode(value, { stream: true });
  const events = buffer.split("\n\n");
  buffer = events.pop() ?? "";
  for (const event of events) {
    const data = event.replace(/^data: /, "");
    if (data === "[DONE]") return;
    appendToMessage(JSON.parse(data).text);
  }
}
```

The buffer matters. A network chunk can end in the middle of an event, so you keep the unfinished tail and finish it with the next chunk. If you prefer `EventSource`, make the endpoint a GET with a short-lived token or session cookie for the request.

## Things that quietly break streaming

### Proxies and buffering

Reverse proxies, CDNs and some hosting platforms buffer responses, so the browser gets everything at once at the end. Check your platform's documentation for how to disable buffering on streamed responses, and test on the real deployment, not only on your laptop. Some serverless platforms also limit how long a response can stay open, which matters for long answers.

### Compression

Compression that waits to fill a block before sending can delay chunks. Test with it on.

### Idle connections

Long pauses, such as a model thinking or a tool call running, can make intermediaries close the connection. Send a small comment line or heartbeat event every so often to keep it open.

### Mobile and flaky networks

Connections drop. Decide what happens: show what arrived and offer "continue" or "retry," and make your endpoint safe to call again. Our guide for mobile teams on [adding AI to an existing app](/blog/add-ai-to-an-existing-app) touches on this too.

## Handling errors and stopping

Errors can occur after the response has started, when it is too late to send an error status code. So send an error event in the stream, as in the server example, and have the client show a message and a retry button.

For cancellation, the client aborts the request with an `AbortController`. On the server, detect that the connection closed and cancel the call to the model provider, otherwise you keep generating, and paying for, text nobody will read.

## Rendering and safety on screen

- Render markdown incrementally and expect half-finished syntax, such as an unclosed code block. Test that the UI does not flicker or jump.
- Escape or sanitize model output before inserting it into the page. Model text can contain HTML or script, and treating it as trusted markup is a security hole.
- Scroll to follow new text only if the user has not scrolled up to read.
- For accessibility, avoid announcing every token to a screen reader. A live region that updates at sentence boundaries or on completion is easier to follow.

Because users see text before it is complete, run input checks first and consider scanning output as it streams; see [guardrails for LLM apps](/blog/guardrails-for-llm-apps).

## Questions people ask

### Does streaming make the model faster?

No. It shows the same output earlier, so the first words appear sooner, but the total generation time is similar.

### Should I use SSE or WebSockets for a chatbot?

SSE is usually enough because the answer flows one way, from server to browser. Choose WebSockets when you need two-way real-time features beyond the answer stream.

### Why does my stream arrive all at once in production?

Most often something between your server and the browser is buffering, such as a proxy, CDN or the hosting platform's defaults. Check their documentation for streaming settings and test on the deployed site.

### Can I stream and still validate the output?

Only partly. You can check pieces as they arrive, but a full check needs the complete text, so for strict validation use a normal request, or stream a draft and verify before any action is taken.

If you are building a chat interface on top of a model and want help with the web side, see [our web development service](/services/web-development) and talk to Hicaso.
