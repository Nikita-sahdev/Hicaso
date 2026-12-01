---
headline: React Native performance: finding and fixing slow screens
seoTitle: React Native Performance: Fix Slow Screens — Hicaso
description: Find and fix slow React Native screens, covering lists, re-renders, images, animations and the New Architecture, with a profiling workflow.
category: mobile
date: 2027-01-13
keyword: react native performance
---

Most slow React Native screens come from a short list of causes: long lists that render too much, components that re-render on every state change, large or unoptimized images, animations that run on the JavaScript thread, and heavy work done during a tap or a screen transition. Measure first, find which one you have, then fix it.

This post gives you a profiling workflow, then walks through each cause with the fix. Examples assume a recent React Native version. Check the documentation for the version you use, because details change.

## Measure before you change anything

Guessing wastes days. Use the tools that exist.

1. **Test a release build on a real, modest device.** Development mode adds a lot of overhead, and a fast new phone hides problems your users will see. Judge performance only from release builds.
2. **Use React Native DevTools** (the debugger shipped with recent versions) and its profiler to see which components render and how long they take.
3. **Use the platform profilers.** Xcode Instruments on iOS and Android Studio's profiler show CPU, memory and frame behavior at the native level.
4. **Turn on the performance monitor** to watch frame rates for the JavaScript thread and the UI thread. A drop in one but not the other tells you where to look.
5. **Write down a baseline** for the screen: time to appear, time for a tap to respond, and scroll smoothness. Re-measure after each change.

If JavaScript frames drop while the UI thread is fine, you are doing too much work in JavaScript. If the UI thread drops, the problem is the view hierarchy, images or native work.

## Long lists

Lists are the biggest source of trouble. Never render a long list with a plain `ScrollView` and `map`, because it builds every row at once.

Use `FlatList` or `SectionList`, which render rows near the viewport. For large or fast-scrolling lists, some teams adopt a third-party list library built for speed, and the FlashList library from Shopify is a common one. Test it against `FlatList` on your own data before switching.

Tips that apply to `FlatList`:

- **Give every row a stable key** through `keyExtractor`, based on a real ID, not the array index.
- **Memoize the row component** with `React.memo` so unchanged rows do not re-render when the list updates.
- **Keep `renderItem` cheap.** No heavy calculations or new objects created on every call.
- **Provide `getItemLayout`** when rows have a fixed height. It lets the list skip measuring.
- **Tune the windowing props,** such as `initialNumToRender`, `maxToRenderPerBatch` and `windowSize`, and check the effect on your device.
- **Avoid nesting a vertical list inside another vertical `ScrollView`.** It disables virtualization.
- **Paginate.** Load more data as the user nears the end, using `onEndReached`, rather than fetching thousands of items.

A memoized row looks like this:

```tsx
const Row = React.memo(function Row({ item, onPress }: RowProps) {
  return (
    <Pressable onPress={() => onPress(item.id)}>
      <Text>{item.title}</Text>
    </Pressable>
  );
});
```

For `React.memo` to help, the props must stay the same between renders. Pass a stable `onPress` created with `useCallback`, not a new function each time.

## Unnecessary re-renders

When state changes, React re-renders the component and its children. On a complex screen, one text input updating state on every keystroke can re-render the whole tree.

Fixes, in order of how often they help:

- **Move state down.** Keep state in the smallest component that needs it. An input's text value rarely needs to live in the screen's top level.
- **Split large components** so that a change in one part does not touch the rest.
- **Memoize** with `React.memo`, `useMemo` and `useCallback`, where a profile shows repeated expensive renders. Do not add them everywhere, because they have their own cost and clutter the code.
- **Avoid creating new objects and arrays in props** on every render when the child is memoized, such as inline `style={{...}}` on a memoized component.
- **Select narrowly from global state.** If you use a store, subscribe to the slice a component needs, not the whole store.
- **Check context.** A frequently changing value in a React context re-renders every consumer. Split contexts or move fast-changing data elsewhere.

Newer versions of React also offer a compiler that can apply memoization automatically in some projects. If you want to try it, follow the React and Expo documentation for your version, and measure the result.

## Images

Images often cause the most memory pressure and the slowest first paint.

- **Serve the right size.** Do not load a very large photo into a small thumbnail. Ask your backend or CDN for a resized version.
- **Use modern formats** such as WebP where your platforms support it, and compress.
- **Cache.** The built-in `Image` caches to a degree. Libraries such as `expo-image` add stronger caching, placeholders and transitions.
- **Show placeholders,** or blurred previews, so the screen feels responsive while images load. We cover loading states in [skeleton loading in React Native](/blog/skeleton-loading-in-react-native).
- **Avoid decoding many large images at once** in a list. Smaller sources and fewer simultaneous loads help.

## Animations

Animation that runs on the JavaScript thread competes with your app logic, so it stutters when JavaScript is busy.

- **Use the Reanimated library** for gesture-driven and complex animations. It runs animation logic on the UI thread through worklets.
- **For simple animations,** the built-in `Animated` API with `useNativeDriver: true` moves work to the native side, for properties it supports such as opacity and transforms.
- **Animate transforms and opacity,** not layout properties such as width or margin, which force layout passes.
- **Avoid state updates for every animation frame.** Drive the value with a shared value or animated value instead.
- **Use the layout animation helpers** for simple list changes, and test on both platforms because behavior differs.

## Work that blocks the JavaScript thread

JavaScript is single-threaded. A heavy loop, a large JSON parse or a big sort blocks taps and animations.

- **Move work off the critical moment.** Run `InteractionManager.runAfterInteractions` to defer work until a transition ends.
- **Reduce the amount of data.** Ask the API for only the fields and rows needed.
- **Do expensive work natively or on a server** when it is truly heavy, such as image processing or big data transformation.
- **Avoid unnecessary `console.log` calls** in release code, especially inside loops and render functions. Strip them in production builds.
- **Check network behavior.** Slow screens are often slow requests. Cache, batch and show cached data first, then refresh.

## Startup and navigation

- **Use the Hermes engine,** which is the default in current React Native versions, for faster startup and lower memory use.
- **Load less at launch.** Do not initialize every SDK and fetch every dataset before the first screen. Defer analytics, feature flags and secondary data.
- **Lazy-load screens** where your navigation library supports it, and keep heavy screens out of the initial bundle's critical path.
- **Keep the root layout light.** Anything in the root re-renders often and delays everything below it.
- **Remove unused dependencies,** which add to bundle size and parse time.

## The New Architecture

Recent React Native versions use a newer architecture with a new renderer and a way for JavaScript to call native code directly, replacing the older asynchronous bridge. In current releases it is enabled by default for new projects, so check your version's release notes.

What it changes for you:

- Less serialization overhead between JavaScript and native code.
- Better support for concurrent React features.
- A requirement that native libraries support it. Before upgrading, check that your important libraries do.

It is not a fix for a slow screen on its own. Poor list code or excess re-renders stay slow after an upgrade, so do the fixes above regardless.

## A quick triage list

When a screen feels slow, work through these:

1. Is it a release build on a real device?
2. Does the profiler show many re-renders of one component?
3. Is a long list built without virtualization, or with unstable keys?
4. Are images much larger than their display size?
5. Is an animation running on the JavaScript thread?
6. Is a heavy function running during a tap or transition?
7. Is the network call slow, with nothing cached to show?

Fix the first yes, measure again, and repeat. Performance regressions creep back in, so add a performance check to your release testing. Our [QA and testing](/services/qa-testing) work includes this kind of device testing.

For deeper context on choosing a stack, see [Flutter vs React Native](/blog/flutter-vs-react-native).

## Questions people ask

### Why is my React Native app slow?

The usual causes are a long list built without virtualization, too many re-renders, large images, animations on the JavaScript thread, or heavy work during interactions. Profile a release build on a real device to find which one applies to you.

### Is React Native slower than native?

For typical screens users cannot tell the difference. Very graphics-heavy or real-time features can favor native code, and you can add native modules for those parts.

### Does Hermes make React Native faster?

Hermes is a JavaScript engine designed for React Native, and it improves startup time and memory use. It is on by default in current versions, so you probably have it already.

### Should I use FlatList or FlashList?

Start with `FlatList` and tune it, since it is built in. If you still see dropped frames on large lists after fixing rows and keys, test FlashList on your own data and compare.

If your app needs a performance review or a rebuild of slow screens, Hicaso's [mobile app development service](/services/mobile-app-development) covers it, and you can read more about our [React Native work](/technologies/react-native).
