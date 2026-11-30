---
headline: Payments in mobile apps: store billing, gateways and the checks to run
seoTitle: Payment Gateway Integration for Mobile Apps — Hicaso
description: How to take payments in a mobile app: when Apple and Google billing apply, how gateways like Razorpay and Stripe fit, and what to verify.
category: mobile
date: 2027-12-17
keyword: payment gateway integration
---

Whether you can use a payment gateway in your app depends on what you are selling. If it is digital content or features consumed inside the app, the App Store and Google Play usually require their own billing systems. If it is physical goods, real-world services or money transfers, you normally use a gateway such as Stripe or Razorpay.

Getting this decision wrong is a common reason for app rejection and for rework. This guide explains the split, how gateway integration works, and the checks that keep payments correct and safe.

## First question: what are you selling?

Both Apple and Google have rules about what must go through their billing. Rules are updated, differ by region, and have been changed by court rulings and regulation, so confirm the current text before you design the flow.

**Usually handled by store billing** (in-app purchase on iOS, Google Play Billing on Android):

- Premium app features and unlocks.
- Subscriptions to digital content or software features.
- Virtual currency, extra lives and other in-game items.
- Digital goods consumed inside the app, such as articles, video or music, in many cases.

**Usually handled by your own gateway:**

- Physical goods, such as clothes, groceries and electronics.
- Services performed outside the app, such as rides, deliveries, bookings and home services.
- Payments between people, and bill payments or money transfers.
- Business-to-business software where the arrangement is made outside the app, subject to platform rules.

Read the current [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) on payments and the [Google Play payments policy](https://support.google.com/googleplay/android-developer/answer/9858738), because the exceptions are specific and some depend on country. The platforms charge a commission on store billing. See [app store and Google Play fees](/blog/app-store-and-google-play-fees) for what the fees cover and where to find current amounts.

If your product has both kinds of sales, plan each flow separately. Do not try to disguise a digital purchase as a service to avoid billing rules, because review teams look for it.

## How gateway payments work

A payment gateway moves card, wallet or bank payment data to the payment network and tells you the result. The common gateways for apps include Stripe, Razorpay, Adyen, PayPal and Braintree, and each has different regional coverage and methods. Razorpay is widely used in India, with support for UPI, cards, net banking and wallets, and Stripe is widely used internationally. Check each one's current country support and fees on their own pages.

The typical flow has four parts:

1. **Your server creates an order or payment intent.** It records the amount, currency and what is being bought, and gets an identifier from the gateway.
2. **The app collects payment details through the gateway's SDK or hosted sheet.** Card numbers go from the user's device straight to the gateway, not through your server.
3. **The gateway processes the payment**, possibly asking the user for extra authentication, such as 3-D Secure in many regions or a UPI approval.
4. **Your server learns the result** and updates the order, through a webhook and a status check.

The important design rule is that the app never decides whether the payment succeeded. The server does, using information from the gateway.

## Native sheets, wallets and local methods

Users expect to pay in the way they already do.

- **Apple Pay and Google Pay** let people pay with cards saved on the device, with biometric confirmation. Gateways such as Stripe support both.
- **UPI** is central in India. Intent-based flows open the user's UPI app, and the result returns to yours.
- **Local methods**, such as bank redirects and wallets, matter in many European and Asian markets.
- **Saved cards** use tokens held by the gateway, never raw card numbers in your database.

Pick the gateway based on the countries and methods you must support, not on the first one you find. Compare how they handle refunds, disputes, payouts, invoicing and subscriptions.

## Security and compliance basics

Payment data is among the most sensitive you can handle.

- **Keep card data off your servers.** Use the gateway's SDK or hosted fields so card details go directly to it. This greatly reduces your PCI DSS scope. Ask your gateway what compliance level applies to your integration.
- **Never store full card numbers or security codes** in your app, logs or database.
- **Keep secret keys on the server.** The app should only contain publishable or public keys. Anything inside an app can be extracted.
- **Use HTTPS everywhere**, and consider certificate pinning for sensitive calls.
- **Protect your API.** Authenticate users, authorize every order, and rate-limit payment endpoints to reduce card-testing abuse.
- **Log carefully.** Record identifiers and outcomes, not sensitive data.

Our [mobile app security checklist](/blog/mobile-app-security-checklist) covers wider app protections, and [AppKavo](/products/appkavo) is a tool for security testing of mobile apps.

## The checks that matter most

These are the points where payment integrations fail in production.

### Verify on the server

Do not trust the app saying "payment done". After the user returns, your server should confirm the payment status directly with the gateway, or by a verified webhook. For gateways that sign callbacks, verify the signature before acting.

### Use webhooks, with care

Webhooks are server-to-server notifications from the gateway. They are essential because users close the app, lose signal or switch apps mid-payment. Handle them well:

- Verify the signature.
- Respond quickly with a success code, and process heavy work in the background.
- Expect **retries and duplicates**. Make your handler idempotent, so the same event applied twice has the same effect as once.
- Do not rely on order. Events can arrive out of sequence.

### Idempotency

Network failures happen. If the app retries a request, you must not charge twice or create two orders. Most gateways accept an idempotency key on create requests. Generate one per purchase attempt and reuse it on retries.

### Handle every state

A payment is not just success or failure. Design for: pending, requires extra authentication, succeeded, failed, canceled by the user, expired, refunded and partially refunded. Show clear messages and give the user a way to retry or choose another method. A pending payment must not unlock goods until it is confirmed.

### Amounts and currencies

Store amounts as whole numbers in the smallest unit, or use a decimal type, and never as floating point values. Keep the currency with every amount. Calculate totals, taxes and discounts on the server.

### Refunds, disputes and reconciliation

Plan the back office: how to issue a refund, how chargebacks are handled, and how you match gateway payouts with your own orders each day or week. This is usually where finance teams find gaps.

### Tax, invoices and receipts

Depending on your country and product, you may need to collect and report sales tax or VAT, and issue invoices. Ask an accountant early, and check whether your gateway has tools for it.

## Testing payments

- Use the gateway's **test mode** and test card or UPI details from its documentation.
- Test failure cases on purpose: declined card, insufficient funds, authentication failed, user cancels, network drops during payment.
- Test returning from external apps, such as a bank app or UPI app, and returning to a killed app.
- Test duplicate taps and retries.
- Run a small live transaction, then refund it, before launch.
- For store billing, use sandbox accounts and the testing tracks and tester setup in App Store Connect and Play Console.

Our [QA testing](/services/qa-testing) work includes payment flows as a distinct test area.

## Cost and effort

Your cost depends on how many methods and countries you support, whether you have subscriptions, how much back-office tooling you need, and how complex your refund and tax rules are. Gateways charge transaction fees that are listed on their own pricing pages, so check the current figures there. For a breakdown of the build side, see [the cost of adding payments to an app](/blog/cost-of-adding-payments-to-an-app).

## Questions people ask

### Can I use Stripe or Razorpay for in-app purchases of digital goods?

Generally not for digital goods consumed inside the app on iOS and Android, where store billing is expected, though regional rules have changed and include exceptions. Check the current guidelines for your country and product type before you design the flow.

### Do I have to be PCI compliant?

If you take card payments you have obligations, but using a gateway's SDK or hosted fields keeps card data off your systems and reduces the scope. Ask your gateway which self-assessment applies to your setup.

### What is the safest way to confirm a payment?

Confirm it on your server by checking the status with the gateway and by processing a signed webhook. Do not rely on the app's own report of success.

### Which gateway should I choose?

Choose by the countries and payment methods your customers use, then compare fees, payout timing, refund tools and developer experience. For India, check UPI support, and for global sales check international card and wallet support.

If you want a team to build and test payments in your app, see [our mobile app development service](/services/mobile-app-development) and tell Hicaso what you sell.
