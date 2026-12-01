---
headline: Core Web Vitals explained: LCP, INP and CLS, and how to fix them
seoTitle: Core Web Vitals Explained: LCP, INP, CLS — Hicaso
description: What Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift measure, how to check them, and fixes that move each one.
category: web
date: 2027-04-28
keyword: core web vitals
---

Core Web Vitals are three measurements Google uses to describe how a page feels to a real visitor: how quickly the main content appears (Largest Contentful Paint, LCP), how quickly the page responds when someone interacts (Interaction to Next Paint, INP), and how much the layout jumps around while loading (Cumulative Layout Shift, CLS).

Each has a published threshold for "good". Your job is to find which of the three fails on your important pages, then fix that one first, since each has different causes.

## The three metrics and their targets

| Metric | What it measures | Good |
|---|---|---|
| LCP | Time until the largest visible element, often a hero image or heading, is rendered | 2.5 seconds or less |
| INP | Delay between a user's interaction and the next visual update, across the visit | 200 milliseconds or less |
| CLS | How much visible content shifts unexpectedly | 0.1 or less |

A page passes when the 75th percentile of real visits meets the "good" threshold. That means the slower end of your visitors matters, not just the average. Confirm the current thresholds in Google's documentation at [web.dev](https://web.dev/articles/vitals), since Google can adjust them.

INP replaced the older First Input Delay metric. First Input Delay only looked at the first interaction, while INP considers interactions across the whole visit, which makes it harder to pass on script-heavy pages.

## Lab data and field data

You will see two kinds of numbers, and they often disagree.

- **Field data** comes from real users. The Chrome User Experience Report (CrUX) collects it, and it feeds the Core Web Vitals report in Search Console and the top section of PageSpeed Insights. This is what Google evaluates.
- **Lab data** comes from a simulated test, such as Lighthouse in Chrome DevTools. It is repeatable and good for debugging, but it uses one device and network profile and does not measure INP from real interactions.

Use field data to decide whether you have a problem and which pages. Use lab data to find the cause and test the fix. If your site has too little traffic for field data, rely on lab tests and add your own real-user monitoring using the `web-vitals` JavaScript library from the Chrome team.

## How to find the problem

1. Open Search Console and look at the Core Web Vitals report. It groups URLs with similar problems.
2. Run a representative URL from each group through PageSpeed Insights. Check the field section first.
3. In Chrome DevTools, open the Performance panel and record a load. It marks LCP and layout shifts on the timeline.
4. For INP, record while you click, type and open menus, then look for long tasks near those moments.

Test on a mid-range phone with a throttled connection if you can. Developers' laptops hide most of these problems.

## Fixing LCP

LCP is a story with four parts: the server responds, the browser finds the main resource, downloads it, and renders it. Find out which part is slow.

1. **Slow server response.** Check time to first byte. Cache pages at a CDN, reduce database work, and avoid long redirect chains.
2. **Late discovery.** If the hero image is set in CSS or injected by JavaScript, the browser finds it late. Put it in the HTML as an `<img>` and add `fetchpriority="high"` to the LCP image. Never lazy-load it.
3. **Heavy resource.** Serve properly sized images in modern formats such as WebP or AVIF, with `srcset` and `sizes` so phones do not download desktop images.
4. **Render-blocking CSS and JavaScript.** Inline the small amount of critical CSS, defer the rest, and load non-essential scripts with `defer` or after interaction.
5. **Client-side rendering.** If the page is a blank shell until JavaScript runs, the LCP element appears late. Server rendering or static generation puts content in the first HTML response.

Web fonts can also delay text that is the LCP element. Use `font-display: swap` or `optional`, preload the one or two fonts that matter, and subset them.

## Fixing INP

INP is mostly a JavaScript problem. The browser has one main thread, and while it runs a long task it cannot respond to a click.

1. **Find long tasks.** In the DevTools Performance panel, tasks over 50 milliseconds are flagged. Check what was running when a click was slow.
2. **Ship less JavaScript.** Remove unused libraries, split bundles by route, and load heavy widgets, such as chat, maps and video players, only when needed.
3. **Break up work.** Split big loops into chunks and yield to the main thread between them, for example with `scheduler.yield()` where supported or `setTimeout` as a fallback.
4. **Do less in handlers.** Respond to the click with a visible change first, then do the expensive work afterward.
5. **Tame third-party scripts.** Tag managers, analytics, A/B tools and ad scripts are common causes. Audit each, and load it late or drop it.
6. **Reduce rendering cost.** In React, avoid re-rendering large trees on every keystroke. Measure with the React DevTools profiler before reaching for memoization. See our [React technology page](/technologies/react) for the stack we work with.

## Fixing CLS

Layout shift happens when something changes size or position after the user has started reading.

- **Images and video without dimensions.** Set `width` and `height` attributes, or use the CSS `aspect-ratio` property, so the browser reserves the space.
- **Ads, embeds and iframes.** Reserve a fixed slot with a minimum height.
- **Injected banners.** Cookie notices and promo bars that push content down cause shifts. Overlay them, or reserve space.
- **Web fonts.** A fallback font with different metrics causes text to reflow on swap. Use `size-adjust` and related font-metric overrides, or choose a similar fallback.
- **Late-loading content above existing content.** Add new items below the fold or in reserved containers.

A shift that follows a user's click, such as expanding an accordion, does not count against CLS, so animate those on purpose.

## Where this fits with the rest of your site

Core Web Vitals are a small part of Google's ranking signals. Relevant, useful content still matters most, so do not chase a perfect score at the cost of the page itself. That said, the same fixes make a site nicer to use and help conversion, and they are worth doing on key landing pages.

For a full order of work, from images to caching, read our guide to [website speed optimization](/blog/website-speed-optimization). If you are choosing a stack with speed in mind, [Next.js for business websites](/blog/nextjs-for-business-websites) covers rendering options.

Track results over time. Field data updates over a rolling window, so a fix can take weeks to show in Search Console. Re-test with lab tools straight away to confirm the change worked, then watch the field report.

## Questions people ask

### Do Core Web Vitals affect Google rankings?

They are part of Google's page experience signals, but they are one factor among many. A page with strong, relevant content can rank without perfect scores. Treat the metrics as a way to improve user experience and remove clear problems.

### What replaced First Input Delay?

Interaction to Next Paint replaced First Input Delay as a Core Web Vital. It looks at the responsiveness of all interactions during a visit, not only the first one.

### Why does Lighthouse show a different score than Search Console?

Lighthouse runs a single simulated test, while Search Console reports real visits aggregated by Chrome users. Differences in device, network and behavior produce different numbers. Use field data to judge status and lab data to debug.

### How long until a fix shows in Search Console?

Field data covers a rolling period of real visits, so improvements appear gradually over weeks. Confirm the fix with a lab test first, then watch the report.

If you would like help auditing and fixing performance on a real site, see our [web development service](/services/web-development) and talk to Hicaso.
