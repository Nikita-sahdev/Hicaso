---
headline: App Store rejection reasons and how to pass review the first time
seoTitle: App Store Review Guidelines: Why Apps Get Rejected — Hicaso
description: The common reasons apps fail App Store review, from crashes and broken links to payments and privacy, with a pre-submission checklist.
category: mobile
date: 2027-05-21
keyword: app store review guidelines
---

Apps are most often rejected from the App Store because they crash or have broken features, ask for permissions or data without a clear reason, break rules on payments and accounts, or have incomplete metadata and missing review information. Nearly all of these are avoidable if you test the release build and read Apple's App Store Review Guidelines against your feature list before you submit.

This post groups the common rejection causes, explains what reviewers look for, and ends with a checklist. Always confirm details against the current guidelines on developer.apple.com, because Apple updates them regularly.

## How review works

When you submit a build in App Store Connect, it goes into a review queue. A reviewer, supported by automated checks, installs the app and uses it. They check it against the App Store Review Guidelines, which cover safety, performance, business, design and legal rules.

If something fails, you get a message in App Store Connect that names the guideline section and describes the issue. You can fix and resubmit, or reply in the Resolution Center to explain, or appeal through Apple's process. Read the message closely, because it usually says exactly what to change.

## Performance and completeness

This is the most basic category and a common source of rejections.

- **Crashes and bugs.** A reviewer who hits a crash on launch or a dead button will reject the build. Test the exact release build, not only a debug build.
- **Placeholder content.** Lorem ipsum, empty screens and "coming soon" sections signal an unfinished app.
- **Broken links.** The support URL, privacy policy link and any in-app links must open real pages.
- **Needs a login but offers no way in.** If the app requires an account, give the reviewer a working demo account in the review notes. This one is easy to forget and trips up many first submissions.
- **Backend not live.** If the server is down or still pointing at a test environment during review, the app looks broken.
- **Minimum functionality.** An app that is little more than a website in a wrapper, or a thin template with no real use, can be rejected for offering too little value.

## Payments and in-app purchases

Rules on payments are strict and change across regions, so read the current text of the guidelines for your case.

- **Digital goods and subscriptions** generally must use Apple's in-app purchase system when they are consumed inside the app. Linking customers to an outside payment page for digital content has specific rules that differ by country, so check the current position before designing the flow.
- **Physical goods and real-world services** such as a delivery or a booking usually use other payment methods.
- **Subscription clarity.** The price, billing period and how to cancel must be shown clearly before the user commits. Add a way to restore purchases.
- **Hiding paid features** or unlocking content through undisclosed means can lead to rejection.

If your business model involves selling content or access inside the app, settle the payment approach with the guidelines open before you build it.

## Privacy and data

Privacy is a growing source of rejections.

- **A privacy policy link** is required, both in the metadata and usually inside the app.
- **App privacy details.** In App Store Connect you declare what data the app and its third-party SDKs collect. Those answers must match reality. A mismatch between your declaration and the behavior of an analytics or advertising library is a real risk.
- **Purpose strings.** For protected resources such as the camera, microphone, location, contacts and photos, the app must include a usage description in its configuration file that explains why it asks. A vague or missing string is a common rejection reason. Write it for the user: say what the feature does with the access.
- **Ask in context.** Prompting for permissions on the first launch with no explanation looks bad and can fail review. Ask when the user taps a feature that needs it.
- **Tracking.** If you track users across other companies' apps and websites, the app tracking transparency prompt and its rules apply. Check Apple's documentation on that framework.
- **Account deletion.** If users can create an account in the app, they must be able to start deleting that account from within the app.

## Sign in and accounts

- If your app uses a third-party or social login as the main way to sign in, check whether the current guidelines require you to offer an equivalent privacy-focused option, such as Sign in with Apple. The rule has exceptions, so read the exact wording for your situation.
- Do not force people to register when the core of the app works without an account.
- Avoid asking for more personal details than the feature needs.

## User-generated content and safety

Apps with social features, comments, chat or uploads have extra requirements. Expect to need:

1. A way to report offensive content.
2. A way to block abusive users.
3. A way to filter objectionable material.
4. Published contact details so people can reach you.

Without these, an app with user-generated content is likely to be rejected.

## Design and misleading behavior

- **Copying another app's name, icon or look** leads to rejection under the rules on intellectual property and spam.
- **Misleading descriptions and screenshots.** Store screenshots should show the real app. A listing that promises features that are not there will be flagged.
- **Hidden or undocumented features.** Anything in the build that was not described in review notes, or code that changes the app's behavior after approval, is a serious problem.
- **Poor use of system features.** For example, using push notifications for advertising without opt-in, or misusing background modes.
- **Rating mismatch.** Choose an honest age rating by answering the questionnaire accurately.

## Metadata problems

Easily fixable but still blocking:

- App name or subtitle that includes unrelated keywords or the names of other brands.
- Screenshots in the wrong sizes or showing devices not supported.
- Missing support URL.
- Keyword field stuffed with competitor names. See [app store optimization basics](/blog/app-store-optimization-basics) for what to put there instead.
- Beta labels or "test" text left in the listing.

## Pre-submission checklist

Run through this on the exact build you plan to submit:

1. Install the release build through TestFlight on a real device, then use every main flow once.
2. Confirm the production server is live and the demo account works.
3. Check all links in the app and the listing.
4. Review each permission prompt and its purpose string.
5. Match your App Privacy answers to what each SDK in the app really collects.
6. Verify account deletion, restore purchases and subscription disclosure where they apply.
7. Remove placeholder content and debug menus.
8. Fill the App Review notes with the demo login, steps for any hardware or region-specific feature, and anything unusual a reviewer might miss.

Our guide to [publishing an app to the App Store](/blog/publish-an-app-to-the-app-store) covers the submission steps around this checklist. If your app is in a regulated area, [healthcare](/industries/healthcare) and [fintech](/industries/fintech) apps carry extra expectations around data and claims, so involve the people who own compliance early.

## If you are rejected

1. Read the message and the cited guideline section fully.
2. Reproduce the problem yourself if it is a bug.
3. If the reviewer misunderstood, reply in the Resolution Center with clear steps and, where useful, a short screen recording.
4. If you disagree with a rule's application, you can use the appeal process.
5. Fix everything the message lists, not only the first item, before resubmitting.

A rejection is not a penalty on your account. It is a to-do list.

## Questions people ask

### How long does App Store review take?

It varies. Many submissions are reviewed within a day or two, but timing depends on queue length and the complexity of your app, so check the current status on Apple's developer pages and keep buffer in your launch plan.

### Can I submit again after a rejection?

Yes. Fix the issues, upload a new build if needed, and resubmit. If the issue was only metadata, you can often update it without a new binary.

### What is the most common reason for rejection?

Crashes, bugs and incomplete apps are very common, along with missing demo accounts and privacy-related problems. Testing a release build and filling the review notes carefully prevents most of them.

### Do updates go through review too?

Yes. Every new version goes through App Review, so a small fix still needs time in your schedule.

If you want a team to take an app through release with you, see [our mobile app development service](/services/mobile-app-development) and ask Hicaso for help.
