---
headline: How to improve app startup time on Android and iOS
seoTitle: Improve App Startup Time on Android and iOS — Hicaso
description: Measure app launch time with the right tools, find what slows cold start, and apply fixes on Android, iOS, Flutter and React Native.
category: mobile
date: 2027-10-13
keyword: app startup time
---

To improve app startup time, measure a cold start on a real mid-range phone with the platform's tools, find which work happens before the first screen appears, and then remove it, defer it or move it off the main thread. The usual causes are too much initialization at launch, heavy third-party SDKs, large startup screens and blocking network or disk calls.

Do the measuring first. Teams that guess often optimize the wrong thing, and a launch that feels slow on an old phone can look fine on the developer's new one.

## What "startup time" means

Platforms describe a few types of launch.

- **Cold start.** The app process is not running. The system creates the process, loads the app, runs your initialization and draws the first frame. This is the slowest and the one to optimize first.
- **Warm start.** The process exists, but the app's screen has to be recreated. It sits between cold and hot.
- **Hot start (resume).** The app comes back from the background almost as it was.

On Android, two useful measures are **time to initial display** (the first frame is drawn) and **time to full display** (the app is ready for use, such as content loaded). You mark the second one yourself by reporting when the screen is fully drawn. On iOS, launch time is measured to the first frame and often to the moment the app is usable, and Apple publishes launch metrics in Xcode Organizer.

People judge the full experience, not the first frame alone. A fast splash that leads to a long blank loading screen still feels slow.

## Measure on real devices

Pick test devices that reflect your users: a mid-range or older Android phone, and an older iPhone you still support. Test **release builds**, because debug builds are slower and misleading. Take several measurements, since the first run after install behaves differently from later ones.

### Android tools

- **Android vitals** in Google Play Console reports slow cold, warm and hot starts from real users, so you can see the problem in the field.
- **Macrobenchmark** from Jetpack measures startup in an automated test, so you can catch regressions in CI.
- **Android Studio Profiler** and system traces, such as Perfetto, show what the main thread did and when.
- **`reportFullyDrawn()`** lets you mark the time to full display.
- **Baseline Profiles** let the system precompile the code paths used at startup, which can improve launch speed. Jetpack documents how to generate them.

### iOS tools

- **Instruments**, using the App Launch template, shows time before your code runs and time inside it.
- **Xcode Organizer** shows launch time data from users who opted in to share analytics.
- **MetricKit** delivers on-device performance reports to your app, including launch metrics, so you can send them to your own backend.
- **Signposts** let you mark and time your own startup phases.

### Flutter and React Native

Both frameworks add their own startup work, so profile at two levels.

- **Flutter.** Use Flutter DevTools and profile mode builds, and use the platform tools for the native side. The first frame also depends on the engine starting and your `main()` and widget tree building.
- **React Native.** The app must start the JavaScript engine, load the bundle and render. Hermes, the default engine in recent versions, precompiles JavaScript into bytecode, which helps launch. Use the React Native and platform profilers to see where time goes. We cover more in [React Native performance tips](/blog/react-native-performance-tips).

## Find what is slow

Record a trace and read the main thread from process start to first frame. Typical findings:

- **Many SDKs initialized in `Application.onCreate` or `didFinishLaunching`.** Analytics, ads, crash tools, social login, A/B testing and payment libraries each add up.
- **Content providers and static initializers** that run before your code starts.
- **Disk reads on the main thread,** such as reading large preferences, JSON files or a database.
- **Network calls blocking the first screen,** for example waiting for a config fetch.
- **A heavy first screen,** with deep view hierarchies, large images or many widgets and views created at once.
- **Dependency injection setup** that builds large graphs of objects eagerly.
- **Large bundles and many libraries,** which increase load time.

Write down the timeline in order. The biggest block is the first thing to fix.

## Fixes that usually help

### Do less before the first frame

1. **Initialize lazily.** Start a library when a feature needs it, not at launch. Analytics and crash reporting often can start slightly later, as long as crash capture begins early enough for your needs.
2. **Defer non-critical work.** After the first screen is drawn, schedule the rest, such as prefetching, cache warming or syncing.
3. **Remove what is not used.** Delete unused libraries and code, and avoid pulling in a large SDK for one function.

### Keep the main thread free

- Move disk, database and heavy parsing to background threads or coroutines on Android, and to background queues or Swift concurrency on iOS.
- Use Android's **App Startup** library to organize initializers in a controlled order instead of many separate content providers.
- Avoid blocking network calls. Show cached or placeholder content first, then update.

### Show something fast, and make it honest

- **Use the platform's launch screen correctly.** On iOS, use a simple launch screen storyboard or configuration. On Android 12 and later, the system splash screen is shown automatically, and the SplashScreen API lets you customize it. Do not add an extra animated splash screen on top that makes people wait.
- **Render a lightweight first screen,** then load data. A skeleton layout lets the interface appear while content arrives. See [skeleton loading in React Native](/blog/skeleton-loading-in-react-native) for the pattern.
- **Cache the last known state,** so returning users see content right away.
- **Do not fake speed.** A fast splash followed by a long spinner does not help anyone.

### Make the first screen cheap

- Flatten complex layouts and avoid creating hundreds of views at once.
- Load images at the size you display them, in efficient formats, and avoid decoding large images on the main thread.
- Lazy-load lists, and build only what is visible.
- Delay heavy features behind the first interaction.

### Framework-specific points

- **Android:** enable R8 for code shrinking in release builds, use Baseline Profiles, and avoid heavy work in the `Application` class.
- **iOS:** reduce the number of dynamic libraries and frameworks loaded at launch where you can, keep `application(_:didFinishLaunchingWithOptions:)` light, and avoid expensive work in static initializers.
- **Flutter:** keep `main()` light, load only what the first route needs, and use deferred loading on supported platforms for large, rarely used parts. Read the official performance guidance for the current options.
- **React Native:** enable Hermes if your version does not already, reduce the work in the root component, use lazy loading and inline requires so modules load when used, and keep large JSON and images out of the startup path.

## Prevent regressions

Startup time tends to creep up as features are added. Guard it.

- **Set a budget.** Agree on a target for cold start on your reference devices, and treat a miss as a bug.
- **Automate measurement.** Run Macrobenchmark on Android and a launch test on iOS in CI, and compare against the previous build.
- **Watch field data.** Android vitals, Xcode Organizer, MetricKit and your own analytics show real users on real phones. See [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics) for setting up the tools that report this.
- **Review new SDKs.** Before adding a library, measure its effect on startup.
- **Test low-end devices.** Slow phones show problems early, and they are the ones most users with older hardware have.

Startup is one part of overall performance. For a wider view of how to build apps that feel responsive, see our [mobile app development](/services/mobile-app-development) page and our notes on [Flutter vs native performance](/blog/flutter-vs-native-performance).

## Questions people ask

### What is a good app startup time?

There is no single number, because it depends on the app type and device. Android's documentation gives guidance on what it considers slow for cold, warm and hot starts, and the aim is for the app to feel ready quickly on a mid-range phone. Compare against your own previous builds and similar apps.

### Why is my app slow to open the first time after install?

The first launch often does extra work: creating databases, running migrations, registering for notifications and compiling code. Android may also not yet have optimized the app, which is where Baseline Profiles help. Measure first launch and later launches separately.

### Does Flutter or React Native start slower than native?

They add startup work, since the Flutter engine or the JavaScript runtime has to start. The gap can be small on modern phones and depends on how much your app does at launch, so measure your own app instead of relying on general claims.

### Should I remove the splash screen?

Keep the system launch screen, since the OS shows it anyway, and avoid adding a second animated one that delays the app. The goal is to get to usable content quickly.

If startup and performance are holding your app back, [our maintenance and support service](/services/maintenance-support) covers profiling and fixes, and Hicaso can look at your app with you.
