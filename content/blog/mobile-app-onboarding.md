---
headline: Mobile app onboarding: get people to the core action fast
seoTitle: Mobile App Onboarding: What to Ask For and When — Hicaso
description: How to design app onboarding that reaches the first useful action quickly: what to ask for, when to ask, and how to measure it.
category: mobile
date: 2027-11-15
keyword: app onboarding
---

Good app onboarding gets a new user to the first moment of value as fast as possible, and asks for as little as possible before that point. Work out the one action that shows people why the app is worth keeping, then remove or postpone everything standing between the install and that action.

Most onboarding flows fail because they are built around what the company wants to know, not around what the user wants to do. This guide covers how to decide what to ask for, when to ask, and how to tell whether it is working.

## Start with the core action

Before designing a single screen, write down the "first value" moment in one sentence. Examples:

- A budgeting app: the user sees their spending in one place for the first time.
- A food delivery app: the user finds a restaurant that delivers to their address.
- A fitness app: the user finishes a first short workout.
- A team chat app: the user sends a message to a colleague.

This is sometimes called the activation event. Everything in onboarding either moves the user toward it or gets in its way. Questions to ask about every step:

1. Does the user need this to reach the core action?
2. If not, can it wait until later?
3. If we skip it, what breaks?

Often the honest answer is that nothing breaks. Many sign-up fields exist because a marketing team wanted them, not because the app needs them.

## What to ask for, and when

Order matters more than most teams expect. A useful rule is to ask for each thing at the moment the user can see why you need it.

### Account creation

Letting people try the app before creating an account is one of the strongest options, where the product allows it. A shopping app can show products, a content app can show articles and a tool can offer a sample project. Ask for an account when the user wants to save, buy, sync or share.

When you do need an account:

- Offer sign in with Apple, Google or phone number where it fits your audience. Apple's App Store rules require Sign in with Apple in some cases when you offer other third-party sign-in options, so check the current guideline for your app.
- Ask for the minimum: an email or phone number, and perhaps a password. Move name, photo and preferences later.
- Support autofill and password managers.
- For one-time passwords, see our post on [React Native OTP login](/blog/react-native-otp-login).

### Permissions

Permission prompts are the most costly thing to waste. On iOS, if a user denies a permission, the app cannot show the system prompt again, and the person has to change it in Settings. Android has similar rules after repeated denials.

So do not fire notifications, location, camera and contacts prompts at launch. Instead:

1. **Ask in context.** Request camera access when the user taps "scan", and location when they tap "find near me".
2. **Use a pre-prompt.** A short screen of your own explains the benefit in plain words, with a clear "Not now" option. Only if they agree do you trigger the system dialog. This protects your one chance.
3. **Handle denial.** Keep the app useful without the permission, and offer a link to the system settings if the feature truly needs it.

Notifications deserve a note of their own. Ask after the user has seen something they would want to be told about, such as an order status or a reply. See [push notifications done right](/blog/push-notifications-done-right).

### Personalization questions

Quizzes and preference screens can improve the first experience, but only if the answers change what the user sees right away. If you ask "what are your goals?" and then show the same home screen to everyone, you have added friction for nothing.

Keep it to a few questions, make them skippable, and show progress. Never ask for something you will not use in the first session.

## Patterns that work

### Welcome carousel

A three-screen intro with illustrations is common, and most people skip it. If you keep one, make it short, let people skip it on the first screen, and focus on what the app does for them, not on its features list.

### Interactive walkthrough

Instead of describing the app, guide the user through doing the first task. Highlight the one button to tap, and let them succeed. This teaches by doing and gets them to the core action sooner.

### Empty states as onboarding

The first time a user opens a list, there is nothing in it. Use that empty state to explain what goes here and offer the action to add the first item. This is often more effective than a tour, because it appears exactly when it is relevant.

### Checklists

For apps with several setup tasks, a short checklist shows progress and lets users do things in their own order. Keep the list short and make each item clearly worth doing.

### Progressive disclosure

Show advanced features only after the basics are used. A new user does not need to see everything on day one.

## Patterns that hurt

- **Forced long tours** before the user can touch anything.
- **Asking for all permissions on the first screen.**
- **Mandatory account creation** for apps that could be browsed first.
- **A long profile form** with fields you will not use for weeks.
- **Dark patterns** such as hiding the skip button, pre-ticked consent boxes or confusing language. They hurt trust and can run into store policy and consumer-protection rules.
- **Pushing a paywall before the user sees any value.** If your app is subscription-based, show enough of the product first for the price to make sense.

## Design for the first run and the return

Onboarding is not only the first minute. Plan for:

- **Returning users who left midway.** Save progress and resume where they stopped.
- **Slow networks.** Show skeleton screens, not blank pages. For React Native, see [skeleton loading in React Native](/blog/skeleton-loading-in-react-native).
- **Errors.** A failed sign-up, an expired code or no connection should have a clear message and a way to retry.
- **Different entry points.** A user who arrives from a shared link should land on that content, not on a generic welcome. See [deep links explained](/blog/deep-links-explained).
- **Accessibility.** Screen readers, large text and clear contrast apply to onboarding too. See [mobile app accessibility](/blog/mobile-app-accessibility).

## Measuring onboarding

You cannot improve what you do not measure. Track each step as an analytics event and look at where people leave.

1. **Funnel.** Install, first open, each onboarding step, account created, core action completed. The biggest drop between two steps tells you where to look.
2. **Time to first value.** How long from first open to the core action.
3. **Permission outcomes.** How many people accept or deny each prompt, and at which screen.
4. **Cohorts.** Compare users by source, device and app version.
5. **Retention.** Do people who finish onboarding come back on the following days?

Use both numbers and observation. Watch five real people use the flow, either in person or through a remote session, and you will find issues no dashboard shows. When you change something, run an A/B test where you have enough users to see a difference, and otherwise ship one change at a time and compare before and after. Pair this with [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics) so you can separate design problems from technical ones.

## A simple onboarding plan

1. Define the core action in one sentence.
2. Map the shortest path from install to that action.
3. List every question and permission, and move each to the point where it is needed.
4. Let users try before signing up where possible.
5. Add empty states and one guided first task.
6. Instrument every step.
7. Review the funnel after launch and fix the largest drop first.

If you are building a first version, this plan fits well with a focused [MVP development](/services/mvp-development) scope, where every extra screen is a cost.

## Questions people ask

### How long should app onboarding be?

As short as it can be while still getting the user to the core action. If a step does not help them get there, move it or remove it. There is no ideal screen count.

### Should I require sign-up before showing the app?

Only if the app cannot work without an account. When it can, let people explore first and ask for an account when they want to save, buy or sync.

### When should I ask for notification permission?

After the user has done something that makes notifications obviously useful, such as placing an order or joining a conversation. Asking at launch usually gets a denial, which you cannot easily reverse on iOS.

### Do I need a welcome tour?

Often not. A guided first task and helpful empty states teach more than a slideshow people swipe past. If you add a tour, keep it skippable and short.

If you want a team to design and build an onboarding flow with you, see [our UI/UX design service](/services/ui-ux-design).
