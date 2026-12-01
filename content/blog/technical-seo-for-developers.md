---
headline: Technical SEO for developers: crawlability, rendering, canonicals and structured data
seoTitle: Technical SEO for Developers: A Checklist — Hicaso
description: A developer's checklist for technical SEO: crawling, indexing, rendering, canonicals, sitemaps, redirects, structured data and how to verify each.
category: web
date: 2027-05-17
keyword: technical seo
---

Technical SEO is the work of making sure search engines can find, render and understand your pages, and that each piece of content is reachable at one clear URL. For developers it comes down to a short list: let the right pages be crawled, return correct status codes, render content without depending on fragile client-side tricks, declare canonical URLs, publish a sitemap, redirect properly and add structured data where it fits.

None of this replaces useful content. It removes the technical reasons good content fails to appear in search.

## How search engines process a page

Google and other engines work in stages, and problems can happen at each one.

1. **Discovery.** The crawler finds URLs through links, sitemaps and past crawls.
2. **Crawling.** It requests the URL, subject to your `robots.txt` and server responses.
3. **Rendering.** For JavaScript-driven pages, Google renders the page in a headless browser to see the final content.
4. **Indexing.** It decides whether to store the page and which URL represents it.
5. **Ranking.** It orders indexed pages for a query.

Technical SEO lives in steps one to four. If a page is not indexed, check these before you touch the copy.

## Crawlability

### robots.txt

`robots.txt` at the site root tells crawlers which paths they may request. It controls crawling, not indexing. A URL blocked in `robots.txt` can still appear in results if other sites link to it, and the crawler cannot see a `noindex` tag on a page it is not allowed to fetch.

```
User-agent: *
Disallow: /admin/
Sitemap: https://example.com/sitemap.xml
```

Do not block CSS, JavaScript or image folders that pages need for rendering. Check for staging rules left in production: a `Disallow: /` copied from a test site is a classic launch mistake.

### Status codes

Return the status that matches reality.

- `200` for pages that exist.
- `301` for permanent moves and `302` or `307` for temporary ones.
- `404` or `410` for pages that are gone.
- `5xx` only for real server errors, since repeated errors reduce crawling.

Beware of "soft 404s," where a missing page returns `200` with a "not found" message. Search engines treat it as a low-quality page. Return a real `404`.

### Internal links

Crawlers follow `<a href>` links. Navigation that relies on click handlers or buttons without a real URL may not be followed. Make every important page reachable through standard links, and keep key pages within a few clicks of the home page.

## Rendering JavaScript sites

Google can render JavaScript, but it is slower and less predictable than reading HTML. Other crawlers, including many AI crawlers and social media preview bots, may not run JavaScript at all.

The safe approach is to send meaningful content in the initial HTML.

- **Static generation or server-side rendering** sends complete HTML. Frameworks like Next.js support both, so check our [Next.js page](/technologies/nextjs) and [Next.js for business websites](/blog/nextjs-for-business-websites).
- **Client-side rendering** sends a shell and builds content in the browser. It works for logged-in app screens, but is risky for pages you want indexed.

To check, view the page source, not the Elements panel, and search for your main heading and text. If they are missing from the source, the page depends on rendering. Use the URL Inspection tool in Search Console to see the rendered HTML Google actually gets.

Other rendering pitfalls:

- Content that loads only after a click or scroll event.
- Links built with JavaScript and no `href`.
- Meta tags or canonical tags changed only on the client.
- Lazy-loaded main content that never triggers for a crawler.

## Canonical URLs and duplicates

The same content often lives at more than one URL: with and without `www`, with trailing slashes, with tracking parameters, filtered views, or printer versions. Search engines choose one to index, and you want to guide that choice.

- Add `<link rel="canonical" href="https://example.com/page">` in the `<head>` of every indexable page, pointing to the preferred URL. A self-referencing canonical is normal.
- Redirect the variants you do not want, such as HTTP to HTTPS and non-www to www, with `301`.
- Be consistent in internal links, sitemaps and canonicals.
- Do not canonicalize paginated pages all to page one. Each page in a series normally canonicalizes to itself.

A canonical tag is a hint, not a command. Conflicting signals, such as a canonical to one URL and a sitemap listing another, make the engine choose for you.

## Sitemaps

An XML sitemap lists the URLs you want indexed, with optional last-modified dates.

- Include only canonical, indexable `200` URLs.
- Keep each file within the protocol's limits, and use a sitemap index for large sites.
- Generate it automatically from your content so it never goes stale. Most frameworks and CMS platforms have a plugin or route for this.
- Reference it in `robots.txt` and submit it in Search Console.

A sitemap helps discovery, but it does not force indexing.

## Redirects and migrations

Whenever a URL changes, redirect the old one to its closest equivalent.

1. Make a full list of old URLs before the change.
2. Map each to a new URL, not just to the home page.
3. Use `301` for permanent moves.
4. Avoid chains. Point the old URL straight to the final one.
5. Test the whole list after launch and watch Search Console for crawl errors.

This is the part of a redesign where traffic is most often lost. See our [website redesign checklist](/blog/website-redesign-checklist) for the full process.

## Meta tags and indexing directives

- **Title and meta description.** Unique per page, written for people. Titles are a ranking input, and descriptions affect click-through.
- **`robots` meta tag.** Use `noindex` for pages that should not appear in results, such as internal search results and thank-you pages. Do not combine it with a `robots.txt` block, or the crawler never sees it.
- **Headings.** One clear `<h1>` and logical subheadings help both users and engines.
- **Image alt text.** Describe the image, which also helps accessibility.
- **`hreflang`.** For multilingual sites, declare language and region variants, with reciprocal tags.
- **Open Graph and social tags.** These control how links preview when shared.

## Structured data

Structured data gives search engines explicit information about a page, usually as JSON-LD from schema.org vocabulary.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Technical SEO for developers",
  "datePublished": "2027-05-17"
}
</script>
```

Common types include `Article`, `Organization`, `BreadcrumbList`, `Product` and `FAQPage`. Google supports a limited set for rich results, and its eligibility rules change, so check Google's structured data documentation for the type you plan to use. Markup must describe content visible on the page. Validate it with Google's Rich Results Test and the Schema Markup Validator.

## Performance and mobile

Google indexes the mobile version of your site, so the mobile page must contain the same primary content and links as desktop. Speed matters too: see [Core Web Vitals explained](/blog/core-web-vitals-explained) and [website speed optimization](/blog/website-speed-optimization).

Serve everything over HTTPS, and avoid intrusive interstitials that cover content.

## Tools to verify your work

- **Search Console:** the Pages report for indexing status, URL Inspection for rendered HTML, and the Sitemaps report.
- **Crawlers:** a desktop crawler such as Screaming Frog, or your own script, to find broken links, redirect chains and missing tags.
- **Server logs:** show what crawlers actually request and how your server responds.
- **Browser DevTools and `curl -I`:** check headers and status codes directly.

Run a crawl after every major release, and add checks for titles, canonicals and status codes to your tests so regressions fail the build.

## Questions people ask

### What is the difference between crawling and indexing?

Crawling is a bot requesting your page. Indexing is the engine deciding to store it and make it eligible for results. A page can be crawled and not indexed, for example when it is a duplicate or judged low quality.

### Does Google index JavaScript content?

Google renders JavaScript and can index the result, but rendering is queued and can fail. Sending content in the initial HTML is more reliable, and other crawlers may not render at all.

### Should every page have a canonical tag?

Yes, as a rule. A self-referencing canonical on indexable pages helps resolve duplicates caused by parameters and variants.

### Do I need structured data to rank?

No. It does not directly raise rankings, but it can make results richer and clarify what a page is. Add it where it matches visible content.

If you want a developer-led audit or a site built with these basics in place, see Hicaso's [web development service](/services/web-development).
