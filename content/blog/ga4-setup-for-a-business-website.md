---
headline: GA4 setup for a business website: property, key events and Search Console
seoTitle: GA4 Setup for a Business Website: Step by Step — Hicaso
description: Set up Google Analytics 4 for a business website: create the property and stream, mark key events, handle consent and link Search Console.
category: web
date: 2027-11-29
keyword: ga4 setup
---

To set up GA4 for a business website, create a property, add a web data stream, install the tag with Google Tag Manager or the site's code, mark your important actions as key events, and link Search Console. Then test with DebugView before you trust any report.

The steps below are in the order that avoids rework. Google changes the interface from time to time, so use the labels here as a guide and check the current Analytics Help pages if a menu has moved.

## Before you start

Decide three things first.

1. **What counts as success.** For a business site it is usually a form submission, a phone call click, a booking or a purchase. Write the list down.
2. **Who owns the account.** Create the Google Analytics account under a company login, not a freelancer's personal account, so access does not walk away with them.
3. **Whether you need consent.** If you have visitors in the EU or UK, plan the consent banner at the same time. See [cookie consent and analytics](/blog/cookie-consent-and-analytics).

## Step 1: create the account and property

In Google Analytics, create an account for your organization, then a property for the website. A property holds the data for one site or app. Set the reporting time zone and currency correctly, because changing them later affects how historical data is shown.

Use one property for your site and a separate one for a very different product. If you run staging and production, use different data streams or properties so test traffic does not pollute real numbers.

## Step 2: add a web data stream

A data stream is the source of data. Choose Web, enter your site URL and name the stream. GA4 gives you a Measurement ID that starts with `G-`.

Leave Enhanced measurement turned on to begin with. It records page views, scrolls, outbound clicks, site search, file downloads and some video engagement without extra code. Open its settings and turn off anything you do not want.

## Step 3: install the tag

You have two main options.

- **Google Tag Manager (recommended for most business sites).** Create a GTM container, add a Google tag with your Measurement ID, and fire it on all pages. Marketing can then add events without a developer release.
- **The gtag.js snippet directly.** Paste the snippet in the head of every page. This is fine for a small site with few events.

For a custom or [Next.js](/technologies/nextjs) site, load the tag through the framework's script handling so it does not block rendering, and trigger page views on client-side navigation, because single-page navigation does not reload the page by itself.

Install the tag once. Having both GTM and a hard-coded snippet sends every event twice, which is a common setup error.

## Step 4: check that data arrives

Open the Realtime report and visit your site in another tab. You should see yourself appear. For more detail, use DebugView: enable debug mode through the GA Debugger browser extension or Tag Manager's preview mode, then watch events arrive one by one with their parameters.

Test on a phone and in a private window as well.

## Step 5: set up key events

GA4 calls important actions key events (earlier they were named conversions). Any event can be marked as a key event in the Admin area.

For a lead-generation site, typical events are:

- `generate_lead` when a contact or quote form is successfully submitted.
- A custom event such as `phone_click` when someone taps a phone link.
- `book_appointment` or a similar custom name for bookings.

For a store, use the recommended ecommerce events such as `view_item`, `add_to_cart`, `begin_checkout` and `purchase`, with item details and value in the parameters. Google's documentation lists the exact names and parameters.

Two tips:

1. Fire the lead event on the success state (the thank-you message or page), not on the button click, or you will count failed submissions.
2. Keep event names consistent and lowercase with underscores, and keep a document listing them.

## Step 6: handle consent and privacy

Do not send analytics data before consent where the law requires it. Use Consent Mode or your tag manager's consent settings, with a default of denied until the visitor chooses. Also:

- Avoid sending personal data such as emails or names as event parameters. Google's terms prohibit it.
- Link your privacy policy and describe analytics in it.
- Review the data retention setting in Admin and choose the period that fits your needs and your policy.

## Step 7: filter out your own traffic

Your team's visits distort small-site numbers. In Admin, define internal traffic by IP address, and activate the internal traffic data filter after testing it, since the filter starts in a testing state. If your team has dynamic IPs, use a different method, such as a cookie set in a tag manager variable.

## Step 8: link Search Console

Linking Search Console adds search queries, landing pages and impressions to GA4 reports. In Admin, under product links, choose Search Console links and select your verified site and the data stream. You need access to both the Analytics property and the Search Console property.

This helps you connect what people searched for with what they did on the site. Search Console data is still reported in its own tool, and the two will not match exactly.

## Step 9: link Google Ads, if you advertise

If you run ads, link your Google Ads account in Admin so you can import key events as conversions and build audiences. Check the current options in the Google Ads help pages, because attribution and consent requirements have been changing.

## Step 10: build the reports you will actually read

The standard reports are broad. Make them useful for your business:

- Mark your key events and view them in Reports and Explore.
- Look at landing pages by organic traffic and key event rate.
- Use Explorations to build a simple funnel for your main journey, for example product page, cart, checkout, purchase.
- Keep a short monthly review with the same four or five questions each time.

If you replace your site, re-verify all events at launch. Our [website redesign checklist](/blog/website-redesign-checklist) covers what to check.

## Common mistakes

- Two tags installed, so every event is duplicated.
- Key events firing on clicks, not successful submissions.
- No internal traffic filter.
- Staging site sending data to the production property.
- Consent banner shown, but tags firing anyway.
- Nobody owns the setup or documents event names.

## Questions people ask

### Is GA4 free?

There is a free version of Google Analytics 4 that covers most small and mid-size business needs. A paid tier exists for large organizations. Check Google's current plan page for limits.

### What is the difference between an event and a key event?

An event is any recorded interaction, such as a page view or a click. A key event is an event you mark as important to your business, so it is highlighted in reports and can be used for ads.

### How long until I see data?

Realtime and DebugView show activity within seconds. Standard reports can take hours to fill in, so do not judge the setup on the first day.

### Do I need a developer to set up GA4?

Not for a basic setup with Tag Manager. You need a developer if you want ecommerce events with item data, events in a single-page app or server-side tracking.

If you would like the tracking built alongside a new site, see Hicaso's [web development service](/services/web-development).
