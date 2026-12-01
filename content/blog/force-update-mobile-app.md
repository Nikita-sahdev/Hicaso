---
headline: Force update for mobile apps: minimum versions, prompts and store rules
seoTitle: Force Update for Mobile Apps: How to Do It — Hicaso
description: How to make users update your app: minimum version checks, soft and hard update prompts, Android in-app updates and store review rules.
category: mobile
date: 2027-12-27
keyword: force update app
---

To force an app update, your app asks a server what the minimum supported version is at launch, compares it with its own version, and blocks the user with an update screen if it is too old. A softer version shows a dismissible prompt instead of blocking.

You need this because users do not update on your schedule. Old versions stay in the wild for months, and every old version is a version your backend must still support.

## Why you need an update strategy

Without one, you face problems that grow over time:

- **Backend breakage.** You change an API and old apps crash or show wrong data.
- **Security fixes that do not reach users.** A vulnerability is patched in version 4, but many people are still on version 2.
- **Payment or legal changes.** A new terms screen, tax rule or gateway change that older versions cannot handle.
- **Support cost.** Your team cannot reproduce a bug that only exists in a version nobody should be using.
- **Feature gaps.** New features that need the latest client do not reach everyone.

The goal is not to make everyone update immediately. It is to be able to say, "versions below this are no longer supported", and to make that true.

## Soft updates and hard updates

There are two basic behaviors, and most apps use both.

| | Soft update | Hard (forced) update |
|---|---|---|
| What the user sees | A dismissible prompt, banner or dialog | A full-screen block with an update button |
| Can they continue? | Yes | No, until they update |
| Use when | A new version is available but old still works | The old version is unsafe or incompatible |
| Risk | Users ignore it | Users are frustrated, or stuck if the store has not yet rolled out the new version |

Use hard updates sparingly. Reserve them for cases where continuing would cause harm, data loss, security risk or a broken experience.

Many teams add a third level: a **recommended** update that nags more strongly over time, for example showing the prompt on every launch after a certain date.

## How a minimum version check works

The mechanism is simple, and it is the same on iOS and Android.

1. **Publish version rules on a server you control.** For example, a small JSON response from your API with the latest version, the minimum supported version and the store links per platform.
2. **Fetch it on app launch** and when the app returns to the foreground.
3. **Compare versions** with the installed one. Compare numeric parts properly, so 1.10.0 is newer than 1.9.0, not older as a string comparison would say.
4. **Show the right screen**: nothing, a soft prompt or a blocking screen.
5. **Open the store listing** when the user taps update.

A configuration like this could look like:

```json
{
  "ios":     { "latest": "3.2.0", "minimum": "3.0.0" },
  "android": { "latest": "3.2.0", "minimum": "3.0.0" }
}
```

You can serve it from your own API, or from a remote configuration service. Firebase Remote Config is a common choice, covered in our post on [Firebase pros and cons](/blog/firebase-pros-and-cons). The benefit of remote config is that you can change the rules without releasing a new app.

Use the build number, not just the marketing version, if you ship several builds with the same version name.

## Android: the in-app updates API

Google Play offers an **in-app updates** API in the Play Core libraries that lets the app prompt for an update inside the app and handle download and install.

- **Flexible updates** let the user keep using the app while the update downloads, then ask them to restart.
- **Immediate updates** show a full-screen flow and block the app until the update installs.

The API tells you whether an update is available and, on supported devices, how old it is, so you can decide when to prompt. It works only for apps installed from Google Play, so side-loaded or test builds behave differently. See the [Android in-app updates documentation](https://developer.android.com/guide/playcore/in-app-updates) for the current method names.

React Native and Flutter have community packages that wrap this API. Check that the one you choose is maintained for current Android versions.

## iOS: no built-in equivalent

On iOS there is no official in-app update API like Android's. The usual approach is:

1. Your app checks your own version rules, or looks up the app's current version through the iTunes lookup endpoint.
2. If an update is needed, it shows your own screen.
3. The button opens the App Store listing for your app, using its store URL.

Because the lookup can lag behind a phased release, an app might be told a new version exists that the store does not yet show to this user. For that reason many teams prefer their own server-side rules, which they flip only when the release is available to everyone.

If you use phased release in App Store Connect or staged rollouts in Play Console, wait until the rollout reaches everyone before raising the minimum version. Otherwise some users will see a forced update screen for a version they cannot yet download.

## Store review rules and good behavior

Both stores allow update prompts, and they care about how you behave.

- **Do not mislead.** Describe what the update does honestly. Avoid pressure tactics or false claims.
- **Do not block unrelated functions without reason.** A forced update for a genuine compatibility or security reason is reasonable. Blocking users to push an unwanted redesign draws complaints and bad reviews.
- **Link to the correct store page.** A broken link or one pointing to another app will be flagged.
- **Keep your app functional during review.** If the reviewer's build is blocked by a hard update screen because the server says the minimum is a version that is not yet public, the review can fail. Make sure the review build never hits a forced update.
- **Respect platform conventions.** Follow the current App Store and Google Play policies. Check them on [Apple's guidelines](https://developer.apple.com/app-store/review/guidelines/) and Google's Play policy pages.

See [app store rejection reasons](/blog/app-store-rejection-reasons) and [Google Play rejection](/blog/google-play-app-rejection) for common review problems.

## Designing a good update screen

A forced update is already a bad moment for the user, so make it clear and short.

- **Say why**, in one sentence: "This version is no longer supported. Update to keep using the app."
- **Offer one clear button** that goes to the store.
- **Do not show an error code** without context.
- **Keep it accessible** with readable text, large buttons and screen reader support. See [mobile app accessibility](/blog/mobile-app-accessibility).
- **Do not trap offline users.** If the version check fails because there is no network, let the user continue with cached data rather than blocking, unless the app cannot function.
- **Log it.** Track how many users see the screen and how many update, so you can judge the effect.

## Backend practices that reduce the need for forced updates

The best forced update is the one you never need.

- **Version your API** and support the old version for a defined period.
- **Make changes backward compatible.** Add fields instead of renaming them, and ignore fields the client does not know.
- **Use feature flags** to turn new behavior on only for versions that support it.
- **Announce an end date.** Warn users with soft prompts weeks ahead, then raise the minimum.
- **Watch the version distribution** in your analytics, and raise the minimum only when the share on old versions is small. See [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics).
- **Test old clients.** Keep a QA routine that runs the previous version against the new backend, as part of your [QA testing](/services/qa-testing).

## Questions people ask

### How do I force users to update my app?

Serve a minimum supported version from your server, check it when the app launches, and show a blocking screen with a link to the store when the installed version is lower. Test it before each release.

### Does Apple allow forced updates?

Apple allows apps to ask users to update, and a forced update for a genuine compatibility or security reason is common. Keep the message honest, link to your real App Store page, and make sure reviewers are not blocked.

### What is the difference between flexible and immediate updates on Android?

A flexible update downloads in the background while the user keeps using the app. An immediate update is a full-screen flow that blocks the app until it finishes.

### When should I raise the minimum version?

After the new version is available to all users in the store and your analytics show few people remain on the old one. Give notice with a soft prompt first.

If you want help building release and update controls into your app, see [Hicaso's maintenance and support service](/services/maintenance-support).
