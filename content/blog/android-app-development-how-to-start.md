---
headline: Android app development: how to start with Kotlin, Compose and Android Studio
seoTitle: Android App Development: How to Start — Hicaso
description: A starting guide to Android app development with Kotlin, Jetpack Compose and Android Studio, from first project to build and release basics.
category: mobile
date: 2027-04-16
keyword: android app development how to
---

To start Android app development, install Android Studio, create a new project with Kotlin and Jetpack Compose, run it on an emulator or a real phone, and build a small app that talks to a real data source. Google recommends Kotlin as the language and Jetpack Compose as the modern way to build the interface. The path from there to a published app is about learning a handful of concepts in the right order.

This guide takes you from setup through the pieces of an app to the basics of building and releasing it.

## What you need before you start

- **A computer that runs Android Studio.** It works on Windows, macOS and Linux. Check the system requirements on developer.android.com, since the emulator and the IDE both use a lot of memory.
- **Android Studio.** This is the official IDE. It includes the code editor, the emulator, the build system integration, a layout preview and debugging and profiling tools.
- **A basic programming background.** Knowing any language helps. If you are new to code entirely, start with Kotlin basics first.
- **Optional: a real Android phone.** The emulator is enough to learn, but real devices behave differently and you will want one before release.

Everything you need to start is free to download.

## Choose your language: Kotlin

Android supports Kotlin and Java, and C++ for some native code. Google's own documentation and samples are written in Kotlin first, and new Android APIs are designed with Kotlin in mind. For a new project, choose Kotlin.

Learn these parts early:

- Variables with `val` and `var`, and the type system with null safety, which prevents a common class of crashes.
- Functions, lambdas and higher-order functions.
- Classes, data classes and sealed classes.
- Collections and their operations, such as `map` and `filter`.
- Coroutines and `Flow`, for work that happens over time, such as network calls.

The Kotlin documentation on kotlinlang.org and Google's Android Basics courses on developer.android.com are good starting material.

## Choose your interface toolkit: Jetpack Compose

Android has two interface systems.

- **Jetpack Compose** is a declarative toolkit. You write functions that describe the interface for a given state, and Compose updates the screen when the state changes. It is the recommended approach for new apps.
- **Views with XML layouts** are the older system. You will still meet them in existing apps, and many companies maintain them, so it helps to read them even if you start with Compose.

A first composable looks like this:

```kotlin
@Composable
fun Greeting(name: String) {
    Text(text = "Hello, $name")
}
```

You mark a function with `@Composable`, and call other composables inside it, such as `Text`, `Button`, `Column` and `Row`. State is held with `remember` and `mutableStateOf`, and when it changes, Compose redraws the parts that read it.

## Your first project

1. Open Android Studio and choose to create a new project.
2. Pick an Empty Activity template that uses Compose.
3. Set a name, a package name and a minimum SDK. The minimum SDK decides which Android versions can install your app. A lower value reaches more devices, and a higher value gives you more APIs without compatibility work. Android Studio shows the share of devices each choice covers.
4. Let Gradle sync. The first sync downloads dependencies and can take a while.
5. Create an emulator in the Device Manager, or connect a phone with USB debugging turned on.
6. Press Run.

Then change the text, run again, and use Compose preview to see changes without a full run. Doing this a few times teaches you the loop faster than reading.

## The pieces of an Android app

### Activities and navigation

An `Activity` is an entry point to your app. Modern apps often use one activity and many screens inside it, with the Navigation library for Compose handling movement between screens and the back stack.

### State and ViewModel

A `ViewModel` holds screen state and survives configuration changes such as rotation. The usual pattern is that the ViewModel exposes state as a `StateFlow`, and the composable reads it. Google's guide to app architecture recommends separating a UI layer, a data layer and optionally a domain layer, so interface code does not talk to the network directly.

### Data and storage

For local data, use Room, the persistence library over SQLite, for structured data, and DataStore for small preferences. For network calls, Retrofit with a JSON converter, or Ktor, is common. Always run network and disk work off the main thread, with coroutines.

### Dependency injection

As an app grows, you pass dependencies through constructors, and a framework such as Hilt can wire them up. You do not need this on day one, but you will meet it in most professional codebases.

### Permissions

Features such as the camera, location and notifications need permissions. Declare them in the manifest, and for sensitive ones, request them at runtime and handle the user saying no. Ask only for permissions you need, at the moment the user will understand why.

### Background work

For work that must run even when the app is not open, such as syncing data, use WorkManager. Avoid inventing your own background services, since the system restricts them to save battery.

## The files that matter in a project

| File or folder | What it does |
|---|---|
| `AndroidManifest.xml` | Declares the app, its activities, permissions and features |
| `build.gradle.kts` (app module) | Dependencies, SDK versions, build types and signing |
| `settings.gradle.kts` | Which modules belong to the project |
| `res/` | Strings, colors, images, icons and other resources |
| `MainActivity.kt` | The entry point that sets the Compose content |
| `libs.versions.toml` | A shared version catalog for dependencies, in newer templates |

Keep user-facing text in `strings.xml` instead of hard-coding it, so translation is possible later.

## Building and release basics

### Build types

Android projects have a `debug` build, used while developing, and a `release` build, which is optimized and signed. Use the release build when you measure speed or test what users will get. Enable code shrinking with R8 in release to cut app size.

### Signing

Every app you publish is signed with a key. Google Play supports Play App Signing, where Google holds the app signing key and you hold an upload key. Back up your upload key and keep it out of source control.

### App Bundles

Google Play requires new apps to be published as Android App Bundles, an `.aab` file, not an `.apk`. Google Play then generates optimized installs for each device. Check the current Play Console requirements, since policies change.

### Testing tracks

Play Console offers internal testing, closed testing and open testing tracks. Use internal testing to share builds with your team quickly, and a closed track to test with a group before going public. New personal developer accounts have had specific testing requirements before they can release, so check Google's current rules on the Play Console help pages.

### The developer account

You need a Google Play developer account to publish, with a one-time registration fee. See Google's official page for the current amount. Prepare a store listing: title, description, screenshots, an icon, a privacy policy and the Data safety form describing how your app handles user data.

For the full sequence from idea to store, read our guide to the [Android app development process](/blog/android-app-development-process).

## A sensible learning path

1. Learn Kotlin basics, writing small programs.
2. Build a Compose screen with a list and a button.
3. Add state with `remember`, then with a `ViewModel`.
4. Add navigation between two or three screens.
5. Fetch data from a public API and show it, with loading and error states.
6. Save data locally with Room.
7. Add one device feature, such as notifications or the camera.
8. Test on a real device, build a release bundle and upload it to an internal testing track.

Build something you want to use. A small tracker, a notes app or a simple catalog will teach more than a long list of tutorials, because real problems force you to learn the parts you skipped.

## Habits worth building from the start

- Use version control from the first commit.
- Follow the official architecture guidance instead of putting everything in `MainActivity`.
- Test on several screen sizes and on at least one older Android version you plan to support.
- Add basic accessibility: content descriptions on images, enough contrast, and touch targets large enough to tap.
- Read the Android Developers documentation and the release notes when you update libraries.

## Should you build native Android at all?

If you only need an app on both platforms, a cross-platform tool may be quicker. If your app uses deep Android features or you want the newest platform APIs, native Kotlin is the direct route. Our articles on [native vs cross-platform app development](/blog/native-vs-cross-platform-app-development) and [Flutter vs React Native](/blog/flutter-vs-react-native) can help you decide.

## Questions people ask

### Should I learn Kotlin or Java for Android?

Kotlin. Google recommends it for new Android development, its documentation leads with Kotlin, and Jetpack Compose is built for it. Java is still worth reading, since many older codebases use it.

### Do I need a Mac to build Android apps?

No. Android Studio runs on Windows, macOS and Linux. You only need a Mac if you also want to build an iOS app.

### Is Jetpack Compose ready to use instead of XML layouts?

Yes. Google recommends Compose for new apps, and it interoperates with Views, so you can adopt it in an existing app one screen at a time.

### How long does it take to learn Android development?

It varies a lot with your background. Someone who already programs can build a simple app in a few weeks of steady work. Becoming comfortable with architecture, testing and release takes longer, and is best learned by shipping something real.

If you would rather have a team build your Android app, see [our mobile app development service](/services/mobile-app-development) and talk to Hicaso about what you need.
