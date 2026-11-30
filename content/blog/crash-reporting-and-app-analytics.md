---
headline: Crash reporting and app analytics: how to set them up and what to watch
seoTitle: Crash Reporting and App Analytics Setup — Hicaso
description: Set up crash reporting and product analytics for a mobile app, name your events well, and know what to check in the first days after release.
category: mobile
date: 2027-10-04
keyword: crash reporting
---

Crash reporting tells you when the app breaks and where. Product analytics tells you what people do inside it. Set up both before your first public release: add a crash reporting SDK such as Firebase Crashlytics or Sentry, upload the symbol files with each build, define a short list of analytics events, and review both after every release.

They answer different questions, so use them together. A crash report says "this screen failed on this device". Analytics says "people stop at this step". You need the first to keep users and the second to grow them.

## What crash reporting captures

A crash reporter installs a handler in your app. When the app crashes, or when you log a handled error, it records:

- The **stack trace**, the chain of function calls at the point of failure.
- **Device and OS details**: model, OS version, free memory, orientation and app version.
- **Breadcrumbs**: a trail of recent events, such as screens opened and network calls, before the failure.
- **Custom keys and a user ID** that you attach, so you can find out who was affected.
- A grouped issue, with a count of events and affected users.

Common tools are Firebase Crashlytics, Sentry and the platform's own reporting: Xcode Organizer and App Store Connect for iOS crash data, and Android vitals in Google Play Console. The platform reports need no SDK, but SDK-based tools give you more context and faster alerts. Many teams use an SDK tool and also check the store consoles.

### Crashes you will see

- **Native crashes:** null references, out-of-memory kills, and threading errors.
- **Language-level exceptions:** uncaught errors in Dart or JavaScript.
- **ANRs on Android:** "Application Not Responding" events, where the main thread was blocked too long. Google Play Console tracks these in Android vitals.
- **Non-fatal errors:** exceptions you catch and log, such as a failed API call. These do not crash the app, but they show where users hit trouble.

## Set up crash reporting

1. **Add the SDK** for your framework by following the official documentation. Crashlytics and Sentry both have guides for Android, iOS, Flutter and React Native.
2. **Initialize it early,** at app start, so crashes during startup are caught.
3. **Upload symbols and mapping files on every release build.** Without them, stack traces show scrambled names or memory addresses. On iOS you upload dSYM files. On Android, with R8 or ProGuard enabled, you upload the mapping file. For React Native, upload source maps. For Flutter, upload debug symbols when you build with obfuscation. Automate this step in CI so no release goes out without it.
4. **Attach context.** Set the app version, build number and environment, and a user identifier that is not personal data, such as an internal ID, so you can see how many users each issue touches.
5. **Capture handled errors** for the key flows: login, payment, sync and uploads.
6. **Route alerts.** Send new or spiking issues to a channel your team reads, and decide who owns triage.
7. **Test it.** Trigger a test crash in a release-like build and confirm it appears with a readable trace.

## Set up product analytics

Analytics tools record **events**, which are actions with properties. Examples are Firebase Analytics (Google Analytics for Firebase), Mixpanel, Amplitude and PostHog. They can group events into funnels, retention views and user segments.

### Plan the events before you code

A tracking plan is a simple table:

| Event | When it fires | Properties |
|---|---|---|
| `sign_up_completed` | Account created | method |
| `onboarding_step_viewed` | Each onboarding screen | step number |
| `item_added_to_cart` | User adds an item | item category |
| `checkout_started` | Checkout opens | item count |
| `purchase_completed` | Payment succeeds | plan |

Rules that save time later:

- Use one naming style, such as lowercase with underscores, and keep to it.
- Name events after actions the user takes, not after screens or code.
- Track the steps of your main funnel, so you can see where people drop off.
- Track a small, useful set. A hundred events nobody reads are noise.
- Keep properties consistent across events and platforms, so iOS and Android data line up.
- Decide which events are conversions and mark them.

### Respect privacy

Analytics and crash tools collect device data, and sometimes more. You need to handle that with care.

- Declare what you collect in the **App Store privacy details** and the **Google Play Data safety** section, including data collected by third-party SDKs.
- On iOS, if you track users across other companies' apps and sites, you need the App Tracking Transparency prompt. Analytics inside your own app, with first-party data, generally does not.
- Follow consent rules for your audience, such as GDPR in Europe and the UK. This may mean asking before collecting analytics, and honoring opt-outs.
- Do not send personal data such as names, emails or phone numbers as event properties, unless you have a reason and a legal basis. Scrub it from crash logs and breadcrumbs too.

Ask a qualified adviser about your specific obligations. This article is not legal advice.

## What to watch after release

The first days after a release matter most. Check these on a routine.

### Stability

- **Crash-free users and sessions** for the new version, compared with the previous one. Both Crashlytics and Google Play Console report this. A drop after a release signals a regression.
- **Top crashes by affected users**, not just by count. One user crashing in a loop can inflate a count.
- **New issues** that appeared in this version.
- **ANRs and slow starts** on Android, and hangs on iOS. Startup problems also show up in [app startup time](/blog/improve-app-startup-time) work.
- **OS and device patterns.** If an issue only affects one OS version or one phone model, you may have a compatibility problem.

Use a **staged rollout** to limit risk. On Google Play, release to a small share of users and widen if the numbers look healthy. On iOS, phased release for automatic updates does the same job. If a bad crash appears, halt the rollout, fix and ship a new build. Our [force update](/blog/force-update-mobile-app) post covers the next step when old versions must retire.

### Behavior

- **Activation.** How many new users complete the first meaningful action, such as creating a first item or completing a purchase?
- **Funnel drop-offs.** Which step loses the most people? Compare funnels by platform.
- **Retention.** Do users come back after a day, a week, a month? Group them by sign-up week to see if changes helped.
- **Feature use.** Which features are used, and which are ignored?
- **Errors that users see.** Count handled errors in key flows, such as failed payments or failed uploads.

### Store signals

- **Ratings and reviews.** Read them. Reviews often describe a bug before your crash tool shows a pattern.
- **Android vitals** in Play Console, which include crash and ANR rates, with thresholds that Google can use when ranking apps. Check the current documentation for exact limits.
- **App Store Connect analytics and the Xcode Organizer** for crashes, energy and launch metrics.

## Connect issues to action

Collecting data only helps if it leads to work.

1. **Triage weekly,** or after each release. Classify issues as fix now, fix soon or monitor.
2. **Fix by impact.** Rank by users affected and the importance of the flow, not by how interesting the bug is.
3. **Write a regression test** for each fixed crash. See [mobile app testing strategy](/blog/mobile-app-testing-strategy).
4. **Link crash reports to your issue tracker,** so the report, the fix and the release version stay connected.
5. **Review analytics with a question,** such as "why do new users not finish onboarding?", then change something and measure again.
6. **Plan ongoing support.** Releases need someone watching them. Our [maintenance and support](/services/maintenance-support) service covers monitoring, fixes and OS updates.

If you also need performance data, Firebase Performance Monitoring, Sentry and the platform profilers show slow screens and network calls.

## Common mistakes

- Forgetting to upload symbols, so reports are unreadable.
- Tracking too many events with no plan, or inconsistent names across platforms.
- Sending personal data in events and logs.
- Looking at averages instead of the worst-affected users.
- Skipping staged rollouts, so a bad build reaches everyone at once.
- Having no owner for alerts, so nobody sees them.

## Questions people ask

### Do I need both Crashlytics and Sentry?

No. One crash reporting tool is enough for most teams. Choose based on your framework support, alerting and how well it fits your issue tracker, and use the store consoles as a second source.

### Is Firebase Analytics enough for product analytics?

It covers basic events and funnels, and you should check Google's current pricing and limits. Teams that want deeper retention, cohort and session analysis often add a dedicated product analytics tool, so compare features and pricing pages for the current offer.

### Why are my crash reports unreadable?

Almost always because symbol or mapping files were not uploaded for that exact build. Re-upload the dSYM, mapping or source map for the release, and automate it in CI.

### Does analytics slow my app down?

A well-configured SDK adds little overhead, but each SDK adds size and startup work. Measure startup time before and after adding one, and initialize non-essential tools after the first screen appears.

If you want a team to build the app and set up monitoring from the first release, see [our mobile app development service](/services/mobile-app-development), and Hicaso can scope it with you.
