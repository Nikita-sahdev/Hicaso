---
headline: What to include in an app MVP: one core job and nothing extra
seoTitle: What to Include in an App MVP — Hicaso
description: How to choose features for a first app version: pick one core job, add the minimum around it and cut the rest with a clear test.
category: mobile
date: 2027-07-12
keyword: mvp app
---

An MVP app should do one job for one kind of user, well enough that they would use it again, and include only the supporting pieces that job needs: sign-in if the data is personal, a way to see the result, and the basic settings and error handling that keep it usable. Everything else, including nice-to-have features, can wait until real users show you what they want.

The hard part is not building the small version. It is deciding what to leave out, and defending that decision when every stakeholder has a favorite feature. This guide gives you a method for it.

## What an MVP is and is not

MVP stands for minimum viable product. The word that matters is viable: the app must actually solve a problem, not just exist. It is also a learning tool. You build it to find out whether people want the thing, will come back, and will pay or otherwise give value, before you spend on everything else.

An MVP is not:

- A prototype that only looks right. A clickable design is useful, but it is not a working product.
- A broken product. Crashes and confusing screens teach you about your bugs, not your market.
- A full app with fewer pages. If the scope is a smaller version of everything, you have not cut deeply enough.

## Step 1: Write the one core job

Finish this sentence: "[A specific person] uses this app to [do one thing] so that [outcome]."

Examples of the right level of focus:

- A clinic receptionist uses it to confirm appointments by tapping once, so fewer slots go empty.
- A delivery driver uses it to capture proof of delivery, so disputes are settled without calls.
- A freelancer uses it to send an invoice from a phone, so they get paid sooner.

If you cannot write the sentence without "and", you have two products. Pick the one that matters most and park the other.

## Step 2: Map the shortest path

Draw the steps a user takes from opening the app to getting the result. Count the screens. Everything on that path is a candidate for the MVP, and everything off the path needs a good reason.

For the invoice example the path may be: open the app, add a client, add line items, send. That is the core. Recurring invoices, tax reports and a dashboard of income are not on the path.

## Step 3: Sort every idea into three groups

Take your whole feature list and sort each item.

1. **Must have.** Without it, the core job cannot be done, or the app is unsafe or unusable.
2. **Should have later.** Makes the product better once people already use it.
3. **Nice to have.** Interesting, but you have no evidence anyone needs it.

Apply a simple test to each must-have: "If we shipped without this, would the first user be unable to finish the job?" If the answer is no, it is not a must-have.

## What usually belongs in the first version

Most MVPs end up with some of these, depending on the product.

- **The core flow.** The path from step two, built carefully.
- **Authentication, if the data is personal.** Email and password, a one-time code or a social login. Keep it to one method at first. See [mobile app authentication options](/blog/mobile-app-authentication-options).
- **A place to see results.** A list, a confirmation screen or a history.
- **Basic error and empty states.** What the screen shows when there is no data, no connection or a failure.
- **Push notifications, only if the job depends on timely alerts.** Otherwise skip them.
- **Analytics and crash reporting.** You need to see what users do and what breaks. This is part of the MVP, not an extra.
- **A privacy policy and a way to delete an account.** Required by the app stores in most cases. See [App Store rejection reasons](/blog/app-store-rejection-reasons).
- **A simple admin view.** A way for your team to see and fix data, even if it is just a protected page or a database tool.
- **A feedback route.** A link or button that lets users tell you what went wrong.

## What usually can wait

- Social features, comments, sharing and followers.
- Multiple user roles and complex permissions, unless the job needs two roles to function.
- Custom themes, dark mode polish and extensive settings.
- Multiple languages and currencies, unless your launch market needs them.
- Full offline mode. Some apps need it from day one, such as field tools in areas with poor coverage, but many do not. See [offline-first mobile apps](/blog/offline-first-mobile-apps).
- Gamification, badges and referral systems.
- Advanced search and filtering.
- Every platform. Launching on one platform is a valid MVP choice if your first users mostly share it.
- A native feel for every edge case. A cross-platform framework gets you to market sooner for many products.

None of these is bad. They are expensive guesses until users prove otherwise.

## Build manually first where you can

Not every part needs code. Ways to test demand with less building:

- **Concierge approach.** Do the service by hand behind a simple app front end, and automate once the pattern is clear.
- **Third-party services.** Use a hosted payment page, an authentication provider or a no-code form for the pieces that are not your differentiator.
- **Manual back office.** Approve orders or verify documents by hand at first.

The risk is that shortcuts can become a mess if they are not replaced. Note which parts are temporary, and plan their replacement once the idea proves out.

## Choose the platform and technology

Pick based on where your first users are and what the core job needs.

- If you need both iOS and Android and the app is mostly forms, lists and content, a cross-platform framework such as [Flutter](/technologies/flutter) or [React Native](/technologies/react-native) can cover both from one codebase.
- If the job depends on deep platform features, such as advanced camera work, Bluetooth or background processing, native may be required for part of it.
- If the idea is still unproven, a mobile-friendly web app can test demand with less build effort, although some features are better on a device.

Our overview of [MVP development](/services/mvp-development) and [SaaS development](/services/saas-development) explains how teams scope first versions. For cost reasoning, see [MVP development cost](/blog/mvp-development-cost).

## Define success before you build

Decide what result would make you continue. For example:

- How many people complete the core job in their first week?
- How many return a second time?
- How many say they would be disappointed if the app disappeared?

Do not use the number of downloads as the only measure. Downloads show curiosity, not value. Choose a measure that tracks the job being done. Set the thresholds yourself, based on your business, not on a figure from a blog post.

## Keep scope under control

Scope grows through small yeses. Habits that stop it:

1. **Write the core-job sentence at the top of every planning document.**
2. **Keep a "later" list.** Ideas go there with a note, not into the build. Nothing is lost, and people feel heard.
3. **Time-box the build.** Fix the number of weeks, then adjust scope, not the date, when something takes longer.
4. **Show working software often.** Seeing the real thing helps people agree what can wait.
5. **Make one person the decision maker** on scope.

## After the MVP ships

Talk to your first users, watch the analytics, and review support messages. Sort what you learn:

- Problems in the core flow come first.
- Requests that many different users make come next.
- One-off requests wait.

Then plan the second version based on evidence. If you need a longer view of the whole project, read our guide to the [mobile app development process](/blog/mobile-app-development-process).

## Questions people ask

### How many features should an MVP have?

Few enough that the core job is clear and the build is short. There is no right number. Test each feature against whether the first user can finish the job without it.

### Should an MVP be on iOS, Android or both?

Choose by where your first users are. If you cannot tell, a cross-platform framework lets one team cover both, though it still takes planning for each store.

### Is a no-code app a good MVP?

It can be, for testing demand. Watch for limits as you grow. See [low-code app development platforms](/blog/low-code-app-development-platforms) for when they stop being enough.

### How polished should an MVP be?

Polish the core flow and leave the edges rough. Users forgive missing features more readily than a confusing or unreliable main path.

If you want help scoping and building a first version, see [our MVP development service](/services/mvp-development) and tell Hicaso what you want to test.
