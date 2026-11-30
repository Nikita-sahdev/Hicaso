---
headline: In-app purchases and subscriptions: store rules, receipts and server checks
seoTitle: In-App Purchases and Subscriptions Guide — Hicaso
description: How in-app purchases and subscriptions work on iOS and Android: store rules, product types, server-side receipt checks, restores and refunds.
category: mobile
date: 2027-09-01
keyword: in app purchases
---

In-app purchases let people pay for digital goods or subscriptions inside your app, using the Apple App Store or Google Play as the payment system. You define products in the store consoles, the app starts the purchase through the store's billing API, and your server verifies the result before it unlocks anything. Handling renewals, restores and refunds correctly is where most of the work sits.

This guide explains the store rules, the product types, the flow from tap to unlocked feature, and the mistakes that cause lost revenue or support tickets.

## When you must use store billing

Both stores have rules about what you may sell and how you collect payment, and the rules have exceptions and change by region and over time.

In general:

- **Digital goods and services used inside the app**, such as premium features, extra content, subscriptions to an app's service, game currency and ad removal, must use the store's in-app purchase system. There are exceptions in some regions and for some categories, so read the current policy for the stores and countries you target.
- **Physical goods and real-world services**, such as food delivery, a taxi ride or a clothing order, use your own payment provider, such as a card gateway.
- **Business-to-business and "reader" style apps** have their own special cases.

Read the current Apple App Store Review Guidelines (section on payments) and the Google Play Payments policy before you design pricing, because a wrong choice can get a build rejected. The stores charge a commission on sales through their billing. We do not quote percentages here because programs and rates change, so check the official developer pages for your account. Our post on [app store and Google Play fees](/blog/app-store-and-google-play-fees) lists where to look.

## Product types

Both stores offer similar categories under different names.

| Type | What it is | Example |
|---|---|---|
| Consumable | Bought repeatedly and used up | Coins, credits, extra lives |
| Non-consumable | Bought once and kept | Unlock a pro version, remove ads |
| Auto-renewing subscription | Repeats until cancelled | Monthly or yearly plan |
| Non-renewing subscription (Apple) | Fixed term, no automatic renewal | A season pass |

On Google Play, one-time products and subscriptions are managed in Play Console, and the Play Billing Library is the client API. On iOS, you set up products in App Store Connect and use StoreKit in the app. Apple's current API is StoreKit 2, built around Swift concurrency, with the older StoreKit 1 API still around. Check the documentation for the version your app targets.

## The purchase flow, step by step

Whatever the platform, the sequence is the same.

1. **Load products.** The app asks the store for the products it can sell, with prices already localized to the user's country and currency. Show those, never hard-code a price.
2. **User taps buy.** The app starts the purchase. The store shows its own payment sheet and handles authentication, such as Face ID or a password.
3. **The store returns a result.** Success, user cancelled, pending approval (for example, a family member must approve), or failure.
4. **Your server verifies it.** The app sends the purchase data to your backend, which confirms it with Apple or Google.
5. **Unlock and acknowledge.** Your server records the entitlement. On Google Play you must acknowledge a purchase, or it is refunded automatically after a few days. On iOS you finish the transaction.
6. **Update the app.** The app asks your server what the user now owns and refreshes the interface.

Build for a **pending** state. Some payments take time, and the app should not unlock content until the store marks the purchase as complete.

## Verify on your server, not only on the device

Checking receipts on the device alone is easy to bypass. A user with a modified app or a tampered device can fake a "purchased" result. A server check with Apple or Google is the reliable one.

- **Apple.** Use the App Store Server API to look up transactions and subscription status, and use signed transaction data (JWS) that your server can verify. App Store Server Notifications send events to your server when a subscription renews, expires, is refunded or changes.
- **Google.** Use the Google Play Developer API with the purchase token from the app. Real-time developer notifications, delivered through Google Cloud Pub/Sub, tell your server about renewals, cancellations and refunds.

Your server should store, for each user: which product they own, the store's transaction identifiers, the expiry date for subscriptions, and the current state, such as active, in grace period, on hold or cancelled.

Link each purchase to a user account on your side. If purchases exist only on the phone, a user who changes devices or reinstalls has no reliable way to get access back.

If the server work is the part you want to hand off, our [SaaS development](/services/saas-development) and [mobile app development](/services/mobile-app-development) teams build this backend.

## Subscriptions have more states than "active"

A subscription moves through a lifecycle, and your app should treat each state deliberately.

- **Free trial and introductory offers.** Both stores support them, with eligibility rules per user. Handle the transition from trial to paid.
- **Renewal.** Happens automatically in the background. The app may be closed, so your server must learn about it from notifications, not from the app.
- **Billing retry and grace period.** If a payment fails, the store retries for a time. You can choose to keep access during a grace period, which helps retain users whose card has simply expired.
- **Account hold (Google) or billing retry (Apple).** After retries fail, access is paused.
- **Cancellation.** The user turns off auto-renew but keeps access until the period ends. Do not cut access at the moment of cancellation.
- **Upgrade, downgrade and plan changes.** Both stores define proration and timing rules, and your logic must match them.
- **Expiry.** Remove access only when the store says the subscription has ended.

Test each state before launch using sandbox testing on Apple and license testers and test tracks on Google Play, and read the platform notes on how test subscriptions renew faster than real ones.

## Restore purchases

People reinstall apps, buy new phones and sign in on tablets. They must be able to get what they paid for.

- Apple expects apps with purchases to include a clear **Restore Purchases** action, and a missing one is a common review issue. With StoreKit 2, you can read the user's current entitlements from the store.
- On Android, the Play Billing Library can query the user's existing purchases when the app starts.
- If you have your own accounts, also let the server return entitlements after login. This handles cross-platform cases, such as someone who bought on iOS and signs in on the web.

## Refunds and disputes

Users can ask the store for a refund. Your server finds out through the notifications described earlier: Apple sends refund events, and Google reports voided purchases.

Decide what the app does when that happens:

- For a consumable, such as coins, check whether they were already spent, and decide whether to reduce a balance.
- For a subscription or a non-consumable, remove the entitlement.

Do not treat refunds as an exception to handle later. Store them in your records so your numbers are right and your support team can explain what happened.

## Choose a billing helper or build directly

Several third-party services wrap StoreKit and Play Billing, manage receipts and entitlements on a server, and give you cross-platform dashboards. They save build time and remove a lot of edge cases, at the price of a fee and a dependency. Building directly gives full control and no extra vendor, at the cost of more engineering and testing.

For a small team, a helper often makes sense at the start. If you plan to scale or have unusual pricing logic, compare both against your roadmap. The same trade-off shows up in [payments in mobile apps](/blog/payments-in-mobile-apps).

## Practical pricing and review tips

- Describe what the user gets and the price per period clearly on the purchase screen, including trial length and renewal terms. Apple's guidelines ask for transparent subscription information, and clear wording lowers refund requests.
- Offer a way to manage or cancel the subscription, usually by linking to the platform's subscription settings page.
- Provide demo or test details to the reviewers if your paid features sit behind a login.
- Do not sell digital items through a link that sends users to your own checkout, unless current store policy for that region allows it. Check this before you ship.

## Questions people ask

### Do I need a backend for in-app purchases?

For anything beyond a simple one-time unlock, yes. A backend verifies purchases with the stores, tracks subscription state across devices and receives renewal and refund notifications. Without it, you rely on checks that are easier to bypass.

### What is a receipt, and how do I validate it?

A receipt or purchase token is proof of a transaction from the store. You validate it by sending it from your server to Apple or Google's official API, which confirms it is real and returns its current status.

### Can I use Stripe or another card gateway in my app instead?

For physical goods and real-world services, yes. For digital goods used inside the app, the store rules generally require store billing, with regional exceptions, so check the current policy for each platform.

### Why was my subscription not renewing in testing?

Sandbox renewals run on a shortened schedule and may stop after a set number of cycles. Test using the store's documented sandbox and test-account behavior instead of waiting for real renewal times.

If you want a team to build the app, billing and server checks together, see [our mobile app development service](/services/mobile-app-development) and tell Hicaso about your product.
