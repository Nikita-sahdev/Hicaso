---
headline: React Native keyboard handling: keep inputs visible and dismiss it cleanly
seoTitle: React Native Keyboard Handling Guide — Hicaso
description: Keep inputs visible above the keyboard on iOS and Android, dismiss it on tap, and set the right keyboard type with working React Native patterns.
category: mobile
date: 2027-02-17
keyword: react native keyboard
---

In React Native, the on-screen keyboard covers whatever sits at the bottom of your screen unless you tell the layout to move. The core tools are `KeyboardAvoidingView` to push content up, `Keyboard.dismiss()` to close it, and the `keyboardType` and related props on `TextInput` to show the right keys. The difficulty is that iOS and Android behave differently, so the same code can work on one and break on the other.

This guide covers each problem in the order you will meet it: keeping an input visible, scrolling long forms, dismissing the keyboard, and choosing the keyboard that matches the data.

## Why the keyboard causes layout problems

When the keyboard opens, it does not resize your React Native view by default on iOS. It slides over the top of it. An input near the bottom of the screen ends up hidden, and the user types blind.

On Android, the behavior depends on the `windowSoftInputMode` setting in the app's manifest. The default for React Native projects is usually `adjustResize`, which shrinks the window so content can reflow. But apps that go edge to edge, and recent Android versions that changed how window insets work, can behave differently. Test on a real device and the Android version you support, not only the emulator.

That platform split is why most keyboard bugs appear as "works on iPhone, broken on Android" or the other way round.

## Keeping an input visible with KeyboardAvoidingView

`KeyboardAvoidingView` is a core component that adjusts its height, position or padding when the keyboard appears. The `behavior` prop decides how.

```tsx
import { KeyboardAvoidingView, Platform } from 'react-native';

<KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === 'ios' ? 'padding' : undefined}
>
  {/* your screen */}
</KeyboardAvoidingView>
```

A pattern that works for many screens: use `padding` on iOS, and on Android either leave `behavior` undefined and rely on `adjustResize`, or use `height`. The three values for `behavior` are `height`, `position` and `padding`.

### The keyboardVerticalOffset trap

If your screen has a header, such as a navigation bar, the keyboard avoiding view starts below the top of the screen but thinks it starts at zero. The result is content that stops too low or too high. Fix it with `keyboardVerticalOffset`, set to the height of anything above the view. React Navigation exposes the header height through its `useHeaderHeight` hook, which is a clean way to get that value.

### Other common mistakes

- **Missing `flex: 1`.** If the avoiding view has no flex, it wraps its content and has nothing to resize.
- **Wrapping the wrong thing.** Wrap the whole screen content, including any fixed footer button, so that the button rides up with the keyboard.
- **Nesting several avoiding views.** Two of them double the offset. Use one per screen.
- **Safe area confusion.** Combine it carefully with safe area insets, since the bottom inset disappears from view while the keyboard is open.

## Long forms: use a scroll view

`KeyboardAvoidingView` pushes the whole layout, which is fine for a single input and a button. For a form with many fields, the focused field can still end up off screen. A scrollable container solves this.

You have two sensible paths:

1. **A `ScrollView` inside a `KeyboardAvoidingView`.** Set `keyboardShouldPersistTaps="handled"` on the scroll view so a tap on a button works while the keyboard is open, instead of the first tap only closing the keyboard.
2. **A community library built for this.** `react-native-keyboard-controller` is a widely used package that provides keyboard-aware scroll views and animated keyboard tracking. As with any third-party package, check its current compatibility with your React Native version before adopting it.

For long forms, the second path usually produces smoother results, because it scrolls the focused input into view and tracks the keyboard animation frame by frame rather than jumping.

A small but important setting is `contentContainerStyle` with `flexGrow: 1`. Without it, a short form will not fill the screen and your fixed button floats in the wrong place.

## Dismissing the keyboard

Users expect to close the keyboard by tapping outside the input, scrolling, or pressing a "Done" key. None of these happen on their own in every case, so wire them up.

### Dismiss on tap outside

Wrap the screen in a `TouchableWithoutFeedback` or `Pressable` that calls `Keyboard.dismiss`.

```tsx
import { Keyboard, Pressable } from 'react-native';

<Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss} accessible={false}>
  {/* form */}
</Pressable>
```

Setting `accessible={false}` stops screen readers from treating the whole screen as one big button.

### Dismiss on scroll

On a `ScrollView` or `FlatList`, set `keyboardDismissMode`. The value `on-drag` closes the keyboard as soon as the user scrolls. On iOS, `interactive` lets the user drag the keyboard down with their finger, which feels natural. Android supports `on-drag` and `none`.

### Dismiss on submit

For the last field, call `Keyboard.dismiss()` inside `onSubmitEditing`. For moving between fields, hold a ref to the next input and call `focus()` on it when the user presses the return key.

```tsx
<TextInput
  returnKeyType="next"
  onSubmitEditing={() => passwordRef.current?.focus()}
  blurOnSubmit={false}
/>
```

Check the current `TextInput` documentation for the exact name of the submit-behavior prop in your React Native version, since props in this area have changed over time.

### Dismiss when navigating

Dismiss the keyboard before you navigate away, otherwise it can stay open on the next screen or flicker on the way. Call `Keyboard.dismiss()` just before the navigation call.

## Choosing the right keyboard type

Showing the right keys is the cheapest usability win in a form. Set these props on `TextInput`:

| Data | Props to set |
|---|---|
| Email | `keyboardType="email-address"`, `autoCapitalize="none"`, `autoComplete="email"` |
| Phone number | `keyboardType="phone-pad"` |
| Whole numbers, such as a quantity | `keyboardType="number-pad"` |
| Decimals | `keyboardType="decimal-pad"` |
| Password | `secureTextEntry`, `autoCapitalize="none"`, `autoComplete="password"` |
| Search | `returnKeyType="search"` |
| One-time code | `textContentType="oneTimeCode"` on iOS, `autoComplete="sms-otp"` on Android |

A few things to know:

- `number-pad` and `decimal-pad` have no minus key on iOS. If you need negative numbers, use a different approach.
- `keyboardType` only changes the keyboard. It does not stop a user pasting letters into a numeric field, so validate the value in code.
- The `returnKeyType` prop changes the label of the return key, such as "Next", "Done" or "Go". Use it to tell users what pressing the key will do.
- `autoCorrect={false}` is worth setting on usernames, codes and email fields.

You can read more about the OTP case in our guide to [phone OTP login in React Native](/blog/react-native-otp-login).

## Keyboard events when you need them

Sometimes a layout needs exact keyboard information, for example to float a chat input above the keyboard. The `Keyboard` module offers `addListener` for events such as `keyboardDidShow` and `keyboardDidHide`, with the keyboard's height in the event data. On iOS, the `keyboardWillShow` and `keyboardWillHide` events fire before the animation, which lets you animate in step with it. On Android, the "will" events are not available, so use the "did" events there.

Always remove listeners in the cleanup function of your effect, or you will leak handlers and trigger updates on unmounted screens.

For chat screens in particular, the standard approach is an inverted `FlatList` plus a keyboard-aware input bar, using a library rather than hand-rolled math, because the animation timing is hard to get right on both platforms.

## A checklist before you ship a form

1. Test every screen with an input on a small iPhone, a large iPhone and at least one Android phone.
2. Test with the keyboard open, then rotate the device if you support landscape.
3. Confirm the primary button is reachable while the keyboard is open.
4. Confirm a tap on that button works on the first tap.
5. Check that return keys move focus in a sensible order and the last one submits.
6. Test with a hardware keyboard and with a third-party keyboard, since both change what the system reports.

## Questions people ask

### Why does KeyboardAvoidingView not work on Android?

Android already resizes the window when `windowSoftInputMode` is `adjustResize`, so adding a `padding` behavior on top can double the adjustment. Many apps apply `padding` only on iOS and let Android handle it. If your app draws edge to edge, check how your window insets are configured.

### How do I hide the keyboard in React Native?

Call `Keyboard.dismiss()` from the `Keyboard` module in `react-native`. You can call it from a button handler, from `onSubmitEditing`, or from a tap on the background of the screen.

### How do I show a numeric keyboard in React Native?

Set `keyboardType` on the `TextInput` to `number-pad`, `decimal-pad` or `phone-pad`, depending on the data. Validate the text in code as well, because users can still paste other characters.

### How do I stop the keyboard from covering my input in a ScrollView?

Put the form in a keyboard-aware scroll view, either one from a library such as `react-native-keyboard-controller` or a `ScrollView` inside a `KeyboardAvoidingView`. Set `keyboardShouldPersistTaps="handled"` so taps on buttons are not swallowed.

If you want a team to build and polish a mobile app with you, see [our mobile app development service](/services/mobile-app-development) and tell Hicaso about your project.
