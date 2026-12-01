---
headline: Deep links explained: universal links, app links and how to set them up
seoTitle: Deep Linking Explained: Universal & App Links — Hicaso
description: How deep links, iOS universal links and Android app links work, what to configure on your server and in your app, and how to test them.
category: mobile
date: 2027-10-20
keyword: deep linking
---

A deep link is a link that opens a specific screen inside a mobile app instead of just launching the app's home screen. On iOS the reliable version is called a universal link, on Android it is an app link, and both work by tying a normal https URL on your domain to your app.

If the app is installed, the link opens the right screen. If it is not, the same URL opens your website, so nobody lands on a dead end. That fallback is the main reason to prefer these over the older custom URL schemes.

## The three kinds of deep link

People use "deep link" for three different mechanisms, and mixing them up causes most of the confusion in project discussions.

| Type | Looks like | Works if app is missing | Verified by the OS |
|---|---|---|---|
| Custom URL scheme | `myapp://orders/42` | No, the link simply fails | No |
| Universal link (iOS) / app link (Android) | `https://example.com/orders/42` | Yes, opens the website | Yes |
| Deferred deep link | Same URL, handled after install | Yes, after the store visit | Depends on the tool |

**Custom URL schemes** are the oldest approach. Any app can claim any scheme, so they are not secure, and a browser cannot do anything useful with them when the app is missing. They are still handy for internal jumps, such as a payment app returning to yours.

**Universal links and app links** use real web URLs. The operating system checks a file on your domain to confirm that your app is allowed to handle that domain. Because the check passes, the link opens the app directly without a prompt.

**Deferred deep links** cover the case where the user taps a link, does not have the app, installs it from the store, and should still land on the right screen on first launch. The store does not pass the original URL along, so this needs extra help from a link-attribution service or your own matching logic.

## How universal links work on iOS

Three pieces have to agree.

1. **The association file.** You host a JSON file named `apple-app-site-association` on your domain under the `/.well-known/` path. It lists your app's identifier and which URL paths the app should handle.
2. **The entitlement.** In Xcode you add the Associated Domains capability to the app and add an entry in the form `applinks:example.com`.
3. **The app code.** When iOS opens the app from a link, your app receives the URL and has to route to the right screen. In SwiftUI that is an `onOpenURL` handler, and in UIKit it is the scene delegate's continuation of a user activity.

The file must be served over HTTPS, with no redirect in front of it, and iOS fetches it through Apple's infrastructure when the app is installed, so a change you make today may take time to reach devices. Check Apple's documentation on [supporting associated domains](https://developer.apple.com/documentation/xcode/supporting-associated-domains) for the current file format and path-matching options, because the format has changed over the years.

One behavior surprises people: if a user long-presses a universal link and chooses to open it in the browser, iOS remembers that choice for the domain. Do not assume every tap will open the app.

## How app links work on Android

The Android setup mirrors iOS.

1. **The Digital Asset Links file.** You host `assetlinks.json` under `/.well-known/` on your domain. It names your app's package and the SHA-256 fingerprint of the certificate that signs it.
2. **The intent filter.** In `AndroidManifest.xml` the activity that handles the link declares an intent filter with the `VIEW` action, the `BROWSABLE` category and your domain as the data host. Adding `android:autoVerify="true"` asks Android to verify the domain when the app is installed.
3. **The app code.** The activity reads the incoming intent's data and navigates.

The signing certificate is the usual stumbling block. If you use Play App Signing, Google re-signs your release, so the fingerprint in `assetlinks.json` must be the one Google uses, which you can find in the Play Console under app signing. A debug build signed with a different key will not verify against the production file, so test with a build signed like the real one. The [Android documentation on app links](https://developer.android.com/training/app-links) covers the current verification behavior.

## Routing inside the app

Receiving the URL is the easy half. The harder half is deciding what each URL does.

- **Write a single URL map.** List every path your app supports, such as `/orders/:id` and `/invite/:code`, and keep it in one place. Marketing, web and mobile teams should agree on it.
- **Mirror your website.** If the website already has `/orders/42`, use the same path in the app. Then every shared link works on both.
- **Handle logged-out users.** A link to a private screen should send the person to sign-in, then continue to the original destination.
- **Handle cold start and warm start.** The app may be closed or already running. Both paths must reach the same screen.
- **Fail gracefully.** If the item is deleted or the path is unknown, show a clear message and a way to the home screen, not a blank page.

In React Native, React Navigation lets you define a `linking` configuration that maps URL paths to screens, and the core `Linking` API gives you the initial URL and later events. In Flutter, the router (for example `go_router`) can match paths to routes, and the platform setup files are the same as above. Both frameworks still need the server file and the native entitlement or manifest entry. If you are choosing between them, see our [Flutter vs React Native comparison](/blog/flutter-vs-react-native), and our notes on [React Native](/technologies/react-native) and [Flutter](/technologies/flutter).

## Where deep links are used

- **Password reset and email sign-in links.** The link opens the app to the right form, with a token.
- **Push notifications.** A tap on a notification opens the exact conversation or order. See [push notifications done right](/blog/push-notifications-done-right).
- **Sharing.** A user shares a product or post, and the recipient lands on it.
- **Campaigns.** QR codes, ads and emails that go to a specific screen.
- **Payments and sign-in with other apps.** Returning from a bank or identity app often relies on a link back.

## Testing deep links

Test on real devices, with the production configuration, before launch.

1. Confirm the association file loads in a browser at the exact `/.well-known/` URL, with the right content type and no redirect.
2. Install a fresh build and tap a link from Notes, Messages or an email. Typing the URL into the browser address bar does not behave the same way as tapping a link in another app.
3. Test with the app closed, in the background and in the foreground.
4. Test with the app not installed, to confirm the website fallback works.
5. On Android, the `adb` tool can send a view intent to the device, and Android Studio and Google's tools can show verification status. On iOS, Apple provides a validator for the association setup, and the Xcode console shows link-handling logs.

A short checklist that your QA team repeats for every release is worth more than a clever setup nobody retests. Our [QA testing](/services/qa-testing) page describes how we approach that.

## Common mistakes

- Serving the association file behind a redirect or login.
- Forgetting that the Android fingerprint changes when Play App Signing is on.
- Using a custom scheme for links that will be shared publicly.
- Supporting the link but not handling the logged-out state.
- Letting the website and app URL structures drift apart.

## Questions people ask

### What is the difference between a deep link and a universal link?

"Deep link" is the general idea of opening a specific screen in an app. A universal link is Apple's verified, https-based way of doing it, and Android's equivalent is called an app link. Both are deep links, but only the verified kind opens the app cleanly and falls back to your website.

### Do deep links work if the app is not installed?

Universal links and app links open your website if the app is missing, so the user is not stuck. Taking them to the store and then to the right screen after install is a deferred deep link, which usually needs an attribution service or your own server-side matching.

### Why does my link open in the browser instead of the app?

The usual causes are an unreachable or malformed association file, a mismatched signing fingerprint on Android, a missing entitlement on iOS, or the user having chosen to open the link in the browser. Check the file first, then the identifiers, then test from another app rather than the address bar.

### Can I use one link for iOS, Android and the web?

Yes, and that is the goal. One https URL on your domain opens the app on either platform when it is installed, and the web page everywhere else.

If you want a team to set this up properly across both platforms, see our [mobile app development service](/services/mobile-app-development) and tell Hicaso what you are building.
