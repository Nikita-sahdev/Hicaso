---
headline: The cost of adding payments to an app: gateway fees, setup, compliance and refunds
seoTitle: Payment Gateway Charges and Setup Costs — Hicaso
description: What adding payments to an app really costs: gateway fees, build work, compliance, refunds, disputes and reconciliation, and how to plan for each.
category: cost-guides
date: 2027-11-03
keyword: payment gateway charges
---

Adding payments to an app has two kinds of cost. One is what you pay the payment provider on every transaction. The other is the one-time and ongoing work of building and running the integration: setup, testing, security, refunds, disputes and reconciliation.

Gateway charges are the part everyone asks about, but the engineering and operational work often decides the real total. Both are worth estimating before you commit to a provider.

## How payment gateway charges work

Gateways and payment processors usually charge in one or more of these ways. The exact structure varies by provider, country and plan, so read the provider's own pricing page for current rates.

- **A percentage of each transaction**, often with a **fixed amount per transaction** added.
- **Different rates by payment method.** Domestic cards, international cards, wallets, bank transfers, direct debits and buy-now-pay-later options are priced differently.
- **Currency conversion charges** when you charge in one currency and settle in another.
- **Extra charges for specific events**, such as chargebacks and disputes, failed payouts, or refunds. Some providers return the original fee on a refund and some do not. Check which applies.
- **Monthly or setup fees** on some plans, and custom pricing for high volumes negotiated directly with the provider.
- **Add-on products**, such as fraud screening, subscription billing, invoicing, tax calculation or payout services, which are priced separately.

Behind the provider's charge sit costs set by card networks and banks. Some providers pass these through at cost with a markup, and others bundle everything into one blended rate. Ask which model you are on, because it affects how your cost behaves as the mix of cards changes.

A simple way to model it: for each payment method, take the average order value, apply the percentage and fixed fee, and weight by how often customers use that method. Compare providers using the same assumptions.

## Costs beyond the gateway fee

### Integration and build

The checkout screen is the visible part. Behind it you need:

- Creating payments and handling the different outcomes: success, failure, pending, requires authentication.
- Handling **webhooks** from the provider, which tell your server what really happened. The app's own screen is not proof of payment.
- **Idempotency**, so a retried request or a duplicate webhook does not charge or fulfil twice.
- Storing payment status, receipts and customer references in your database.
- Order fulfilment tied to confirmed payment.
- An admin view for support staff to look up and act on payments.

Using the provider's hosted checkout or pre-built payment sheet is faster to build and reduces compliance scope, while a fully custom form gives more control and more work. For mobile apps, [mobile app development](/services/mobile-app-development) covers the native flows, and our post on [payments in mobile apps](/blog/payments-in-mobile-apps) goes into the choices.

### Store rules for in-app purchases

Apple and Google have rules about what must be sold through their own in-app purchase systems. Digital goods and subscriptions consumed inside an app generally fall under these, with a commission paid to the store, while physical goods and real-world services usually do not. The rules are detailed and have exceptions that differ by region and change over time, so read the current [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and Google Play's payments policy before designing your pricing. A rejection late in the project costs more than reading the rules first.

### Compliance

If you handle card data, the Payment Card Industry Data Security Standard (PCI DSS) applies. How much of it applies to you depends on how you integrate. When card details go straight from the customer to the provider through hosted fields or a hosted page, and never touch your servers, your scope is far smaller. Handling raw card numbers yourself brings heavy requirements. For most products, the sensible choice is to keep card data off your systems entirely.

Other obligations to check, depending on where you sell:

- Strong customer authentication rules in some regions, which means your flow must support extra verification steps.
- Know-your-customer and onboarding checks by the provider, especially for marketplaces and platforms paying out to sellers.
- Tax collection and invoicing rules, including sales tax, VAT or GST.
- Privacy law for the data you store about customers.
- Industry rules if you operate in a regulated sector. See [fintech](/industries/fintech) for what that involves.

### Testing

Payments need careful testing: successful payments, declines, authentication challenges, timeouts, duplicate webhooks, partial refunds, network failure mid-payment. Providers supply test modes and test card numbers. Time for [QA and testing](/services/qa-testing) is a real part of the budget, and cutting it is how money is lost.

### Refunds, cancellations and disputes

Plan these before launch.

- **Refunds.** Full and partial refunds, who can issue them, how long they take to reach the customer, and what happens to the order.
- **Chargebacks.** A customer disputes a charge with their bank. You must respond with evidence in a short window, you may be charged a fee, and a high dispute rate can put your account at risk. Keep records: receipts, delivery proof, communication logs.
- **Subscription failures.** Cards expire and payments fail. You need retry logic, reminder emails and a grace period, or you will lose customers who simply did not know.

### Reconciliation and accounting

Finance needs to match what customers paid with what the provider deposited into your bank account. Providers typically deposit net of fees, in batches, on a schedule, which means one deposit contains many orders. Without reports or an export, matching them is manual work.

Plan for:

- A payout and settlement report you can export.
- Your own records tying each order to a provider transaction ID.
- Handling of fees, refunds and disputes as separate accounting lines.
- Multi-currency settlement, if relevant.
- Hand-off to your accounting software or accountant.

For marketplaces, splitting payments between sellers and the platform adds a further layer, covered in [marketplace app development cost](/blog/marketplace-app-development-cost).

### Ongoing operations

Someone needs to monitor failures, answer customer payment queries, handle disputes, keep up with provider API changes and update libraries. This belongs in your maintenance budget.

## How to estimate the total

1. **Per-transaction cost:** the provider's fees for your payment-method mix and typical order value.
2. **One-time build:** hours for each piece above (checkout, webhooks, admin tools, reporting, testing) multiplied by the team rate.
3. **Compliance:** provider onboarding, any assessment or questionnaire, and time to document your setup.
4. **Operations:** time for support, disputes and reconciliation each month.
5. **Contingency:** payment work has edge cases, so hold some back.

Then compare providers on the whole picture: fee structure, supported countries and methods, payout speed and quality of documentation, rather than headline rate alone.

## Questions people ask

### Who pays the gateway fee, me or the customer?

By default you do, as the seller, because it is deducted from what you receive. You can build the cost into your prices or, where local rules allow, add a surcharge. Check the rules for your region and the terms of the card networks before surcharging.

### Do I get the fee back when I refund a customer?

It depends on the provider and sometimes on the payment method. Some refund the percentage and keep the fixed fee, some keep both, some return both. Read the provider's refund policy and include it in your cost model.

### Do I need PCI compliance if I use a provider?

Yes, in the sense that you still have obligations, but they are lighter if card data never touches your servers. Providers explain which level of self-assessment applies to your integration. Using their hosted fields or checkout is the usual way to keep your scope small.

### How long does it take to add payments?

It depends on the provider, platforms and the features around it, such as subscriptions, multiple currencies or payouts. A simple one-time payment can be quick; subscriptions, marketplaces and in-app purchase flows take longer. Ask for the estimate broken down by piece.

If you are planning a product that takes payments, Hicaso can build and test the flow with you through [web development](/services/web-development) and app work, and you can reach us on the [contact page](/contact).
