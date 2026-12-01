---
headline: Maps and location in apps: permissions, background rules and battery use
seoTitle: Adding Maps and Location to Your App — Hicaso
description: How to add maps and location to a mobile app: permission prompts, background location rules, map SDK choices and keeping battery use low.
category: mobile
date: 2027-12-13
keyword: location based app
---

To build a location-based app, you choose a map SDK, request location permission at the right moment, and decide whether you really need location while the app is in the background. That last decision drives most of the privacy, store review and battery impact, so make it deliberately.

The map itself is the easy part. The permissions, platform rules and power use are where projects get delayed.

## Decide what location you actually need

Start with the feature, not the technology. Different features need very different access:

| Feature | What you need |
|---|---|
| Show a store locator | A map, plus optional one-time location |
| "Find places near me" | Location while the app is in use |
| Turn-by-turn style guidance | Continuous location while in use, often with a foreground service |
| Delivery or ride tracking | Continuous location, sometimes in the background |
| Geofence alerts, such as "arrived at site" | Background or region monitoring |
| Fitness route recording | Continuous location in the background |

Each step down that table adds privacy sensitivity, review scrutiny and battery use. Ask, for every feature, whether a coarser or one-time reading would do. Often it will.

## Choosing a map SDK

You have several choices, and the right one depends on platform, cost model, features and licensing. Check each provider's current terms and pricing pages.

- **Apple MapKit.** Native on iOS, and integrates with the system. Not available on Android.
- **Google Maps SDK.** Available for Android and iOS, with Flutter and React Native packages. Offers places data, directions and geocoding through related APIs.
- **Mapbox.** A customizable map style and SDKs for mobile and web, with its own pricing.
- **MapLibre.** An open-source map rendering library that can work with several tile providers.
- **OpenStreetMap data.** Free map data, but tile servers have usage policies. Do not point a production app at a community server that forbids it.

Questions to ask before you choose:

1. **Do you need the same look on both platforms?** A cross-platform SDK gives consistent styling. Native maps give the best system integration.
2. **How will you be billed?** Map loads, API calls, places searches and directions may all be priced differently, and the pricing shape changes over time. Estimate usage first.
3. **Do you need offline maps?** Some SDKs support downloading regions, with limits.
4. **Do you need custom styling?** Dark mode, brand colors and simplified maps need an SDK that supports styling. See [dark mode in mobile apps](/blog/dark-mode-in-mobile-apps).
5. **Are there licensing or attribution rules?** Most require a visible logo or credit.

For Flutter and React Native, check the maintained packages for the SDK you picked, and confirm they support the latest OS versions. Our notes on [Flutter](/technologies/flutter) and [React Native](/technologies/react-native) cover cross-platform choices.

## Location permissions

### iOS

iOS asks the user for location through system dialogs, and your app must include usage description strings in its configuration that explain why. The main levels are:

- **When In Use.** Location only while the app is active.
- **Always.** Location in the background too. Apps usually request When In Use first and ask for Always later if truly needed.
- **Precise or approximate.** Users can grant only approximate location, and your app should still work reasonably.
- **Allow Once.** The user can grant access for a single session.

Write clear usage strings. "We use your location to show pickup points near you" is better than "Location is needed". Apple reviews these.

### Android

Android uses runtime permissions for location:

- **Approximate location** (`ACCESS_COARSE_LOCATION`) and **precise location** (`ACCESS_FINE_LOCATION`). Users can grant approximate only.
- **Background location** (`ACCESS_BACKGROUND_LOCATION`). This is requested separately and after the foreground permission, and on newer Android versions the system sends the user to a settings screen to enable it.
- **Foreground services.** To keep tracking while the app is visible to the user through a notification, you declare a foreground service of the location type.

Rules vary between Android versions, so check the [Android location documentation](https://developer.android.com/develop/sensors-and-location/location) for current behavior.

### Good permission practice

1. **Ask in context**, when the user taps "near me", not at launch.
2. **Explain first** with your own short screen before the system dialog, as covered in [mobile app onboarding](/blog/mobile-app-onboarding).
3. **Work without it.** Offer a manual address or city search so a denial does not block the app.
4. **Handle changes.** Users can revoke permission any time in settings, and your app must cope when it happens mid-session.
5. **Ask for the least.** If approximate location is enough, do not require precise.

## Background location and store review

Background location is the most closely reviewed area. Both stores expect a clear user benefit that cannot be delivered otherwise.

- **Apple** reviews your stated reasons and the usage strings, and expects Always access only when a feature needs it.
- **Google Play** requires a declaration for background location access, explaining the core feature that depends on it, and may ask for a short video demonstration. Apps that do not need it are expected to avoid it.

Tips for passing review:

- Make sure the feature that needs background location is visible and described in the app and store listing.
- Do not ask for background access in the first session.
- Provide an in-app explanation and a way to stop tracking.
- Publish a clear privacy policy that says what location data you collect, why, how long you keep it and who gets it.
- Collect only what you use, and store it only as long as needed.

Our posts on [app store rejection reasons](/blog/app-store-rejection-reasons) and [Google Play rejection](/blog/google-play-app-rejection) explain common problems.

## Battery and performance

Location is one of the larger drains on a phone. You control how much of it you cause.

- **Match accuracy to the task.** Street-level accuracy for walking navigation, city-level for a weather screen.
- **Reduce frequency.** Update every few seconds only while the user is actively moving and the app is open. Slow down when stationary.
- **Use platform tools.** iOS has significant-change and region monitoring, and Android has the fused location provider and geofencing APIs, which are designed to be more power-efficient than polling manually.
- **Stop when done.** Stop updates when the screen closes or the feature is off, and clean up listeners.
- **Batch network calls.** Send location updates to your server in groups, not one request per fix.
- **Show the map only when needed.** A live map view uses GPU and data.
- **Test on real devices over time.** Emulators do not show real battery use. Use the profiling tools in Xcode and Android Studio.

## Data, privacy and law

Location data is personal data, and often sensitive. Depending on your users, laws such as the GDPR in Europe and various state laws in the US may apply. Practical steps:

1. Collect only the precision and frequency you need.
2. Get clear consent and let users withdraw it.
3. Encrypt data in transit and at rest.
4. Limit who inside your company can see raw location data.
5. Set a retention period and delete data after it.
6. Mention location in your privacy policy and in the store's privacy disclosures.

Location features are common in [logistics](/industries/logistics) and [retail](/industries/retail) products, where tracking and store-finder features are routine.

## Testing location features

- Simulate locations in Xcode and in the Android emulator's extended controls.
- Test real movement outdoors, on a train, and in a building with poor signal.
- Test denied, approximate-only and revoked permissions.
- Test with the app in the background and after the device restarts.
- Test with low battery mode on.

## Questions people ask

### Do I need background location for a delivery app?

For the courier's app, usually yes while a job is active, because tracking must continue when the screen is off. For customers who only watch the courier, you do not need their location in the background.

### Which map SDK should I use?

It depends on your platforms, styling needs and how you want to be billed. Google Maps and Mapbox suit cross-platform apps, and MapKit suits iOS-only apps. Compare current pricing and features before committing.

### Why does my app drain the battery?

Usually from continuous high-accuracy updates, polling instead of using platform tools, or listeners that are never stopped. Reduce accuracy and frequency, and stop updates when not needed.

### How do I get background location approved?

Show that a visible feature depends on it, ask only after the user has seen that feature, explain it clearly in the app and the store listing, and keep the privacy policy accurate.

If you want help building a location-based app, see [Hicaso's mobile app development service](/services/mobile-app-development).
