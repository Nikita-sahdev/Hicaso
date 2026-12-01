---
headline: SSR vs SSG vs CSR: server rendering, static generation and client rendering compared
seoTitle: SSR vs SSG vs CSR: Rendering Methods Compared — Hicaso
description: Compare server-side rendering, static generation and client-side rendering on speed, SEO, cost and complexity, and learn how to choose.
category: web
date: 2027-03-24
keyword: server side rendering
---

Server-side rendering (SSR) builds a page's HTML on the server for each request. Static site generation (SSG) builds the HTML once, ahead of time, and serves the same file to everyone. Client-side rendering (CSR) sends a mostly empty page and builds the content in the browser with JavaScript. The right choice depends on how often your content changes, whether it differs per user and whether search engines need to read it.

Many sites mix all three, using static pages for content, server rendering for personalized pages and client rendering for interactive parts. This guide explains each method and gives you a way to choose per page.

## Client-side rendering (CSR)

With CSR, the server sends a small HTML file with a script. The browser downloads the JavaScript, runs it, fetches data from an API and builds the page.

**How it feels to the user.** They often see a blank page or a loading spinner first, then the content appears. After that, moving around the app is fast, because only data is fetched, not whole pages.

**Strengths**

- Simple hosting. The output is static files.
- Rich, app-like interactions after the first load.
- A clear split between front end and API.

**Weaknesses**

- Slower first content, especially on weak phones and slow networks, because the browser must download and run JavaScript before showing anything.
- Weaker for SEO and social previews. Google can run JavaScript, but it adds a step, and many other crawlers and link preview tools do not run scripts.
- A large JavaScript bundle can hurt interactivity if not split carefully.

**Good fit.** Dashboards, admin tools and apps behind a login, where search visibility does not matter.

## Static site generation (SSG)

With SSG, pages are built at build time. The result is plain HTML, CSS and JavaScript files that you can serve from a CDN.

**How it feels to the user.** Pages appear quickly, since there is no waiting on a server to build them.

**Strengths**

- Very fast delivery from a CDN near the visitor.
- Low hosting cost and a small attack surface, since there is no server running code per request.
- Complete HTML for search engines and previews.
- Scales easily under traffic spikes.

**Weaknesses**

- Content is only as fresh as the last build, unless you add a refresh mechanism.
- Large sites with thousands of pages can have long build times.
- Personalized content must be added in the browser after load.

**Good fit.** Marketing sites, documentation, blogs and landing pages where content changes occasionally and is the same for every visitor.

### Keeping static pages fresh

Frameworks such as Next.js offer incremental static regeneration, where a static page is rebuilt in the background after a set time or when you trigger an update, such as when an editor publishes in a content system. This keeps most of the speed of static pages while letting content change without a full rebuild. Check your framework's documentation for current behavior and limits.

## Server-side rendering (SSR)

With SSR, a server builds the HTML each time someone requests the page, using current data, and sends it to the browser. The browser then attaches JavaScript to make it interactive, a step often called hydration.

**How it feels to the user.** Content is visible as soon as the HTML arrives, though the wait for the server's response sits before that.

**Strengths**

- Always current. Each response uses fresh data.
- Complete HTML for search engines and previews.
- Can personalize by user, location or cookie before sending.
- Keeps secrets and database access on the server.

**Weaknesses**

- Needs a running server or serverless function, which adds cost and operational work.
- The server's speed is part of the page's speed. A slow database query delays the whole page.
- Harder to cache, because responses can differ per user.
- More moving parts to monitor and scale.

**Good fit.** Pages that change constantly or depend on the user, such as a product page with live stock, search results or a personalized home page that must also be found in search.

## Comparison

| | CSR | SSG | SSR |
|---|---|---|---|
| HTML built | In the browser | At build time | On the server per request |
| First content | Slower | Fast | Fast, after server time |
| SEO | Weaker without extra work | Strong | Strong |
| Fresh data | Yes, via API calls | Only at build or refresh | Yes |
| Personalization | Yes, in the browser | Only in the browser | Yes, on the server |
| Hosting | Static files | Static files and CDN | Needs a server runtime |
| Cost to serve | Low | Lowest | Highest |

## Speed and Core Web Vitals

Rendering choice affects the metrics Google measures:

- **Largest Contentful Paint (LCP)** is how long the main content takes to appear. SSG and SSR usually do better than CSR, since the content is already in the HTML.
- **Interaction to Next Paint (INP)** measures how quickly the page responds to input. Heavy client-side JavaScript hurts it, in any mode.
- **Cumulative Layout Shift (CLS)** measures visual stability. Reserve space for images and late-loading content.

None of the three makes good scores automatic. A static page with large unoptimized images and many third-party scripts can still be slow. See [Core Web Vitals explained](/blog/core-web-vitals-explained) for how to measure and fix issues.

## SEO considerations

Search engines want to read your content. SSG and SSR give them complete HTML immediately. CSR can still be indexed by Google, which runs JavaScript, but there are downsides: indexing can be delayed, errors in scripts can hide content, and other crawlers may see only an empty page.

If public pages must rank, prefer SSG or SSR for them. For pages behind a login, SEO is irrelevant, so CSR is fine. For help with search-focused builds, see our [web development service](/services/web-development).

## Mixing the methods

Modern frameworks let you choose per page or even per component. A typical company site might use:

- **SSG** for the home page, service pages and blog posts.
- **SSR** for a search results page or a page showing live availability.
- **CSR** for a logged-in dashboard, a chat widget or a comment form.

Next.js, Nuxt, SvelteKit, Astro and Remix all support combinations like this, in different ways. See [Next.js for business websites](/blog/nextjs-for-business-websites) for one example.

## How to choose, page by page

Ask these questions for each page:

1. **Does it need to be found in search?** If yes, use SSG or SSR.
2. **Is it identical for every visitor?** If yes, SSG is the cheapest and fastest.
3. **How often does the content change?** Rarely, use SSG. On a schedule, use SSG with regeneration. Constantly or per request, use SSR.
4. **Does it depend on the logged-in user?** Use SSR or CSR, and keep private data out of cached pages.
5. **Is it interactive, like an editor or a dashboard?** CSR is fine for the interactive part.

Write the answers in a short table before development. It prevents the common mistake of rendering everything the same way.

## Hosting and cost implications

SSG output can sit on a CDN with almost no running servers, which is the cheapest to operate. SSR needs compute for each request, so cost scales with traffic and with how slow your data sources are. Caching responses at the CDN, where the content allows it, brings SSR cost down. CSR needs a host for static files plus your API. Compare options in [web app hosting options](/blog/web-app-hosting-options).

## Questions people ask

### What is the difference between SSR and CSR?

In SSR, the server builds the HTML and sends it ready to display. In CSR, the browser receives a nearly empty page and builds the content with JavaScript. SSR shows content sooner and is easier for search engines to read. CSR can feel smoother inside an app once loaded.

### Is SSG better than SSR?

For content that is the same for everyone and changes rarely, yes, because it is faster and cheaper. For pages that need current or personalized data on every request, SSR is the better fit.

### Is client-side rendering bad for SEO?

Not always, but it adds risk. Google can render JavaScript, but delays and script errors can affect indexing, and some crawlers do not run scripts. Use SSG or SSR for pages that must rank.

### Can I use all three in one site?

Yes. Most modern frameworks let you choose per page. Static for content, server-rendered for dynamic public pages and client-rendered for interactive tools is a common setup.

If you want a team to choose and implement the right rendering approach for your site, see [our web development service](/services/web-development) and tell Hicaso what the site must do.
