---
headline: How to write an app requirements document a team can estimate from
seoTitle: App Requirements Document: How to Write One — Hicaso
description: Learn how to write an app requirements document: users, flows, business rules, integrations and out-of-scope items a team can price.
category: mobile
date: 2028-03-15
keyword: app requirements document
---

An app requirements document describes who the app is for, what they must be able to do, the rules the app must follow and what is not included. Written well, it lets a development team estimate the work without guessing and lets you compare quotes fairly.

It does not need to be long or technical. Ten clear pages beat fifty vague ones. The goal is that two people reading it picture the same app.

## What the document is for

A requirements document has three jobs.

1. **Alignment.** Everyone on your side agrees on what you are building before money is spent.
2. **Estimation.** A team can break the work into parts, estimate each and give a quote with fewer surprises.
3. **Acceptance.** You can check the finished app against the list and say whether it is done.

It is not a design file and it is not a technical specification. You describe what the app must do, and the team decides how.

## Start with the problem and the users

Open with a short section, half a page at most.

- **Problem.** What is hard or slow for people today?
- **Goal.** What should be true after launch? Prefer something you can check, such as "customers can book and pay without calling us".
- **Users.** Who are they? A few lines each, with their context: where they use the app, how technical they are, what device they have.
- **Roles.** If different people see different things, list the roles: customer, admin, staff, guest.

If you have more than three user types, prioritize. Build for the main one first.

## Describe the main flows

Flows are the heart of the document. A flow is a sequence a user follows to get something done: sign up, search, book, pay, get a receipt.

For each flow, write:

1. Who does it, and what triggers it.
2. The steps, in order, in plain sentences.
3. What the user sees at the end.
4. What can go wrong and what the app does then: payment fails, no network, item sold out.

A simple format works:

> **Book an appointment (customer)**
> 1. The customer opens a provider's page and selects a service.
> 2. The app shows available time slots for the next 14 days.
> 3. The customer picks a slot and confirms.
> 4. The app sends a confirmation by email and push notification.
> *If the slot is taken meanwhile, show the next available slots. If the customer is offline, show a message and keep nothing half-saved.*

Describe the unhappy paths. Teams often discover that half the effort is in them.

## List features, with priorities

After the flows, list the features as a table or a list. Give each a short name, a sentence and a priority.

- **Must have.** The app is not useful without it.
- **Should have.** Important, but a first release can ship without it.
- **Could have.** Nice later.

This split is what makes a first release possible. If everything is a must, nothing is. Our guide to [what to include in an app MVP](/blog/what-to-include-in-an-app-mvp) helps you decide.

## Write down the rules

Business rules are the details that decide how the app behaves. They are often missing from first drafts, and they cause the most rework.

Examples:

- Who can cancel an order, and until when?
- What happens when two users edit the same record?
- How are taxes, discounts or delivery fees calculated?
- Which fields are required and what formats are valid?
- What are the password and session rules?
- Who can see which data?

If you do not know the rule yet, write "to be decided" and name who decides. An open question you can see is better than an assumption you cannot.

## Name the integrations and data

List every external system the app must talk to and what it should do with it.

- Payment provider, and whether you need subscriptions, refunds or saved cards.
- Login options: email, phone number, Apple, Google, company single sign-on.
- Maps, location, push notifications, email or SMS.
- Existing systems: accounting, CRM, inventory, an existing website or database.
- Analytics and crash reporting.

For data, state what must be stored, what already exists and needs to be imported, and any rules about retention or deletion. If the app handles personal or health data, say which regulations apply to you, so the team can plan for them.

## Platforms, devices and non-functional needs

Say where the app must run and any limits on it.

- **Platforms.** iOS, Android, web, tablet, watch. Name the oldest OS versions you must support, or ask the team to recommend.
- **Languages and regions.** Which languages, currencies and time zones.
- **Offline.** Which features must work without a connection.
- **Performance.** Expected number of users and busy periods, in your own words and numbers from your records if you have them.
- **Accessibility.** Support for screen readers, large text and contrast. Both platforms publish accessibility guidance.
- **Security.** Login requirements, data protection, audit needs.
- **Availability and support.** Who handles issues after launch and how quickly.

You do not need to guess technical solutions. Describe the need and let the team propose the approach.

## Say what is out of scope

This section prevents arguments later. List things people might assume are included but are not:

- Features deferred to a later release.
- Platforms you will not support yet.
- Admin tools you will handle manually at first.
- Content creation, translation or data entry.
- Marketing pages, store listing text and assets, unless you want them.

Mention things that are hard to count, such as "migration of existing user accounts is included, migration of order history older than one year is not".

## Add design and content inputs

If you have any, attach them:

- Sketches, wireframes or screenshots of apps you like, with a note about what you like in each.
- Brand guidelines, logo and fonts.
- Existing copy, product data and images, and who will provide the rest.

If you have no design, say so. Design is a separate piece of work and should be in the estimate. Our [UI/UX design service](/services/ui-ux-design) covers it, and you can also hire designers separately.

## Capture constraints and open questions

Close with two short lists:

- **Constraints.** Deadline and the reason for it, budget range if you want to share one, required technology, regulatory deadlines, team members on your side.
- **Open questions.** Everything you have not decided and who will decide it.

Do not hide uncertainty. A team can propose options, a discovery phase or a range if they know where the unknowns are.

## A simple structure to copy

1. Summary: problem, goal, success measures.
2. Users and roles.
3. Main flows, with unhappy paths.
4. Feature list with priorities.
5. Business rules.
6. Integrations and data.
7. Platforms and non-functional needs.
8. Out of scope.
9. Design and content inputs.
10. Constraints and open questions.

## How to check your own document

- Hand it to someone unfamiliar with the project and ask them to explain the app back to you.
- Look for words such as "easy", "fast", "modern" and "intuitive". Replace them with something checkable.
- Check that every feature appears in at least one flow, and every flow appears in the feature list.
- Check that each must-have has acceptance criteria: a sentence that says how you will know it works.
- Read the "out of scope" list and ask whether anything there surprises you.

## Questions people ask

### How long should an app requirements document be?

Long enough to cover the sections above and no longer. For a first release, five to fifteen pages is common. Clarity matters more than length.

### Do I need wireframes?

They help, especially for screen-heavy apps, but they are not required to get a first estimate. A good flow description and feature list is enough for a team to give a range. Wireframes make the estimate firmer.

### Should I include a budget?

You can share a range or leave it out. A range helps teams propose a realistic scope, while leaving it out may give you quotes at very different levels. Either way, describe what drives cost in your priorities.

### What is the difference between requirements and a specification?

Requirements describe what the app must do and why. A specification describes in detail how it will be built, including technical design. Requirements come first, and the team writes the specification.

If you want a team to turn your requirements into a scoped plan and estimate, see [our MVP development service](/services/mvp-development) and send Hicaso your draft.
