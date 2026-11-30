---
headline: App Store and Google Play fees: what Apple and Google charge developers
seoTitle: App Store and Google Play Fees Explained — Hicaso
description: Understand what Apple and Google charge app developers, from account fees to commission on sales, and where to check the current rates.
category: cost-guides
date: 2027-01-27
keyword: app store fees
---

Apple and Google charge developers in three main ways: a fee to hold a developer account, a commission on certain sales made through their payment systems, and optional or conditional programs that change those rates. The exact amounts change, so this guide explains what each fee is for and links the official pages where the current figures live.

If you are planning a budget, treat the store fees as a short list of line items you can look up, not as a mystery cost. Most of the real variation comes from what your app sells and how you take payment.

## The three kinds of store cost

1. **Account fees.** What you pay to be allowed to publish.
2. **Commission.** A share the store keeps on sales processed through its billing.
3. **Everything around the stores.** Payment processor fees, taxes and extra programs.

Keep these separate in your spreadsheet. Mixing them is the usual reason people think the stores are more expensive or cheaper than they are.

## Apple: the Developer Program and App Store commission

### The membership

To distribute apps on the App Store, you enroll in the Apple Developer Program. It is an annual membership, renewed each year. Enrolling as an organization rather than an individual requires a legal entity and a D-U-N-S number, which can add lead time, so start that step early. Your app listing then shows your company name instead of your personal name.

Apple's pages for [enrolling in the Apple Developer Program](https://developer.apple.com/programs/) list the current membership fee and any fee waivers for eligible organizations such as nonprofits and educational institutions.

### Commission on digital sales

Apple charges a commission on sales processed through its in-app purchase system. This applies to digital goods and services consumed in the app: subscriptions, premium features, digital content and in-game items.

It generally does not apply to:

- Physical goods, such as products shipped to a customer
- Services consumed outside the app, such as a ride or a food delivery
- Free apps with no in-app purchases

The commission rate depends on your program tier and the kind of purchase, and Apple has reduced rates for qualifying small businesses and for subscriptions after the first year. Rules differ by region, and changes in the EU, the US and other markets have altered which payment options developers may offer. Rather than memorize numbers, read Apple's current documentation on in-app purchase and the App Store Small Business Program before you fix your pricing.

## Google: Play Console and Play commission

### The registration

Google Play requires a developer account in the Play Console. Registration has a one-time fee, not an annual one. Newly created personal accounts may also need to meet testing requirements, such as running a closed test with a minimum number of testers for a set time before you can release to production. These rules have changed over time, so read the current requirements in the [Play Console Help](https://support.google.com/googleplay/android-developer) before planning your launch date.

### Commission on digital sales

Google charges a service fee on sales through Google Play's billing system, with lower rates for subscriptions and for qualifying small developers. Like Apple, it applies to digital goods and services consumed in the app, not to physical goods or services delivered outside it.

Check the official Play Console page on service fees for the current structure, because Google has changed its programs and alternative billing options in several regions.

## A comparison

| | Apple | Google |
|---|---|---|
| Account fee | Annual membership | One-time registration |
| Commission applies to | Digital goods and services in the app | Digital goods and services in the app |
| Does not apply to | Physical goods, out-of-app services | Physical goods, out-of-app services |
| Reduced rates | Small business program, subscriptions | Small developer and subscription rates |
| Where to check | developer.apple.com | support.google.com/googleplay |

The structure is similar. The details, including rates, thresholds and regional rules, are not, and they are the part to verify.

## What the stores do not charge, and what else you pay

### Payment processor fees

If you sell physical goods or services outside the app, you usually use a payment gateway such as Stripe or Razorpay, which charge their own per-transaction fees. These are separate from store commission and are listed on the gateway's own pricing page. For how this affects your build, see [the cost of adding payments to an app](/blog/cost-of-adding-payments-to-an-app).

### Tax

Apple and Google often collect and remit sales tax or VAT in many regions and show you net proceeds. In other cases, you are responsible. Ask an accountant who understands software sales in your market.

### Optional costs

- **Advertising.** Apple Search Ads and Google's app campaigns charge for clicks or installs.
- **Test devices.** Real phones for testing, or a device cloud.
- **Design assets.** Icons, screenshots and a privacy policy, which both stores require.

## How to plan around the commission

Your design choices decide how much commission you pay, so think about it before building:

1. **Decide what you sell.** If revenue comes from digital features inside the app, the commission applies. If it comes from physical goods or real-world services, it generally does not.
2. **Check the rules for your category.** Some apps, such as those selling content that is consumed on other platforms, have specific guidance in the review guidelines. Read the App Store Review Guidelines and Google Play's payments policy before choosing a model.
3. **Model your margin.** Write your price, subtract the commission and processor fee, and see what is left. Do this at the reduced rate and the standard rate, so you know the range.
4. **Do not route around the rules.** Linking to outside payment in ways the stores prohibit can get an app rejected or removed. When you are unsure, ask the store or a developer who has shipped in your category.

Rejections are expensive in time, and policy mistakes are a common cause. Our post on [app store rejection reasons](/blog/app-store-rejection-reasons) lists the usual ones, and the [steps to publish an app to the App Store](/blog/publish-an-app-to-the-app-store) walk through the submission itself.

## Budgeting the one-time and yearly items

For a simple planning sheet, create these rows:

- Apple Developer Program, yearly (look up the current amount)
- Google Play registration, one time (look up the current amount)
- Commission assumption for each product you sell digitally, with the rate you expect
- Payment gateway fee for off-store payments
- Time for review and resubmission, in days, since a first submission rarely goes through without a question

Then add the hours your development team needs to prepare store listings, screenshots, privacy details and test builds. That is engineering time, not a store fee, but it belongs in the launch budget. For ongoing costs, read our guide to [app maintenance cost](/blog/app-maintenance-cost).

## Questions people ask

### Do I need both an Apple and a Google account?

Only if you publish on both stores. Many products launch on one platform first. A cross-platform framework such as [Flutter](/technologies/flutter) or [React Native](/technologies/react-native) lets you build once, but you still need an account on each store you publish to.

### Is the commission charged on every sale?

Only on sales that go through the store's billing system, which in general means digital goods and services used inside the app. Physical goods and services delivered outside the app are usually outside it. Always confirm against the current guidelines for your category.

### Can I avoid store fees by building a web app?

A web app is not distributed through the stores, so store commission does not apply. You also lose store discovery and some device features, so the trade-off is worth weighing. See [web app vs website](/blog/web-app-vs-website) for related thinking.

### Where do I find the current amounts?

On Apple's Developer site and Google's Play Console Help pages, which are the only sources that are always current. Treat any third-party article, including this one, as an explanation of structure rather than a price list.

If you want a team to take an app through build and store submission, see [our mobile app development service](/services/mobile-app-development) and share your plan with Hicaso.
