---
headline: Skeleton loading in React Native: when to use it and how to build one
seoTitle: Skeleton Loading in React Native: How-To — Hicaso
description: Learn when skeleton screens beat spinners in React Native, how to build one with Reanimated, and how to keep it matched to the real layout.
category: mobile
date: 2027-03-08
keyword: skeleton loading react native
---

A skeleton screen is a placeholder made of grey shapes that mirror the layout of the content that is loading. In React Native you build one by rendering simple `View` blocks in the same sizes and positions as the real content, then animating their opacity or adding a moving shimmer. Done well, it makes a wait feel structured instead of empty. Done badly, it flashes, jumps and misleads.

This guide covers when a skeleton is the right choice, three ways to build one, and the habits that keep it aligned with your real screens.

## When a skeleton is the right choice

Skeletons suit content that has a known shape and takes a noticeable moment to arrive: feeds, lists of cards, profile pages, product grids and dashboards. The user sees where things will appear, which lowers the feeling of waiting and avoids a layout jump when data lands.

They are the wrong tool in several cases:

- **Very fast loads.** If data usually arrives in a fraction of a second, a skeleton flashes on screen and disappears, which looks like a glitch. Delay showing it by a short moment, or skip it.
- **Unknown layout.** If the shape of the result varies wildly, the skeleton will not match and will mislead.
- **Actions.** For a button press, such as submitting a form, show an inline spinner or a disabled state on the button. A skeleton implies page content.
- **Long, unpredictable waits.** If a task can take many seconds, show progress or a message about what is happening, not endless pulsing shapes.

A good rule: use a skeleton for the first load of a screen or list, use pull to refresh indicators for reloads, and keep old content visible while new data loads where you can.

## Approach 1: a plain pulsing placeholder

The least code is a grey block whose opacity animates between two values. With React Native's built-in `Animated` API, no extra library is required.

```tsx
import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

export function SkeletonBlock({ width, height, radius = 6 }) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{ width, height, borderRadius: radius, backgroundColor: '#d9d9d9', opacity }}
    />
  );
}
```

Two details matter here. `useNativeDriver: true` keeps the animation on the native thread, so it does not stutter when the JavaScript thread is busy fetching and parsing data. And the cleanup function stops the loop when the component unmounts.

You can compose `SkeletonBlock` into larger placeholders: a circle for an avatar, two lines for a title and subtitle, a rectangle for an image.

One problem with this approach is that every block runs its own animation. On a screen with many blocks, the pulses drift out of step. Drive all of them from one shared animated value, created at the skeleton container and passed down by context, so they pulse together.

## Approach 2: a shimmer

A shimmer is a lighter band that sweeps across the placeholder. It reads as "loading" more clearly than a pulse, but it needs a gradient. You can build it with `react-native-linear-gradient` or `expo-linear-gradient`, masked by the block's shape and translated horizontally by an animated value.

You can also use a library. Several community packages provide shimmer placeholders, including `react-native-skeleton-placeholder` and `moti` with its skeleton component, which builds on Reanimated. As with any dependency, check recent releases, the supported React Native version and whether it works on both platforms with the New Architecture before committing.

Things to watch with shimmer:

- A gradient per block is more expensive than a plain opacity change. On long lists, use a single shimmer layer over the whole skeleton, or cap the number of skeleton rows to what fits on screen.
- Keep the animation subtle. A fast, high contrast sweep is tiring to look at.
- The band should move in one direction and in sync across blocks.

## Approach 3: Reanimated

If your app already uses `react-native-reanimated`, you can drive the animation with shared values and run it entirely on the UI thread. This gives the smoothest result when the JavaScript thread is busy, which is common right at the moment a screen loads.

The pattern is the same: one `useSharedValue`, a `withRepeat` and `withTiming` loop, and an animated style that reads the value. Look at the current Reanimated documentation for the exact function signatures in your installed version, since the API has evolved across major releases.

## Keeping the skeleton in step with the real layout

This is where skeletons fail in practice. Someone changes the card design, forgets the skeleton, and now the placeholder is a different height from the content. The screen jumps when the data arrives, which defeats the purpose.

Use these habits:

1. **Share the layout.** Build the skeleton from the same layout constants as the real component: the same padding, image height, row gaps and font line heights. Export those values from one file.
2. **Colocate them.** Put `ProductCard` and `ProductCardSkeleton` in the same folder, and review them together in pull requests.
3. **Fix heights.** A text line has a height set by its font size and line height. Give skeleton lines the same height, and use a fixed number of lines where the real text is clamped with `numberOfLines`.
4. **Reserve image space.** Give images a fixed aspect ratio so the skeleton and the loaded image occupy the same space.
5. **Render the same count.** Show enough skeleton rows to fill the screen, no more. For a list, `Array.from({ length: 6 })` is a common starting point.
6. **Test with a slow network.** Use throttling in your emulator or a test build, so you can see the skeleton long enough to compare it with the loaded state.

For lists, keep the skeleton outside the `FlatList` while the first page loads, then swap it for the list. After the first page, show a small loading row at the end for pagination, not a full skeleton.

## Accessibility and motion

A skeleton is visual, but screen reader users still need to know the screen is loading.

- Give the container `accessibilityState={{ busy: true }}` while loading, and a label such as "Loading".
- Hide the individual placeholder blocks from the accessibility tree with `accessible={false}` and `importantForAccessibility="no-hide-descendants"` on Android, so TalkBack does not read out dozens of empty elements.
- Respect the reduce motion setting. React Native exposes `AccessibilityInfo.isReduceMotionEnabled()`, and Reanimated has its own reduced motion handling. When reduce motion is on, use a static placeholder with no animation.
- Keep enough contrast between the placeholder and the background that the shapes are visible, in both light and dark themes. Use theme colors for the skeleton instead of hard-coded grey.

## Loading states beyond the first render

A skeleton is one state in a set. Plan all of them:

| State | What to show |
|---|---|
| First load | Skeleton matching the layout |
| Reload with existing data | Keep content, show a pull to refresh indicator |
| Empty result | An empty state with an explanation and an action |
| Error | A clear message and a retry button |
| Offline | Cached content if you have it, with a notice |

A common bug is a skeleton that never goes away because the request failed and nothing handles the error. Always have an exit from the loading state.

Data libraries help with this. TanStack Query exposes flags such as `isLoading`, `isFetching` and `isError`, and you can decide whether to show a skeleton only when there is no cached data yet. That one decision stops skeletons from reappearing every time the user returns to a screen.

## Performance tips

- Use native driven animations or Reanimated, not state updates on a timer.
- Avoid heavy shadows and many nested views in skeleton blocks.
- Do not mount a full-screen skeleton and the real screen at once. Swap them.
- Memoize skeleton components that take no props, with `React.memo`.
- For a first launch, consider whether a splash screen followed by a skeleton is one too many loading stages. Aim for one clear loading experience.

For more on speeding up your app generally, see our notes on [React Native performance tips](/blog/react-native-performance-tips).

## Questions people ask

### What is the difference between a skeleton screen and a spinner?

A spinner says that something is loading but gives no clue about what. A skeleton shows the structure of the content to come, so the page feels like it is assembling. Spinners suit short actions, skeletons suit page and list loads.

### Is there a built-in skeleton component in React Native?

No. You build one from `View` and `Animated`, or you use a community library. The shapes are simple enough that many teams write their own small set of components.

### Do skeleton screens make an app faster?

They do not change how long the data takes. They change how the wait feels, and they prevent layout shifts when content arrives. If the underlying request is slow, fix that separately with caching, smaller payloads or pagination.

### How many skeleton items should I show in a list?

Show enough to fill the visible screen, usually around five to eight rows depending on row height. More than that wastes rendering work and gives users nothing extra to see.

If you want a team to design and build polished loading states into your app, see [our UI and UX design service](/services/ui-ux-design) and talk to Hicaso about what you are building.
