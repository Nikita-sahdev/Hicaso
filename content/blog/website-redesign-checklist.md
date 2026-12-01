---
headline: Website redesign checklist: how to redesign without losing traffic
seoTitle: Website Redesign Checklist: Keep Your Traffic — Hicaso
description: A step-by-step website redesign checklist: inventory your pages, map redirects, protect content, keep tracking and verify the launch.
category: web
date: 2027-11-01
keyword: website redesign
---

A website redesign loses traffic when old URLs stop working, strong pages get rewritten without thought, or tracking breaks at launch. To avoid that, inventory what you have, decide what stays, map every old URL to a new one, and verify on launch day.

The checklist below follows that order. Visual design is only one part of it.

## 1. Decide why you are redesigning

Write the goal down in one sentence, such as "make the site work on phones," "raise the number of quote requests," or "move off an old CMS." A goal gives you a way to judge decisions later and a way to tell whether the redesign worked.

Also decide what you will not change. A redesign that changes the look, the structure, the URLs, the copy and the platform at once is hard to debug if traffic drops. Where you can, change fewer things.

## 2. Take a baseline before you touch anything

You cannot say whether the new site is better without a before picture. Save:

- Organic traffic, leads and key events from your analytics for the last year.
- Search Console data: queries, pages, clicks and impressions.
- A full crawl of the current site, exported with URL, status code, title, meta description, headings and canonical tag.
- Page speed results for your main templates.
- Screenshots of important pages.

Export these as files, not only dashboards, so they stay available later.

## 3. Inventory and sort every page

From the crawl, list every URL and sort it into one of four groups:

| Decision | Meaning |
|---|---|
| Keep | Page stays, possibly with small edits. |
| Improve | Page stays at the same URL, with better content or design. |
| Merge | Several weak pages become one stronger page. |
| Remove | Page has no value, traffic or links. |

Use traffic, backlinks and leads to decide. Pages that bring organic visits or have links from other sites deserve care. A page that nobody visits and nobody links to can usually go.

## 4. Protect the content that works

Pages that rank rarely rank by accident. Before rewriting them:

- Keep the main heading, the topic and the key sections that match what people search for.
- Keep the URL unless there is a clear reason to change it.
- Keep important internal links pointing to them.
- Improve rather than replace: add missing answers, update facts and fix thin sections.

If the redesign adds new templates, check that titles, descriptions and headings are still unique and descriptive on every page, not left as placeholders.

## 5. Plan the URL structure and redirects

If a URL changes, the old one must send visitors and search engines to the new one with a permanent redirect (HTTP 301 or 308).

1. Build a spreadsheet with columns: old URL, new URL, status.
2. Map every old URL that had traffic, links or leads to the most relevant new page, not simply the home page.
3. Avoid redirect chains, where A goes to B and B goes to C. Point A straight to C.
4. Include URLs with parameters or trailing-slash variants if they were indexed.
5. Test the whole list against the staging site before launch.
6. Keep the redirects in place for a long time. Treat them as permanent.

Pages you removed should return a proper 404 or 410 status, or redirect to a genuinely related page, not to an unrelated one.

## 6. Build and review on staging

While the new site is in progress:

- Block staging from search engines, with a password or a noindex rule, and write the removal of that block into the launch checklist.
- Check each template on phone, tablet and desktop.
- Test forms, search, filters and any third-party embeds.
- Review accessibility: contrast, keyboard navigation, labels on form fields and alt text on images. See [web accessibility and WCAG basics](/blog/web-accessibility-wcag-basics).
- Check performance with real images and scripts, not placeholder content.
- Confirm structured data, canonical tags, the sitemap and robots.txt are generated correctly.

If the redesign includes a platform change, read about the technical side in [technical SEO for developers](/blog/technical-seo-for-developers).

## 7. Keep tracking working

Redesigns often break analytics silently. Before launch:

- Install your analytics and tag manager on the new site and confirm key events fire, such as form submissions and phone-number clicks.
- Check that consent handling still works. See [cookie consent and analytics](/blog/cookie-consent-and-analytics).
- Confirm your Search Console property covers the site, and that your ads and email links still point to live pages.

If you use Google Analytics 4, our [GA4 setup guide](/blog/ga4-setup-for-a-business-website) lists the pieces to recheck.

## 8. Launch checks

On launch day, in this order:

1. Remove the noindex rule or password from the live site.
2. Deploy the redirect map and test a sample of old URLs with a crawler or a command-line tool.
3. Submit the new sitemap in Search Console.
4. Crawl the live site and look for 404s, redirect chains and missing titles.
5. Click through the top conversion paths yourself.
6. Check the site over HTTPS, with no mixed-content warnings.
7. Confirm key events are arriving in analytics.

Launch at a time when your team is available to fix problems, not on a Friday evening.

## 9. Monitor for the first weeks

Search engines need time to recrawl and reassess a site, so small movements in rankings after launch are normal. Watch for:

- Crawl errors and "Not found" pages in Search Console.
- Pages that dropped out of the index.
- Drops in clicks on specific pages, which point to a content or redirect problem.
- Conversion rates on key forms.

Compare against your baseline weekly. Fix broken redirects quickly, and update content on pages that lost ground. If you used the redesign to change several things at once, work through them one at a time.

## Who does what

A redesign involves design, content, development and search. If one of those is missing, the gap shows up after launch. Our [web development](/services/web-development) and [UI and UX design](/services/ui-ux-design) services are built to work together, and a redesign is a good moment to look at structure as well as visuals. For how cost builds up, see [website design cost factors](/blog/website-design-cost-factors).

## Questions people ask

### Will a redesign hurt my SEO?

It can if URLs, content or tracking change carelessly. With a full URL map, 301 redirects, preserved content and checks after launch, most sites can redesign without lasting damage. Small short-term movement is normal.

### Should I keep my old URLs?

Keep them where you can. If a URL must change, redirect the old one to the closest new page with a permanent redirect.

### How long does a redesign take?

It depends on the number of pages, templates, features and approvals. Content and review cycles often take longer than the build, so plan them from the start.

### Should I redesign and change platform together?

It is riskier, because a drop in traffic could come from either change. If you must do both, be extra careful with the baseline and redirects.

If you are planning a redesign and want it handled end to end, Hicaso can help through our [web development service](/services/web-development).
