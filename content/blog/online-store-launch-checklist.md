---
headline: Online store launch checklist: what your ecommerce website needs first
seoTitle: Ecommerce Website Checklist Before Launch — Hicaso
description: A pre-launch ecommerce website checklist covering products, payments, tax, shipping, legal pages, testing and tracking, in the order to do them.
category: web
date: 2027-10-15
keyword: ecommerce website checklist
---

Before an online store goes live, check six areas: product data, payments, tax, shipping, legal pages, and testing with real orders. Tracking, redirects and a plan for launch day come after those.

The list below is in the order that avoids rework. Payments and tax decisions affect your checkout, so settle them before you polish pages.

## 1. Products and content

Most launch delays come from product data, not code.

- Every product has a clear title, a description written for the buyer, at least one good photo, and a price.
- Variants (size, color) have their own stock levels and, where needed, their own images and SKUs.
- Categories and filters match how people search, not how your warehouse is organized.
- Each product and category page has a unique title and meta description.
- Product images are compressed and have alt text that describes the item.
- Out-of-stock behavior is decided: hide the product, show "sold out", or offer a back-in-stock email.

Load a realistic number of products into staging early. A catalog of five test items hides slow listing pages and broken filters.

## 2. Payments

Pick a payment gateway that supports your country and your customers' preferred methods, such as cards, wallets, UPI, bank debit or buy-now-pay-later. Then check:

1. Business verification with the gateway is complete. This can take days and is a common blocker.
2. You tested in the gateway's test mode with success, failure and "needs authentication" cases.
3. Your store listens to payment webhooks, not only the redirect after checkout. A customer can pay and then close the tab, and only the webhook tells you the payment succeeded. See [webhooks explained](/blog/webhooks-explained).
4. Refunds and partial refunds work from your admin.
5. Card details never touch your own server. Use the gateway's hosted fields or hosted checkout.
6. You switched from test keys to live keys, and you made one small real purchase to prove it.

## 3. Tax

Tax rules depend on where you sell from, where customers are and what you sell. This is a place to involve an accountant instead of guessing.

- Decide whether prices are shown with or without tax. In many places consumers expect tax-inclusive prices; check the rules for each market you sell to.
- Configure tax rates or an automated tax service, and confirm the invoice shows the tax lines the law requires.
- If you sell internationally, find out when you must register for VAT, GST or US sales tax in other regions. Thresholds and rules change, so confirm them with the relevant tax authority or an advisor.
- Check how customs duties are handled for cross-border orders: charged at checkout or collected on delivery.

## 4. Shipping and fulfillment

- Define shipping zones, methods and rates, including free-shipping thresholds if you offer them.
- Confirm packaging dimensions and weights are set per product if your carrier rates depend on them.
- Connect your carrier or shipping aggregator and print a test label.
- Write down your processing time and delivery estimates, and show them on product and checkout pages.
- Set up shipping and delivery emails with tracking links.
- Decide your returns process: who pays, how long the window is, and where returns go.

## 5. Legal and trust pages

Every store needs these before taking money:

- **Privacy policy** describing what data you collect, why, who processes it and how to contact you.
- **Terms and conditions** covering orders, pricing errors, liability and governing law.
- **Returns and refund policy** in plain language.
- **Shipping policy.**
- **Contact page** with a real email address, and a business address where the law requires one.
- **Cookie consent**, if you use analytics or advertising tags. See [cookie consent and analytics](/blog/cookie-consent-and-analytics).

Consumer protection rules differ by country. Within the EU, for example, distance-selling rules generally give consumers a withdrawal period, and the UK has similar rules. Have the wording reviewed by someone qualified in the markets you sell to.

## 6. Testing

Test the shop the way a stranger would, on a phone first.

1. Add a product to the cart, change quantity, remove it, add it again.
2. Apply a valid discount code and an invalid one.
3. Check out as a guest and as a new account.
4. Pay with a card that succeeds, one that fails, and one that asks for extra authentication.
5. Confirm the order appears in the admin, stock decreases, and the customer email arrives and is not in spam.
6. Cancel and refund the order.
7. Try slow mobile connections, a small screen and a common browser on each of iOS and Android.
8. Use only the keyboard to move through checkout, and check form errors are readable.

If you have budget for it, a structured pass from a [QA testing](/services/qa-testing) team finds issues the builders no longer see.

## 7. Search visibility and tracking

- Each page has one URL, a title and a description. Duplicate filter URLs are handled with canonical tags.
- A sitemap is generated and submitted in Google Search Console.
- Your staging site is blocked from indexing, and the live site is not. Forgetting to remove a noindex rule is a classic launch mistake.
- Product pages carry Product structured data where your platform supports it.
- Analytics is installed with purchase events tested. See [GA4 setup for a business website](/blog/ga4-setup-for-a-business-website).
- If you are replacing an old site, every old URL redirects to its closest new page.

## 8. Operations and launch day

- Backups run automatically, and you have restored one at least once.
- Uptime monitoring and error alerts point to a person who will answer.
- Customer support has an inbox, canned replies for common questions, and an owner.
- Your team knows how to fulfill, refund and edit an order.
- You have a rollback plan: how to take the site down or revert if checkout breaks.
- Launch early in the week, not on a Friday evening, and watch the first orders closely.

For a store being built from scratch, our [ecommerce development service](/services/ecommerce-development) covers these steps as part of a build.

## Questions people ask

### How long does it take to launch an online store?

It depends on the platform, catalog size and how many custom features you need. A small store on a hosted platform can be ready quickly, while a custom build with integrations takes longer. Product data and payment verification are the usual bottlenecks.

### Do I need a privacy policy to sell online?

Almost always yes. If you collect names, emails or addresses, privacy laws in most markets require you to explain what you do with that data. Payment gateways also usually require one.

### What should I test before launch?

The full path from product page to paid order to delivery email, including failed payments and refunds. Test on a real phone, not only a desktop browser with a narrow window.

### Should I launch with every feature?

No. Launch with products, checkout, shipping and support working well, then add reviews, loyalty and recommendations once you see what customers actually do.

If you want a team to build and test the store with you, see our [ecommerce development service](/services/ecommerce-development) and get in touch with Hicaso.
