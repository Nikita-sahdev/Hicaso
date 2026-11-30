---
headline: Website speed optimization: a practical order of work, from images to servers
seoTitle: Website Speed Optimization: What to Fix First — Hicaso
description: A step-by-step order for speeding up a website: measure, images, fonts, scripts, caching and server time, with what to expect from each.
category: web
date: 2027-05-07
keyword: website speed optimization
---

To speed up a website, measure first, then work in this order: images, fonts, third-party scripts, your own CSS and JavaScript, caching and CDN, and finally server and database time. That order tends to give the largest visible gains for the least effort, because most slow pages are slow for avoidable reasons in the first few items.

Each step below says what to check, what to change and how to confirm it helped. You do not need to do all of it. Stop when your key pages meet the targets in [Core Web Vitals](/blog/core-web-vitals-explained).

## Step 0: measure before you change anything

Pick five to ten pages that matter: the home page, top landing pages, a product or service page, and a checkout or contact page. For each:

1. Run PageSpeed Insights and note the field data and the lab results.
2. Record a Performance trace in Chrome DevTools on a throttled mobile profile.
3. Open the Network panel and sort by size to see the heaviest files.
4. Write down the numbers: LCP, INP, CLS, total page weight, number of requests.

Without a baseline you cannot tell if a change helped. Re-run the same tests after each step, and change one thing at a time where you can.

## Step 1: images

Images are usually the largest part of a page, so start here.

- **Right size.** Never send a 3000 pixel image to a 400 pixel slot. Use `srcset` and `sizes` so the browser picks a suitable file.
- **Modern formats.** WebP and AVIF are smaller than JPEG and PNG at similar quality. Keep a fallback if you must support old browsers.
- **Compression.** Export at a sensible quality. Many images look identical at a much smaller file size.
- **Dimensions.** Add `width` and `height` to every image so the layout does not jump.
- **Lazy loading.** Add `loading="lazy"` to images below the fold. Do not lazy-load the main hero image, which should be eager and can have `fetchpriority="high"`.
- **Video.** Do not use large autoplay video backgrounds on mobile without a good reason. Load a poster image and start the video on demand.

Frameworks help here. Next.js has an image component that resizes and serves modern formats, and most CMS platforms and CDNs offer image transformation. If you are on WordPress, an image optimization plugin or host-level feature does the same work. See [WordPress vs a custom website](/blog/wordpress-vs-custom-website) for how that compares.

## Step 2: fonts

Fonts block text rendering and cause layout shifts when handled badly.

1. **Use fewer files.** Limit families, weights and styles. Variable fonts can replace several static files.
2. **Use WOFF2.** It is the compressed web font format all current browsers support.
3. **Self-host.** Hosting on your own domain avoids an extra connection to a third party.
4. **Control swapping.** Set `font-display: swap` or `optional` in `@font-face`.
5. **Preload the critical font.** One `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the main text font helps. Preloading too many hurts.
6. **Subset.** Remove glyphs for languages you do not use.

## Step 3: third-party scripts

Analytics, tag managers, chat widgets, heat maps, ad pixels, A/B tools and embedded maps often cost more than all your own code combined. Review them one by one.

- List every third-party domain in the Network panel.
- Ask who owns each and whether anyone still looks at its data. Remove the ones nobody uses.
- Load the rest with `async` or `defer`, or delay them until after the first interaction or after the page has loaded.
- Replace heavy embeds with a static preview that loads the real widget on click. A video thumbnail instead of a full video player is the classic case.
- Check what your tag manager loads. It can hide dozens of scripts.

This step often yields a bigger improvement in responsiveness than any code change you could make.

## Step 4: your own CSS and JavaScript

- **Ship less.** Remove unused libraries. Check bundle sizes with your build tool's analyzer.
- **Split by route.** Load code for a page only on that page. Modern frameworks do this by default, but verify it.
- **Minify and compress.** Serve Brotli or gzip for text files. Most hosts and CDNs support this with a setting.
- **Defer non-critical scripts.** Use `defer` so scripts do not block HTML parsing.
- **Trim CSS.** Remove unused rules, and avoid loading an entire UI framework for a few components.
- **Avoid long tasks.** Heavy work on the main thread hurts responsiveness. Move it to a web worker or split it up.

If your site renders everything in the browser, consider server rendering or static generation so content arrives in the first response. Our [React](/technologies/react) and [Next.js](/technologies/nextjs) pages cover those approaches.

## Step 5: caching and a CDN

Caching means not doing the same work twice.

1. **Browser caching.** Send `Cache-Control` headers with long lifetimes for fingerprinted assets, such as `app.4f2a1c.js`, since a changed file gets a new name.
2. **Page caching.** For pages that are the same for everyone, cache the full HTML on the server or at the CDN.
3. **CDN.** A content delivery network serves files from locations near the visitor, which reduces latency, especially for an international audience. Cloudflare, Fastly, Amazon CloudFront and similar services do this.
4. **Object and query caching.** On dynamic sites, cache expensive database results with Redis or Memcached.
5. **Revalidation.** For content that changes, use a strategy such as stale-while-revalidate or on-demand revalidation when content is published.

Be careful with cached pages that include personal data. Cache only what is safe to share, and vary or bypass the cache for logged-in users.

## Step 6: server and database time

If time to first byte is slow, the front end cannot make up for it.

- **Check hosting.** Underpowered shared hosting, or a server far from your users, shows up here. Consider moving to a better plan or region. See [web app hosting options](/blog/web-app-hosting-options).
- **Find slow queries.** Turn on your database's slow query log, add indexes where queries scan large tables, and fix N+1 query patterns in your ORM.
- **Reduce redirects.** Every redirect adds a round trip. Link directly to the final URL, and avoid chains from HTTP to HTTPS to www to a trailing slash.
- **Use HTTP/2 or HTTP/3.** Most hosts and CDNs enable them already. Confirm they do.
- **Profile the application.** Use your framework's profiler or an application performance tool to see which functions take time.

Our [cloud and DevOps service](/services/cloud-devops) is where this kind of infrastructure work lives.

## Step 7: keep it fast

Speed degrades as people add features, scripts and images.

- Set performance budgets for page weight and script size, and fail the build if they are exceeded.
- Run Lighthouse in your continuous integration pipeline on key pages.
- Add real-user monitoring so you see field data for your own visitors.
- Review third-party scripts every quarter.
- Add speed checks to your [website maintenance](/blog/website-maintenance) routine.

## Questions people ask

### What slows a website down the most?

Usually oversized images, too many third-party scripts and heavy JavaScript. Slow servers and missing caching come next. Measure your own site, since the order varies.

### Will a faster website rank higher?

Speed is one of many ranking signals and rarely the deciding one. It does improve user experience and often conversion, which makes it worth doing regardless.

### Do I need a CDN?

For a site with visitors across regions, yes, it helps a lot. For a local site on a good host, the gain is smaller, but many CDNs have free plans and are easy to add.

### How fast should my site be?

Aim to pass Core Web Vitals on real devices: LCP in 2.5 seconds or less, INP in 200 milliseconds or less and CLS of 0.1 or less. Beyond that, compare yourself with competitors for the same visitors.

If you want an audit and a fix list for your own site, Hicaso offers [web development](/services/web-development) that includes performance work.
