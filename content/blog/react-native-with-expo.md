---
headline: React Native with Expo: what it gives you and where its limits are
seoTitle: React Native With Expo: Features and Limits — Hicaso
description: What Expo adds to a React Native project: tooling, EAS builds and updates, config plugins, and the limits that matter in practice.
category: mobile
date: 2026-12-28
keyword: react native with expo
---

Expo is a framework and set of services built on top of React Native. It gives you a project setup, a library of ready-made native modules, file-based routing, cloud builds and over-the-air updates, so you spend less time on Xcode and Android Studio configuration. For most new React Native apps, the React Native documentation itself recommends starting with a framework such as Expo.

This post explains what Expo includes, how a typical workflow runs, and where you might hit its limits, so you can decide whether it fits your app.

## What Expo is, and what it is not

React Native is the core: it lets you write components in JavaScript or TypeScript and renders them as native views. On its own it leaves a lot of decisions to you, such as navigation, native modules, build setup and release process.

Expo fills that gap with several pieces:

- **The Expo SDK.** A collection of libraries for common device features such as camera, location, notifications, file system, secure storage and sensors.
- **Expo Router.** A file-based routing system for navigation, similar in spirit to how Next.js maps files to pages.
- **Expo CLI and tooling.** Commands to create, run and prebuild projects, with a development server.
- **EAS (Expo Application Services).** Hosted services for building, submitting and updating apps.
- **Config plugins.** A way to change native project settings from configuration, without hand-editing native folders.

Expo is not a separate framework that replaces React Native. An Expo app is a React Native app, and you can use most React Native libraries in it.

## Getting started

Create a project with the official command from the Expo documentation, which sets up a TypeScript project with routing:

```bash
npx create-expo-app@latest
```

Then start the development server with `npx expo start`. You can open the app on a simulator, on a real device, or on the web. Check the current Expo docs for the exact options, as templates change between releases.

During early development you may use **Expo Go**, a prebuilt app from the stores that loads your project instantly. It is convenient for learning and prototypes, but it only includes the native modules Expo bundled into it. When you need a library with custom native code, you switch to a development build.

## Development builds

A development build is your own version of the app, with your chosen native libraries included, plus developer tools. You still use fast refresh and the same development server, but you are no longer limited to what Expo Go contains.

The usual path:

1. Prototype in Expo Go.
2. Add a library that needs custom native code.
3. Create a development build, either on your machine or in the cloud with EAS Build.
4. Install it on devices and keep developing as before.

This step is where many teams realize that Expo is not a toy. It is a normal native app with a good developer workflow.

## EAS Build, Submit and Update

EAS is the paid-and-free hosted side of Expo, with a free tier and paid plans. Check the current plans on the Expo site before you budget for it.

### EAS Build

Builds your iOS and Android binaries in the cloud. This means you can produce an iOS build without owning a Mac for every developer, and you get consistent build environments. It also manages signing credentials: iOS certificates and provisioning profiles, and Android keystores, if you let it.

### EAS Submit

Uploads your finished builds to App Store Connect and the Google Play Console. You still need an Apple Developer Program account and a Google Play developer account, and still go through each store's review. See [Apple's developer pages](https://developer.apple.com) and the [Play Console help](https://support.google.com/googleplay/android-developer) for current requirements and fees.

### EAS Update

Delivers new JavaScript and asset code to installed apps over the air, without a new store release. This is useful for fixing bugs fast. Limits apply:

- It can only change the JavaScript layer and assets, not native code. A new native library needs a new binary build.
- Store policies restrict what an update may change. Apple's guidelines, for example, do not allow using updates to alter the app's primary purpose. Read the current App Store Review Guidelines and Google Play policies.
- You need to match each update to a compatible build, using Expo's runtime version setting.

We cover this topic more fully in [over-the-air updates in React Native](/blog/over-the-air-updates-react-native).

## Config plugins and prebuild

A React Native project normally has `ios` and `android` folders that you edit by hand: permissions, icons, entitlements, URL schemes. In Expo's managed workflow, you describe these in `app.json` or `app.config.js`, and Expo generates the native folders when needed, a step called **prebuild**.

Config plugins are small modules that apply native changes during prebuild. Many libraries ship one, so installing them often involves adding a line to the plugins array rather than editing Java or Swift files. If a library you need has no plugin, you can write one, or edit the generated native code after running prebuild yourself.

This also means native folders become disposable output, which makes upgrading React Native versions easier because the configuration is the source of truth.

## What you gain

- **Faster setup.** A working app on a device in minutes.
- **Fewer native build problems.** Cloud builds with known environments.
- **A maintained set of modules** that are tested together for each SDK version.
- **Simple release and update flow** with EAS.
- **Smoother upgrades.** Expo publishes SDK versions on a regular schedule, with upgrade guidance.
- **One codebase for web too,** if you use React Native for Web through Expo.

For a small team building a first version, these savings are significant. They are one reason Expo suits an MVP, which we cover in [MVP development](/services/mvp-development).

## Where Expo's limits show

### Unusual native code

If you need a third-party SDK that has no JavaScript wrapper, such as a niche hardware vendor's library, you will need custom native code. Expo supports this through development builds and config plugins, but at this point you are writing Kotlin, Swift or Objective-C yourself. Some teams then move to a bare setup, discussed in [Expo vs bare React Native](/blog/expo-vs-bare-react-native).

### Lock-in to hosted services

You do not have to use EAS. You can build locally with Gradle and Xcode, and use other CI services. The tooling is open source. Still, some convenience, such as managed credentials and OTA updates, is easiest inside EAS, so check what you would need to replace if you left.

### Binary size and unused modules

Expo modules are added per library, so size is usually fine, but check your release build size and remove what you do not use.

### SDK upgrade pace

Expo releases new SDK versions with matching React Native versions. You can stay behind for a while, but app stores raise their minimum requirements, so you cannot stay behind forever. Plan upgrades as routine work.

### Background work and special permissions

Features such as continuous background location, custom foreground services or tightly integrated platform extensions can need extra native setup. Test these early in a spike, before you commit.

## When Expo is a good default

Use Expo when:

- You are starting a new React Native app.
- Your needs are covered by the SDK and well-known libraries.
- You want a small team to ship and update quickly.
- You want builds and submissions that do not depend on one person's laptop.

Look harder at alternatives when your core feature depends on proprietary native SDKs or deep platform integration, or when your organization requires all builds to run inside its own infrastructure. Even then, Expo can often run in a local-build mode.

## Questions people ask

### Is Expo production ready?

Yes, many production apps use it. It builds standard iOS and Android apps, so what matters is whether the libraries and features you need are supported, which you can verify in a short prototype.

### Do I need Expo to use React Native?

No. You can use React Native directly with the community CLI. Most new projects start with a framework such as Expo, because it removes much of the setup and upgrade work.

### Can I use any React Native library with Expo?

Most of them, yes. Libraries with custom native code need a development build instead of Expo Go, and may need a config plugin. Check each library's documentation for Expo support.

### Does Expo cost money?

The SDK and tooling are open source and free. The hosted EAS services have a free tier and paid plans with higher limits, so look at Expo's current pricing page when you plan your budget.

If you want a team to set up and ship a React Native app, see Hicaso's [React Native technology page](/technologies/react-native) or our [mobile app development service](/services/mobile-app-development).
