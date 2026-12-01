---
headline: Wearable app development: what fits on an Apple Watch or Wear OS app
seoTitle: Wearable App Development: Apple Watch, Wear OS — Hicaso
description: Learn what a wearable app can and cannot do, how Apple Watch and Wear OS apps work, and when a companion phone app makes sense.
category: mobile
date: 2028-01-31
keyword: wearable app development
---

Wearable app development means building for a very small screen, short interactions and limited battery. The apps that work best do one narrow job in a few seconds: show a value, start or stop something, or confirm an action. Everything else stays on the phone.

The two platforms most teams build for are Apple Watch (watchOS) and Wear OS by Google. They differ in tools and rules, but the design lesson is the same: a watch app is not a phone app on a wrist.

## What fits on a wrist

A person glances at a watch for a few seconds and then drops their arm. If your idea needs more than that, it belongs on the phone with the watch as a shortcut.

Good fits:

- **Glanceable status.** Delivery progress, a timer, a score, a transit departure, a balance threshold.
- **One-tap actions.** Mark a task done, start a workout, log a drink, approve a request.
- **Health and activity data.** Workouts, heart rate and movement, with the user's permission.
- **Notifications you can act on.** Reply from a short list, snooze, accept, decline.
- **Quick capture.** A voice note or a single value entered by dictation or a short list.

Poor fits:

- Long forms and anything with a lot of typing.
- Browsing large catalogs.
- Dense tables, maps with many layers or long reading.
- Anything that needs the app open for a long time, because screens turn off quickly and battery is small.

A useful test: if you cannot describe the main watch interaction in one sentence, the scope is too big.

## Apple Watch apps

Apple Watch apps are built with Xcode, using SwiftUI as the primary interface framework for watchOS. You can create a watch app that runs on its own, without the iPhone app installed, or one that depends on the phone.

Key pieces to know:

- **Independent or companion.** An independent watch app can work without the phone, but you must handle sign-in, data sync and networking on the watch itself. A companion app relies on the iPhone for more of that work.
- **WatchConnectivity.** The framework for passing messages and data between the watch and its paired iPhone.
- **Complications and widgets.** Small pieces of information on the watch face. Apple now builds these with WidgetKit.
- **HealthKit.** Read and write health and workout data with the user's consent. Health data brings strict privacy duties, so read Apple's guidelines before you plan features around it.
- **Notifications.** Watch notifications can include custom actions and be a main way people interact with your app.

Apple's documentation at developer.apple.com is the source of truth for current watchOS requirements, device support and App Store rules.

## Wear OS apps

Wear OS apps are built with Android Studio, and Compose for Wear OS is the recommended UI toolkit. Wear OS apps are Android apps designed for the round or square watch screen and run on watches from different manufacturers.

- **Data Layer API.** Lets the watch and the phone exchange data and messages.
- **Tiles.** Swipe-in panels that show quick information or actions. They are the closest equivalent to a glance view.
- **Complications.** Data shown on the watch face.
- **Health Services.** An API for reading sensor and exercise data in a battery-aware way.
- **Ongoing activities.** For things like workouts or timers that keep running and show on the face.

Wear OS apps are distributed through Google Play. Check the developer.android.com Wear OS pages for the current form-factor requirements and quality checklist, since these are updated over time.

## Companion app or standalone

This is the most important architectural choice, and it affects cost and testing.

| | Companion | Standalone |
|---|---|---|
| Needs the phone nearby | Often yes | No |
| Sign-in and setup | Done on the phone | Must work on the watch |
| Network access | Via phone for many tasks | Direct, through Wi-Fi or cellular |
| Build effort | Lower | Higher |
| Good for | Controls, notifications, data from the phone app | Workouts, music, apps used without a phone |

Start with a companion if the watch is a shortcut into an existing phone app. Choose standalone only if people will use the watch without the phone, for example during a run.

## Technology choices

Native is the safest path for wearables. SwiftUI for watchOS and Compose for Wear OS give you the fullest access to platform features and the longest list of working examples.

Cross-platform support for watches is limited. Flutter and React Native are built for phones and tablets, and their support for watchOS and Wear OS apps is not on the same level. If you plan a watch app, check the current state of the framework's official documentation first, and expect to write native code for the watch part even when the phone app is cross-platform. Many teams build the phone app in [Flutter](/technologies/flutter) or [React Native](/technologies/react-native) and the watch app natively.

## Design rules that matter on a small screen

1. **One main action per screen.** If you need two, ask whether it is two screens.
2. **Large touch targets and short labels.** Fingers are imprecise and the text is small.
3. **Use the crown or bezel where it exists.** Scrolling and selecting with a physical control is easier than a touch.
4. **Show the answer first.** Put the number or status at the top and details behind it.
5. **Work offline or degrade gracefully.** Watches lose connections often. Show the last known data with a timestamp.
6. **Respect battery.** Avoid constant polling and heavy animation. Use the platform's background APIs and let the system schedule updates.
7. **Keep data entry minimal.** Offer dictation, canned replies and pickers.

## Testing and release

Simulators exist for both platforms, but sensors, battery use and connection loss need real devices.

- Test with the phone out of range, with Bluetooth off and with a weak network.
- Test on a small and a large watch size, and on a round and a square Wear OS display if you support both.
- Measure battery use during realistic sessions.
- Check privacy prompts for health and motion data, and make sure your explanations are accurate.

The watch app is released together with, or alongside, the phone app. Budget extra time for store review, because watch apps add screenshots, metadata and sometimes separate review questions.

## Is a wearable app worth building?

Ask what the watch adds that the phone does not. If the answer is hands-free or glanceable access in the moment, such as during a workout, a delivery or a shift, a watch app can be useful. If the answer is "it would be cool", wait until the phone app has traction.

To plan scope before you hire anyone, our post on [writing an app requirements document](/blog/write-an-app-requirements-document) shows how to describe users, flows and exclusions.

## Questions people ask

### Can I build a watch app with Flutter or React Native?

The watch interface itself is normally written natively, in SwiftUI for Apple Watch and Compose for Wear OS. You can still share business logic and backend work with a cross-platform phone app. Check each framework's current documentation, because support changes.

### Do I need a phone app to publish a watch app?

For Apple Watch, you can ship an independent watch app, though most are delivered inside an iPhone app. For Wear OS, a watch-only app can be published to Google Play. Check the current store rules before you plan.

### How much does a wearable app cost?

It depends on whether it is a companion or standalone, which platforms you target, and how much sensor, sync and health data work is involved. Estimate hours for each screen, integration and test pass, multiply by your team's rate, and add a contingency for device testing.

### What data can a wearable app collect?

Only what the user grants through system permissions, such as heart rate, motion or location. Health data carries legal and store-policy obligations, so decide what you need and why before you build.

If you want a team to design and build a wearable companion for your product, see [our mobile app development service](/services/mobile-app-development) and contact Hicaso.
