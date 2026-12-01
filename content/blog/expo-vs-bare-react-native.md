---
headline: Expo vs React Native CLI: when to stay managed and when to go custom
seoTitle: Expo vs React Native CLI: When to Switch — Hicaso
description: When to stay in Expo's managed workflow and when a React Native project needs custom native code, with a checklist to decide.
category: mobile
date: 2027-01-06
keyword: expo vs react native cli
---

Stay with Expo unless you have a concrete requirement that it cannot meet. The old question of Expo versus the React Native CLI is now mostly about how much native code you write, because an Expo project can include custom native modules, and the React Native team itself suggests starting new apps with a framework such as Expo.

This post explains the real options, the specific things that push a project toward hand-managed native folders, and how to decide without guessing.

## The choice has changed

Years ago, Expo meant a sandbox: you used Expo Go, and if you needed any native library outside it, you had to "eject" and leave Expo behind. That is no longer how it works.

Today there are three practical setups:

1. **Managed with Expo Go.** Fast prototyping with the modules bundled in the Expo Go app.
2. **Expo with development builds and config plugins.** Your own native app, with any libraries you add, but native folders are generated from configuration (continuous native generation, also called CNG).
3. **Native folders you maintain by hand.** Often called bare React Native: you own the `ios` and `android` directories and edit them directly. You can still use Expo libraries and EAS services in this setup.

The React Native CLI, the older way to start a project, produces the third setup. It is still available, but it is the most work to maintain, and you should choose it for a reason.

## What you give up by going fully custom

Moving to hand-managed native folders gives you control, and it takes some things away.

- **Generated native code.** In a managed project you can delete `ios` and `android` and regenerate them. By hand, every native change lives in those folders and needs care at upgrade time.
- **Upgrade effort.** Each React Native version changes native templates. In a hand-maintained project, you merge those changes yourself, with tools such as the React Native Upgrade Helper to compare versions.
- **Plugin convenience.** Libraries with config plugins configure themselves in Expo. By hand, you follow the library's manual install steps for each platform.
- **Onboarding.** New developers need to understand Xcode and Gradle details, not just JavaScript.

None of this is fatal. It is a cost you accept for control.

## What actually requires custom native code

Most apps never need to leave the managed path. Here are the cases that push you to write native code, and how Expo handles each.

| Situation | Expo can handle it? | Notes |
|---|---|---|
| A popular library with native code | Yes, with a development build | Often has a config plugin |
| A vendor SDK for payments, identity or hardware | Often, through a plugin or a small native module | Check the vendor's docs |
| Custom native UI component | Yes, using the Expo Modules API | You write Swift and Kotlin |
| Home screen widgets, app extensions, watch apps | Possible with plugins or manual work | Sometimes needs hand editing of the Xcode project |
| Changes to build settings and signing | Yes, through config and plugins | Complex setups may need custom plugins |
| Very large legacy native app with React Native added | Usually bare | Brownfield integration is a different shape |

The key point: needing native code does not mean abandoning Expo. It means writing a module or a plugin.

### Expo Modules API

Expo offers an API for writing native modules in Swift and Kotlin that work inside an Expo app. If you need a small piece of custom native behavior, this keeps you in the managed workflow while you write real native code.

### Config plugins you write yourself

If a library needs a manifest change, an entitlement or a build setting that no plugin applies, you can write your own plugin. It is JavaScript that edits the native project during prebuild. It takes some learning, but then the change is repeatable, instead of a one-off edit buried in a folder.

## When bare React Native is a reasonable choice

Choose to maintain native folders yourself when:

- **You are adding React Native to an existing native app** (brownfield). The host app already owns the native project, and React Native is a part of it.
- **Your company standardizes on its own native build system** and cannot run Expo's prebuild step.
- **You depend on heavy, hand-tuned native configuration** that is awkward to express as plugins, such as multiple app targets with complex shared settings.
- **You have a native team** that wants direct control and is comfortable with Xcode and Gradle.
- **You already have a bare project,** and moving would cost more than it saves. Expo's tooling can often be adopted in an existing project step by step.

## When to stay with Expo

Stay with Expo when:

- The app is new, and the team is mostly JavaScript or TypeScript developers.
- You need a quick path to store releases, with cloud builds and updates.
- Your libraries all have Expo support or plugins.
- You want upgrades to be a routine task and not a project.

For an MVP, this is almost always the right default. Our post on [what to include in an app MVP](/blog/what-to-include-in-an-app-mvp) covers scoping, and Hicaso's [MVP development](/services/mvp-development) work often starts here.

## A decision checklist

Answer these before choosing:

1. **List the native features you need,** such as Bluetooth, background location, payments, widgets, push notifications and deep links.
2. **Check each against Expo's documentation and the library's page.** Look for Expo support, a config plugin or a known workaround.
3. **Build a throwaway spike** of the riskiest feature in a development build.
4. **Count who will touch native code.** If nobody on the team can read Swift or Kotlin, avoid designing around lots of it.
5. **Check build and compliance rules.** Some organizations require builds to run on their own CI. Expo's local build options may still fit.
6. **Decide by evidence.** If the spike works inside Expo, stay.

If step 3 fails in a way a plugin or module cannot fix, you have a real reason to go custom.

## Moving between setups

Moving from Expo to bare is not a one-way door. You can run the prebuild command to generate native folders, then continue to maintain them. You can also keep using Expo libraries in a bare project, because they are normal packages.

Moving back, from bare to managed, is harder if you have made many manual native edits, because you must translate each into configuration. This is another reason to try the managed path first: it is easier to leave than to rejoin.

## Mistakes to avoid

- **Starting bare "to be safe."** It adds maintenance cost, and a plugin or module often covers the need.
- **Editing generated native folders in a managed project.** The edits are lost on the next prebuild. Use config or a plugin.
- **Treating Expo Go as the final environment.** Move to a development build early to catch native issues.
- **Ignoring the upgrade path.** Whichever way you go, schedule regular React Native upgrades. Our [maintenance and support](/services/maintenance-support) service covers this for teams that prefer not to carry it alone.

For more on what Expo includes, read [React Native with Expo](/blog/react-native-with-expo). If you are still choosing a framework, [Flutter vs React Native](/blog/flutter-vs-react-native) compares them.

## Questions people ask

### Is Expo better than React Native CLI?

For most new apps, it is the easier choice, because it handles project setup, native modules, builds and updates. The CLI gives you direct control of native folders, which matters only if you have requirements Expo cannot meet.

### Can I use native modules in Expo?

Yes. Use a development build, and add libraries that have a config plugin or write your own native module with the Expo Modules API. Expo Go itself only supports the modules bundled into it.

### Do I need to eject from Expo?

The term is outdated. You can generate native folders with prebuild when you want them, and you can use Expo libraries in a project you manage by hand, so there is no single point of no return.

### Does using Expo make my app slower or larger?

An Expo app is a standard React Native app, so runtime performance is the same for the same code. Size depends on which native modules you include, so check your release build and drop what you do not use.

If you are weighing this for a real product, Hicaso builds with [React Native](/technologies/react-native) and can help you pick a setup.
