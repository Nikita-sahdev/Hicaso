---
headline: App store optimization basics: names, keywords, screenshots and ratings
seoTitle: App Store Optimization Basics for Founders — Hicaso
description: Learn the basics of app store optimization: how to choose names and keywords, design screenshots, earn ratings and test listing changes.
category: mobile
date: 2027-06-23
keyword: app store optimization
---

App store optimization, or ASO, is the work of making your app easier to find in the App Store and Google Play and more likely to be installed once someone sees it. The levers are the name and keywords, the icon and screenshots, the description, and ratings and reviews. You improve them by changing one thing at a time and measuring what happens.

This guide covers the basics for both stores, what differs between them, and how to test listing changes without guessing.

## How store search works

People find apps in three ways: searching for a term, browsing charts and editorial lists, and following a link from a website, ad or friend. ASO mostly affects the first one, and it shapes whether visitors from the other two install.

Two kinds of signals matter:

- **Relevance.** Does your listing text match what the person searched?
- **Quality signals.** Installs, retention, ratings, crash rates and how often people tap and install after seeing the listing.

Neither store publishes its exact ranking formula, so treat any claim of a secret trick with suspicion. What is reliable is that accurate, specific listings that people install and keep tend to do better.

## The two stores handle text differently

| Field | Apple App Store | Google Play |
|---|---|---|
| Name | App name, with a character limit | Title, with a character limit |
| Secondary line | Subtitle | Short description |
| Hidden keywords | A keyword field, not shown to users | None |
| Long text | Description, mostly not used for search ranking | Full description, which is indexed for search |

This difference changes how you write. On iOS, put important terms in the name, subtitle and keyword field, and write the description for conversion. On Google Play, the full description counts for search, so use natural phrasing that includes the terms people use. Check each store's help pages for the current character limits, since they have changed before.

## Choose the name and subtitle

Your name is your strongest search signal and the first thing people read.

1. Keep the brand name first so people can find you by name.
2. Add a short, accurate descriptor of what the app does, such as the main job, after the brand.
3. Avoid stuffing. Both stores can reject or demote listings that cram in unrelated terms or other companies' brand names.
4. Check that the name is free on the store and as a domain and social handle.

The iOS subtitle and the Play short description are the place for your second most important phrase. Write them as a promise a person would understand in a glance, not a list of keywords.

## Research keywords

A keyword is a phrase someone might type to find an app like yours. A practical way to build the list:

1. Write the jobs your app does, in your users' words, not your product jargon.
2. Look at store search suggestions as you type those phrases. Autocomplete shows what people search.
3. Read the listings and reviews of similar apps to see the language users use.
4. Use an ASO tool for volume and difficulty estimates, if you have one. Treat the numbers as rough, since each tool estimates differently.
5. Choose terms that fit your app honestly. Ranking for a term that does not describe the app gets installs that churn.

Prefer specific multi-word phrases over broad single words that large apps dominate. On iOS, do not repeat a word across the name, subtitle and keyword field, since repeating does not add weight and wastes the limited space. Separate keywords with commas and without spaces, following Apple's instructions.

## Icon

The icon is your smallest ad. Make it simple, legible at small sizes, and distinct from neighbors in search results. A single shape and color usually beats a detailed illustration. Avoid text that cannot be read at thumbnail size. Test a few candidates on real people or through store experiments.

## Screenshots and preview video

Most visitors decide from the first few screenshots without reading the description.

- **Lead with the main benefit.** The first screenshot should show the core job of the app.
- **Use short captions.** One line each, in plain words, large enough to read on a phone.
- **Show the real app.** Misleading images break store rules and cause bad reviews.
- **Tell a sequence.** Order the screens so they walk through a flow, such as find, choose, pay, track.
- **Localize.** If you serve more than one language, translate the captions and, where useful, the screens.
- **Include required sizes** for each device class you support, listed in the store consoles.

A short preview video can help for apps where motion explains the product, such as a game or a creative tool. Keep the first seconds clear, since many people do not watch to the end.

## Description

On the App Store the description is for persuasion, not ranking. Open with what the app does and for whom, list the main features in short paragraphs or bullets, and finish with trust details such as support contact and privacy.

On Google Play, write the same persuasive text, but include the phrases people search for naturally in the first lines and in headings. Do not repeat terms awkwardly. Reviewers and users notice, and the stores penalize spam.

## Ratings and reviews

Ratings affect both ranking and whether someone installs.

- **Ask at the right time.** Use the platform's built-in review prompt, StoreKit on iOS and the In-App Review API on Android, after a moment of success, such as a completed task. Never ask on first launch or during a failure.
- **Do not offer rewards for ratings.** Both stores forbid it.
- **Answer reviews.** Replying to complaints, especially those about bugs you have fixed, often leads users to update their rating. Developer responses are visible to everyone browsing the listing.
- **Fix the causes.** Group recent negative reviews by theme, and treat the top theme as a product bug, not a marketing problem.

## Test changes

ASO works best as a series of small experiments.

- **Google Play store listing experiments** let you test variants of the icon, screenshots, feature graphic and descriptions on a share of visitors.
- **App Store product page optimization** lets you test alternative icons, screenshots and previews through Apple's tools.
- **Custom product pages** on Apple and **custom store listings** on Google let you show different pages to different audiences, for example for different ad campaigns.

Rules for testing:

1. Change one element at a time.
2. Run the test long enough to get a clear result, and do not stop at the first sign.
3. Record what you changed and when, so you can explain later movements.
4. Do not judge a keyword change in a few days. Rankings move slowly.

## Measure the right things

Both consoles show impressions, product page views, installs and the conversion rate between them. Read them as a funnel:

- **Low impressions** means a discovery problem. Revisit name, keywords and category.
- **Good impressions, low page views** points to icon, name or rating problems.
- **Good page views, low installs** points to screenshots, description, reviews or price.
- **Installs but poor retention** is a product problem, not an ASO problem. Do not buy your way around it.

Quality signals such as crashes and uninstalls also affect your visibility, which links ASO to release quality. See our [mobile app testing strategy](/blog/mobile-app-testing-strategy) for ways to keep builds stable.

## A simple monthly routine

1. Review store console numbers and reviews.
2. Pick one hypothesis, for example a clearer first screenshot.
3. Run it as an experiment.
4. Keep what works, then move to the next element.

Update the listing when you ship a significant feature, so the new capabilities appear in search and in your pitch. Our guides to [publishing on the App Store](/blog/publish-an-app-to-the-app-store) and [publishing on Google Play](/blog/publish-an-app-on-google-play) cover where each field lives.

## Questions people ask

### Is ASO the same as SEO?

They share ideas, such as relevance and quality signals, but they work in different systems. Store search looks at your listing and in-store behavior, while web SEO looks at pages and links.

### How often should I change my keywords?

Not constantly. Make a change, give it a few weeks to settle, and judge it against your records. Review the list when you add features or your market language changes.

### Do I need paid tools for ASO?

No, you can start with the store consoles and autocomplete suggestions. Paid tools help with larger keyword lists and tracking competitors, but they estimate, so verify against your own data.

### Do ratings matter more than keywords?

They do different jobs. Keywords help you appear, and ratings help people choose you once they see you. A weak rating can waste the visibility that good keywords earn.

If you want a team to build the app and prepare its store presence, see [our mobile app development service](/services/mobile-app-development) and contact Hicaso.
