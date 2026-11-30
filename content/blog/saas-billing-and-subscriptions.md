---
headline: SaaS billing and subscriptions: plans, trials, proration, taxes and failed payments
seoTitle: SaaS Billing and Subscriptions: What to Build — Hicaso
description: The billing parts a SaaS needs: plans, trials, upgrades and proration, invoices, taxes and dunning, and what to leave to your payment provider.
category: web
date: 2027-02-12
keyword: saas billing
---

SaaS billing is the system that turns a customer's plan into a recurring charge, an invoice and a correct record of what they can use. At minimum it covers plans, trials, upgrades and downgrades, invoices, taxes and the handling of failed payments. Almost every team should build this on top of a payment provider's subscription features, not from scratch.

Billing looks simple until the first customer upgrades mid-month, the first card expires, or the first European customer asks for a VAT invoice. This guide walks through each piece so you know what to build, what to buy and what to ask.

## The building blocks

A subscription system has a small set of concepts. Name them the same way in your code and your payment provider and you avoid confusion later.

- **Customer.** Usually the organization that pays, not an individual user.
- **Product and price.** What you sell and how it is charged: monthly, yearly, per seat, per unit of usage.
- **Subscription.** The link between a customer and one or more prices, with a status and a billing period.
- **Invoice.** A record of what was charged for a period, with line items and tax.
- **Payment method.** A card or bank account stored by the provider, not by you.
- **Entitlements.** What the customer can actually do in your product, based on their plan.

Keep the last one in your own database. Your app should decide access from a stored plan and its limits, which are updated when the provider tells you something changed.

## Pricing models and what they need from billing

How you charge decides how complex billing becomes.

| Model | Billing work |
|---|---|
| Flat monthly plan | Simple: one recurring charge |
| Tiered plans | Plan changes, limits per plan |
| Per seat | Seat counts, proration when people are added |
| Usage-based | Metering, aggregating usage, billing in arrears |
| Hybrid (base plus usage) | Both of the above |

Usage-based billing needs reliable event capture. Each billable action should be recorded once, even if a request is retried, so use idempotency keys and decide how late events are handled.

## Trials and free plans

Trials are a product choice with a billing consequence. The main options:

1. **Trial without a card.** Higher signups, lower conversion per signup. You need a reminder email before it ends and a clear state for expired trials.
2. **Trial with a card.** Fewer signups, but billing starts automatically unless the customer cancels. You need clear communication about the date and amount, since surprise charges lead to disputes and refunds.
3. **Free plan.** Permanent, with limits. It costs you to serve and needs a reason to upgrade.

Whichever you choose, model the states explicitly: trialing, active, past due, canceled, expired. Many bugs come from implicit states.

## Upgrades, downgrades and proration

When a customer changes plan mid-period, you decide how to charge for the difference. Proration means calculating a partial credit for the unused part of the old plan and a partial charge for the new one.

Common choices:

- **Upgrade now, charge the difference now.** The customer gets new features immediately and pays a prorated amount.
- **Downgrade at the end of the period.** The customer keeps what they paid for until renewal, then moves to the lower plan. This is simpler and avoids refunds.
- **Seat changes.** Adding a seat mid-month charges a prorated amount. Removing a seat usually takes effect at renewal, though some products credit it.

Payment providers calculate proration for you, but you must choose the behavior and test the amounts, including edge cases like changing plans twice in one period. Write the rule in plain language on your pricing page so customers are not surprised.

## Invoices and receipts

Businesses expect proper invoices. Each one should show:

- Your legal entity name and address.
- The customer's name, address and tax ID where relevant.
- Invoice number, date and the billing period.
- Line items, amounts, tax and total.
- How and when it was paid.

Let the provider generate and email these, and link to a hosted invoice page or customer portal where the customer can download past invoices and update a card. For larger customers, you may also need to issue invoices payable by bank transfer, with payment terms, and to match payments manually or through reconciliation.

## Taxes

Tax is where billing becomes a compliance matter. The rules depend on where you are, where the customer is and what you sell. Digital services are subject to value-added tax or sales tax in many places, and the rules differ by country and, in some countries, by state.

You have two practical routes:

- **Use a tax calculation feature** from your payment provider or a dedicated tax service. They calculate rates by location, collect tax IDs and generate compliant invoices.
- **Use a merchant-of-record service**, where the provider is the seller on record and handles tax collection and filing for you, in exchange for a fee.

Do not hand-code tax rates. Speak to an accountant who knows your jurisdictions, and check the provider's documentation for the countries you sell into.

## Failed payments and dunning

Cards expire, are replaced or are declined. Dunning is the process of recovering those payments without losing the customer. A basic dunning flow:

1. The charge fails. Mark the subscription as past due, but keep access for a grace period.
2. The provider retries on a schedule you configure.
3. You email the customer on the first failure, asking them to update their card, with a direct link to the customer portal.
4. After the final retry fails, restrict or cancel the account, and tell the customer clearly what happened and how to restore it.

Do not cut access at the first failure. Many failures are temporary and the customer does not know there is a problem. Also send an email before a card expires, if your provider supports it.

## Webhooks: how billing events reach your app

Your payment provider tells your server about events through webhooks, such as a successful payment, a failed payment or a canceled subscription. Your handler must be careful:

- **Verify the signature.** Reject requests that are not from the provider, using the signing secret in the provider's documentation.
- **Be idempotent.** The same event can arrive more than once, so processing it twice must not grant two upgrades.
- **Return a success code quickly,** then do slower work in a background job.
- **Handle out-of-order events.** Do not assume events arrive in the order they happened. Fetch the current state from the provider when in doubt.
- **Log everything.** When a customer says "I paid and nothing happened," you need the trail.

See [webhooks explained](/blog/webhooks-explained) for a deeper look at how they work.

## Refunds, cancellations and data

Decide your policy before launch and write it down:

- Can customers cancel at any time, and does access continue to the end of the period?
- Do you offer refunds, and in what cases?
- What happens to data after cancellation, and how long do you keep it?

Provide self-serve cancellation. Hiding it invites chargebacks and complaints, which cost more than the lost subscription.

## What to build, and what to buy

Build:

- Your plan and entitlement logic in your database.
- Webhook handlers and billing state in your app.
- Plan comparison and upgrade screens.
- Internal admin tools to view a customer's billing status.

Buy or use hosted:

- Payment processing and card storage.
- Checkout pages and the customer portal.
- Invoice generation.
- Tax calculation and, if wanted, tax filing.
- Fraud and dispute tooling.

For teams starting out, [SaaS development](/services/saas-development) projects usually wire up a provider's hosted checkout first and add complexity only when real customers need it.

## Questions people ask

### Should I build my own billing system?

Almost never. Payment providers already handle recurring charges, retries, invoices and compliance with card network rules. Build the parts that connect billing to your product, and use the provider for everything that touches card data.

### What is dunning in SaaS billing?

Dunning is the process of recovering failed subscription payments through retries and customer emails. A good flow keeps access during a grace period, asks the customer to update their payment method and cancels the subscription only after the final attempt fails.

### How do I handle taxes in a SaaS?

Use your payment provider's tax features or a merchant-of-record service, and confirm your obligations with an accountant. Tax rules depend on your location, the customer's location and the type of product, so hard-coded rates are a risk.

### What is proration?

Proration adjusts a charge to reflect a partial billing period, for example when a customer upgrades halfway through the month. The provider calculates a credit for the unused time on the old plan and a charge for the remaining time on the new one.

If you want a team to design and connect billing for your product, see [our SaaS development service](/services/saas-development) and tell Hicaso how you plan to charge.
