---
headline: How to reduce app size on Android and iOS without cutting features
seoTitle: Reduce App Size: Android and iOS Methods — Hicaso
description: Learn why app size affects installs, how to find what is making your build large, and the changes that shrink Android and iOS apps.
category: mobile
date: 2028-01-14
keyword: reduce app size
---

To reduce app size, first measure what is inside the build, then remove or defer the largest items. On both platforms that usually means compressing images, dropping unused code and libraries, and letting the store deliver only what each device needs.

Guessing rarely works. A single oversized video or a large unused SDK can outweigh a month of small tweaks, so the order matters: measure, rank, fix, measure again.

## Why app size matters

A bigger download is a bigger barrier. People on slow or metered connections, and on phones with little free storage, will skip or delete a large app. Both stores show size on the listing, so the number is part of your first impression.

Size also affects updates. Every release the user must download is a cost to them, and a large app is more likely to sit on an old version.

There are store-level limits too. Google Play and the App Store both set limits on download size and on over-the-air downloads, and those limits change. Check the current figures in Play Console and App Store Connect documentation rather than relying on a number you read in a blog post, including this one.

## Measure before you change anything

You cannot shrink what you have not looked at. Each platform has a tool that breaks the build into parts.

- **Android Studio APK Analyzer.** Open a built APK or AAB and see how much space the DEX files (compiled code), resources, assets and native libraries take. It can also compare two builds.
- **Xcode and App Store Connect.** When you export an archive for distribution, Xcode can produce an app thinning size report that lists estimated download and install sizes per device. App Store Connect shows the same per-device figures after upload.
- **Flutter.** The `--analyze-size` flag on `flutter build` produces a size breakdown of the compiled app, which you can open in DevTools.
- **React Native.** Inspect the Android bundle in APK Analyzer and the JavaScript bundle with a bundle visualizer. Native libraries and assets are often larger than the JavaScript.

Write down the starting size for each platform. You will want a before and after, and a size budget you can check on every release.

## Android: the changes that matter most

### Ship an Android App Bundle

Google Play requires new apps to be published as Android App Bundles (`.aab`). With a bundle, Play builds and serves split APKs for each device, so a phone gets only its own screen density, language resources and CPU architecture instead of all of them. If you are still thinking in terms of one universal APK, that is a large part of the gap.

### Turn on code and resource shrinking

R8 is the Android toolchain's code shrinker. In a release build it removes unused code, renames classes and optimizes bytecode. Resource shrinking removes resources that nothing references. Both are configured in the release build type of your Gradle file, using the `isMinifyEnabled` and `isShrinkResources` options in the Kotlin DSL.

After enabling them, test the release build carefully. Shrinking can strip code that is only reached through reflection, and you may need keep rules for those classes.

### Handle native libraries and architectures

Apps that bundle native code carry a copy for each CPU architecture. App Bundles already split these for you. If you still publish APKs for some channel, build one per ABI instead of a single universal file. In Flutter, `flutter build apk --split-per-abi` does this.

### Check what your dependencies pull in

A convenient library can bring a large tree of transitive dependencies. Look at the dependency report in Gradle and ask whether you need the whole library for the one function you call. Replacing a heavy SDK with a small purpose-built one often saves more than any compression setting.

## iOS: the changes that matter most

### Rely on app thinning

App thinning is the App Store's way of delivering only the assets and architecture a given device needs. It works through asset catalogs, so put images in an asset catalog rather than loose in the bundle. Loose files cannot be thinned per device.

### Use on-demand resources and downloadable content

If part of the app is only needed sometimes, such as extra game levels, tutorial videos or rarely used language packs, consider on-demand resources or downloading that content after install. The first download gets smaller and users who never need the extra content never pay for it.

### Watch your Swift packages and frameworks

Static and dynamic frameworks both add size. Remove frameworks you no longer use, and check whether a large package is imported for a single feature. Note that bitcode is no longer part of the App Store workflow, so older advice about it does not apply to current Xcode versions.

## Changes that help on every platform

These are the same whether you build natively or with Flutter or React Native.

1. **Compress images, and use the right format.** Large PNGs are the most common offender. Use WebP on Android and HEIC or well-compressed assets on iOS, and export at the sizes the screens actually need.
2. **Prefer vectors for icons and simple illustrations.** Vector drawables on Android and SF Symbols or PDF vector assets on iOS replace many raster files.
3. **Move large media to the server.** Intro videos, sample data and large audio files can be streamed or downloaded on first use.
4. **Subset fonts.** A full font family with many weights and every script can be larger than the rest of your UI assets. Include only the weights and character sets you use.
5. **Remove dead assets.** Old screens, A/B test images and abandoned features leave files behind. Search for assets with no references.
6. **Audit analytics, ads and tracking SDKs.** Each one adds code and sometimes a native library. Keep the ones you actually read data from.

## Cross-platform specifics

Flutter and React Native both add a runtime to your app, so a very small "hello world" is not as small as a native one. The practical response is to avoid worrying about that baseline and focus on what you control: assets, packages and native modules. In React Native, check that the Hermes engine is enabled, since it ships precompiled bytecode. In Flutter, avoid importing large packages for a single helper, and keep an eye on plugin native code, which is compiled into each platform build.

If you are choosing between approaches and size is a hard constraint, read our comparison of [native and cross-platform development](/blog/native-vs-cross-platform-app-development) before you commit.

## Make size a release check

Size creeps. A team that fixes it once will see it grow again in three releases. Add a simple check to your pipeline:

- Record the size of the release build for each platform.
- Fail or warn the build if it grows past an agreed budget.
- Review the largest new files in each pull request that adds assets.

This takes little effort and catches the oversized image on the day it is added, not the month the store listing looks heavy.

## Questions people ask

### Is a smaller app always better?

Usually, but not at the cost of the product. Removing a feature people use to save space is the wrong trade. Remove waste first, then defer content people rarely need, and only then discuss removing features.

### Why is my Flutter or React Native app larger than a native one?

Both frameworks include a runtime and engine that a native app gets from the operating system. The baseline is larger, but for most apps the difference is small compared with images, media and libraries you add yourself. Measure your own build instead of comparing hello-world samples.

### What is the difference between download size and install size?

Download size is what the user transfers from the store, which is compressed. Install size is what the app takes on the device after it is unpacked, and it includes data the app creates later. Stores show the download size most prominently, but install size is what people feel when their storage is full.

### Does the App Store or Google Play reject apps for being too large?

Both set size limits for the app package and for downloads over cellular networks, and those limits change over time. Check the current figures in the Play Console and App Store Connect documentation, and keep a margin below them.

If you want a team to audit a build and cut its size with you, see [our mobile app development service](/services/mobile-app-development) and get in touch with Hicaso.
