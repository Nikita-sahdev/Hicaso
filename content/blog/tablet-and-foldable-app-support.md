---
headline: Tablet app design: how to adapt a phone app for tablets and foldables
seoTitle: Tablet App Design for Phones, Tablets, Foldables — Hicaso
description: Learn how to adapt a phone app to tablets and foldables: adaptive layouts, input support, resizable windows and what to test on devices.
category: mobile
date: 2028-01-21
keyword: tablet app design
---

Good tablet app design starts by treating screen size as a range, not as "phone" and "tablet". You build layouts that respond to the space the app actually has, then add support for larger-screen habits such as a keyboard, a pointer and side-by-side panes.

A phone layout stretched across a tablet looks unfinished and wastes the screen. A foldable adds a harder problem, because the window can change size while the app is running.

## Think in window sizes, not device types

The old approach was to ask "is this a tablet?" That question breaks down quickly. An iPad can show your app in a narrow Split View column. An Android phone can open it in a floating window. A foldable can be a phone one second and a small tablet the next.

Both platforms now steer you toward size classes:

- **iOS and iPadOS.** Size classes describe horizontal and vertical space as compact or regular. SwiftUI and Auto Layout both respond to them, and iPadOS apps can be resized in multitasking modes.
- **Android.** Window size classes (compact, medium, expanded) are available through the Jetpack WindowManager library and are the recommended input for choosing a layout. The Android developer site has official large screen guidance and quality guidelines worth reading before you start.

The rule is simple: base layout decisions on the window the app is given, not on the hardware model.

## Common layout patterns for larger screens

You do not need a new design for every screen. A small set of patterns covers most apps.

### List and detail

A phone shows a list, and tapping an item pushes a detail screen. On a wide window, show both at once: list on the left, detail on the right. On iOS this is what `NavigationSplitView` in SwiftUI is for. On Android, the canonical layouts include list-detail, and Compose has adaptive navigation components for it.

### Navigation that changes with width

A bottom navigation bar works on a phone and looks stretched on a tablet. Wider windows usually switch to a navigation rail or a sidebar. Use the bar on compact windows and the rail or sidebar on larger ones.

### Constrained content width

Text that runs across a very wide screen is hard to read. Cap the width of reading content and forms, and use the remaining space for secondary panels or white space. A single column of cards can become a grid with more columns as width grows.

### Supporting pane

Some screens suit a main area and a smaller panel, such as a document with comments or a product page with filters. On a phone the panel becomes a sheet or a separate screen.

## What changes about input

Tablets are used differently. People attach keyboards, use a pointer or stylus, and work with several apps visible at once. Plan for these early, because they affect structure more than visual polish.

1. **Keyboard.** Support tab order, keyboard shortcuts for frequent actions, and a visible focus state. On iPad this can include the shortcut discovery menu. On Android, large screens and Chromebooks expect hardware keyboard support.
2. **Pointer.** Hover states, right-click or secondary-click menus and sensible cursor behavior make the app feel at home on a tablet with a trackpad or mouse.
3. **Stylus.** Only matters if your app has drawing, handwriting or annotation. If it does, check the official Apple Pencil and Android stylus documentation.
4. **Drag and drop.** Moving content between apps in multiwindow is a real use case on both platforms, especially for documents, images and files.
5. **Orientation.** Do not lock to portrait. Tablets are used in both orientations, and recent Android versions are moving away from letting apps restrict orientation and resizing on large screens. Check developer.android.com for the current behavior for your target API level.

## Foldables: the window can change while the app runs

Foldable support is mostly the same work as tablet support, plus handling changes in flight. When the user unfolds the device, your app gets a new window size and often has to keep its state.

- **Do not restart or lose state on resize.** If the user is in the middle of a form when they unfold the phone, they should see the same form in a larger layout.
- **Respect the fold or hinge.** Jetpack WindowManager reports fold features and postures, such as tabletop mode, where the phone is half-folded and rests on a surface. Avoid placing important controls across the fold.
- **Use the extra space with purpose.** Showing a map and its list side by side, or a video above and controls below in tabletop posture, are examples where the larger area helps.

You do not need to build for every posture. Start with correct resizing and no lost state, which handles most foldable use, then add posture-aware layouts if your app is media, camera or productivity focused.

## Cross-platform frameworks

Flutter and React Native can both build adaptive layouts, but neither does it for you.

- **Flutter.** `LayoutBuilder` and `MediaQuery` give you the available size, and you choose the layout from it. Keep widgets independent of fixed widths so they can be reused across breakpoints.
- **React Native.** Use the window dimensions from the `Dimensions` API or the `useWindowDimensions` hook, and recompute on change so resizing works. Be careful with absolute sizes.

In both cases, the same discipline applies: define two or three breakpoints, build each screen once per layout mode, and share the components inside. If you are deciding between them, see our comparison of [Flutter and React Native](/blog/flutter-vs-react-native).

## How to test properly

Emulators help but do not replace real use.

- **Android Studio** includes resizable and foldable emulator profiles. Use the resizable one to drag the window through every size.
- **Xcode simulators** cover iPad models and multitasking sizes. Test Split View and Slide Over, not only full screen.
- **Rotate and resize with data on screen.** Check that scroll position, text input and navigation state survive.
- **Test with a keyboard and pointer.** Tab through every screen once.
- **Test on at least one real tablet and, if you support them, one real foldable.** Touch targets, text size and performance feel different in the hand.

Write the test list down and run it before each release. Large-screen bugs are easy to introduce with an unrelated change.

## Do you need tablet support at all?

It depends on who uses the app. If your users are mostly on phones and the app is a quick-use tool, a clean phone layout that is not broken on a tablet may be enough. If your users work in the app for long sessions, such as field teams, clinicians, sales teams or students, tablet support often changes how useful the app is.

Check your own analytics for tablet and large-window usage before deciding. If you are planning a first release, our guide to [what to include in an app MVP](/blog/what-to-include-in-an-app-mvp) can help you decide what to defer.

## Questions people ask

### Do I need a separate tablet app?

Not usually. Both iOS and Android support a single app that adapts to the window. A single codebase with adaptive layouts is easier to maintain than two apps, and it covers foldables and multitasking too.

### What is the minimum I should do for tablets?

Make sure the app runs without distortion in every orientation and in a resized window, cap text width, and avoid fixed-width layouts. That removes the "stretched phone app" look and is a sensible baseline.

### Are foldables worth supporting?

If your app already resizes correctly for tablets and multiwindow, most of the foldable work is done. The extra effort is handling live size changes without losing state, plus optional posture layouts.

### How do I test a foldable without owning one?

Use the foldable and resizable emulator profiles in Android Studio. They simulate the size change and the fold, though they cannot replace testing hinge behavior on a real device.

If you want a team to design and build an app that works across phones, tablets and foldables, see [our mobile app development service](/services/mobile-app-development) and talk to Hicaso about your users and devices.
