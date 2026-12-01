---
headline: Over-the-air updates in React Native: how they work and what the stores allow
seoTitle: OTA Updates in React Native: How They Work — Hicaso
description: How over-the-air updates ship JavaScript changes to a React Native app without a store release, what they cannot change, and the store rules.
category: mobile
date: 2028-01-05
keyword: ota updates react native
---

An over-the-air (OTA) update in React Native replaces your app's JavaScript bundle and assets on a user's phone without a new store release. The installed app checks an update server at launch, downloads the new bundle, and runs it the next time it starts.

It is useful for fixing bugs and small changes quickly, but it cannot change native code, and both Apple and Google have rules about what an update may do. Understanding the limits is what keeps it a safe tool and not a source of store rejections or crashes.

## What actually gets updated

A React Native app has two layers:

- **The native shell.** Compiled iOS and Android code, native modules, permissions, icons, the app configuration and the React Native runtime itself. This ships through the App Store and Google Play.
- **The JavaScript bundle and assets.** Your screens, business logic and bundled images, packaged as a file the shell loads and runs.

OTA updates replace only the second layer. The shell stays as installed. At startup the app asks an update service whether a newer bundle exists for this build, downloads it, and loads it either immediately or on the next launch.

This is why OTA works for React Native and not for fully compiled native code. The JavaScript is interpreted at runtime, so it can be swapped.

## What you can ship over the air

Good candidates:

- Bug fixes in screens and logic.
- Copy and text changes.
- UI tweaks and layout fixes.
- New screens or flows built with libraries already in the installed app.
- Updated bundled images and JSON data.
- Changes to API calls and feature flags.

## What needs a store release

You cannot ship these over the air, because they change the native shell:

- Adding or upgrading a native module or library with native code.
- Changing permissions, entitlements or `Info.plist` and `AndroidManifest.xml` values.
- Upgrading React Native or the Expo SDK.
- Changing the app icon, splash configuration or app name.
- Changes to native build settings, such as deployment targets.

If a new JavaScript bundle calls a native module the installed app does not contain, the app will crash or the feature will fail. This is the most common OTA mistake, and it is why updates must be matched to compatible builds, covered below.

## The main options

### Expo Updates and EAS Update

Expo provides `expo-updates` in the app and the EAS Update service to publish bundles. You can use it in a React Native project that is built with Expo tooling, and you can add it to existing projects with some configuration. It supports channels and branches, so you can publish an update to a staging channel first, and a runtime version setting that ties updates to compatible native builds. See our post on [Expo vs bare React Native](/blog/expo-vs-bare-react-native) and [React Native with Expo](/blog/react-native-with-expo) for how that choice affects things. Check the current Expo documentation for setup details, because configuration names change.

### CodePush

CodePush was Microsoft's OTA service, part of App Center. Microsoft retired App Center, so teams that relied on it have had to move to another service or to a self-hosted alternative. If an older tutorial tells you to use App Center CodePush, check whether it is still available before you start. Open-source servers compatible with the CodePush client exist, but you then operate them yourself.

### Self-hosted or other services

Some teams host their own update server using the open Expo Updates protocol, or use commercial and open-source alternatives. This gives more control over storage, region and cost, and more operational work.

Whichever you choose, compare: how updates are signed, how you roll back, how rollouts are staged, what analytics you get, and what happens when the update server is unreachable.

## Runtime versions and compatibility

The central safety idea is a **runtime version** or equivalent fingerprint: a label for the native shell. An update is delivered only to builds with a matching label.

1. You build and submit a store release. It has runtime version A.
2. You publish OTA updates targeted at runtime A. Every installed build with A can receive them.
3. You add a native module and need a new store build. You change the runtime to B.
4. Updates published for B reach only builds with B. Users still on A continue to receive A updates until they upgrade.

Get this wrong and a bundle reaches a shell that cannot run it. A habit that helps: change the runtime version whenever any native dependency, permission or native config changes, and automate a check in your CI pipeline. Our [cloud and DevOps](/services/cloud-devops) work often covers this kind of release pipeline.

## What the stores allow

This is the part to read carefully, because it has real consequences.

**Apple.** The App Store Review Guidelines address downloading code. As written, apps should not download or run code that changes the app's primary purpose or adds features not reviewed, with an exception for interpreted code run by Apple's built-in frameworks, which is how React Native's JavaScript engine fits. In plain terms, using OTA to fix bugs and make modest changes is widely done, and using it to turn a reviewed app into a different one is not allowed. Read the current text of the guidelines, in the section on software requirements, because wording is updated.

**Google.** Play's policies restrict apps that modify or update themselves outside Google Play's update mechanism, and they allow interpreted code run in a way that does not violate other policies, such as JavaScript in a runtime. As with Apple, the line is that updates should not change the app's declared purpose or bypass review of what it does. Check the current Play policy on device and network abuse.

Practical rules that keep you on the right side:

- **Do not use OTA to add features that would have changed your review**, such as a new payment flow, a new kind of content or a different purpose.
- **Keep the store listing accurate.** What the app does after an update should still match what you declared.
- **Do not bypass store billing.** Adding a digital purchase flow over the air to avoid review is exactly what the rules target. See [payments in mobile apps](/blog/payments-in-mobile-apps).
- **Treat anything affecting privacy or permissions as a store release.** Declarations such as data collected must stay true.
- **Re-read the policies yearly.** They change.

None of this is legal advice, and rules differ in detail by platform, so confirm against the official documents.

## Rollout, rollback and safety

OTA gives you speed, and speed without controls breaks apps. Build these in:

1. **Staging first.** Publish to a test channel and verify on real devices, using the release build.
2. **Staged rollout.** Send the update to a small share of users and watch crash reports before widening.
3. **Rollback.** Know how to revert to the previous bundle, or to the embedded bundle in the app. Practice it.
4. **Fallback to the embedded bundle.** If a downloaded update fails to load, the app should start with a known-good bundle and not a blank screen. Expo Updates and similar tools have this behavior, but confirm it in your setup.
5. **Code signing of updates.** Verify that the app only accepts bundles signed by you, so a compromised server or network cannot push code to your users.
6. **Monitoring.** Tag crash reports with the update ID, so you can see whether an update caused a spike. See [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics).
7. **Control when it applies.** Decide whether the update loads on next launch or interrupts the session. Reloading mid-task can surprise users.

## OTA and forced updates

OTA does not replace store releases. When the native layer must change, you still need users to install a new version, and you may need to block very old ones. Our post on [force update for mobile apps](/blog/force-update-mobile-app) covers minimum-version checks, and the two tools work together: OTA for quick JavaScript changes, forced updates for native compatibility.

## A simple release process with OTA

1. Merge a change and run tests.
2. If it touches native code or configuration, build and submit a store release with a new runtime version.
3. If it is JavaScript only, publish an OTA update to the staging channel.
4. Test it on a device with the matching release build.
5. Promote it to production for a small share of users.
6. Watch errors and crashes, and widen the rollout.
7. Keep a record of what shipped, to which runtime.

This fits well with a [mobile app development](/services/mobile-app-development) workflow where releases are frequent and small.

## Questions people ask

### Is OTA update allowed by Apple?

Apple's guidelines allow interpreted code such as React Native JavaScript to be updated, as long as the update does not change the app's primary purpose or add unreviewed functionality. Read the current guideline text, and use OTA for fixes and modest changes.

### Can I update native code with OTA?

No. OTA replaces only the JavaScript bundle and assets. Any change to native modules, permissions or native configuration needs a new store build.

### Is CodePush still available?

Microsoft retired App Center, which hosted CodePush, so you should check for current alternatives, such as EAS Update, other hosted services or a self-hosted server.

### Does OTA work with Flutter?

Flutter compiles Dart to native code for release builds, so it does not support swapping code over the air in the same way. Third-party solutions exist, but check their store-policy implications carefully before using them.

If you want a team to set up a safe release and update pipeline for your React Native app, see [our React Native development](/technologies/react-native) and tell Hicaso what you need.
