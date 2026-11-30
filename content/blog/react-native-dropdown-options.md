---
headline: React Native dropdown options: native pickers, libraries and custom sheets
seoTitle: React Native Dropdown: 4 Ways to Build One — Hicaso
description: Compare the ways to build a dropdown in React Native, from the native picker to libraries and a custom bottom sheet, and pick the right one.
category: mobile
date: 2027-02-08
keyword: react native dropdown
---

React Native has no single built-in dropdown component that looks and behaves the same on iOS and Android. You have four realistic options: the community native picker, a dropdown library, a modal with a list that you build yourself, or a bottom sheet. Which one fits depends on how many options you have, whether users need to search, and how closely the control must match each platform.

This guide walks through each approach, what it costs you in code and maintenance, and how to choose without rebuilding the control three months later.

## Why there is no built-in dropdown

On the web, a `<select>` element gives you a dropdown for free. In React Native there is no equivalent in the core library. Older versions shipped a `Picker` component, but it was moved out of core and now lives in a community package, `@react-native-picker/picker`.

The reason is that each platform expects a different interaction. On iOS, a selection from a short list usually appears as a wheel or a menu. On Android, it is a dialog or a spinner-style dropdown. A single cross-platform widget either hides those differences or imitates one platform badly. So you pick a strategy.

Before you pick, answer four questions:

1. How many options will there be? Five, fifty or five thousand?
2. Do users need to search or type to filter?
3. Can the user choose more than one value?
4. Do you need the control to look identical on both platforms, or should it feel native on each?

## Option 1: the native picker package

`@react-native-picker/picker` renders the real platform control. You wrap `Picker.Item` entries inside a `Picker`, pass the selected value and an `onValueChange` handler, and the platform draws the UI.

```tsx
import { Picker } from '@react-native-picker/picker';

<Picker
  selectedValue={country}
  onValueChange={(value) => setCountry(value)}
>
  <Picker.Item label="India" value="IN" />
  <Picker.Item label="United Kingdom" value="GB" />
  <Picker.Item label="United States" value="US" />
</Picker>
```

**What it is good for.** Short lists, forms that should feel native, and teams that want the least code. Accessibility behavior comes from the platform, so screen readers already know how to announce it.

**Where it falls short.**

- Styling is limited. On iOS the wheel takes up a large block of the screen unless you wrap it in a modal. On Android you get a dialog or dropdown whose look you mostly cannot change.
- There is no search and no multi-select.
- The two platforms look different, which is by design but can clash with a strong brand style.

If your list has under a dozen items and the visual design is flexible, this is often the right answer.

## Option 2: a dropdown library

Several community libraries give you a styled dropdown with search, multi-select and custom item rendering. Examples include `react-native-element-dropdown`, `react-native-dropdown-picker` and `react-native-select-dropdown`. All three are maintained by third parties, so check each one's repository before you commit.

A library is attractive because you get a working, styled control in minutes and the same look on both platforms.

Check these things before you install one:

- **Maintenance.** When was the last release, and are issues answered? A dropdown library that stops tracking React Native releases becomes a blocker at upgrade time.
- **New Architecture support.** If you use or plan to use React Native's New Architecture, confirm the library works with it.
- **List performance.** Some libraries render every option at once. A long list inside a plain `ScrollView` will lag. Look for virtualized rendering built on `FlatList`.
- **Accessibility.** Test with VoiceOver on iOS and TalkBack on Android. Custom controls often skip the roles and labels that the native picker provides for free.
- **Inside scroll views.** Dropdowns that open as an absolutely positioned layer can be clipped or can fight with a parent `ScrollView`. Test your actual screen, not the demo.

The trade-off is a dependency you do not control. Pin the version, read the changelog on every upgrade, and keep a plan for replacing it.

## Option 3: a modal with your own list

Building the control yourself is less work than it sounds. The pattern is a pressable field that looks like an input, a `Modal`, and a `FlatList` of options.

```tsx
<Pressable onPress={() => setOpen(true)} accessibilityRole="button">
  <Text>{selected?.label ?? 'Select a country'}</Text>
</Pressable>

<Modal visible={open} animationType="slide" transparent>
  <FlatList
    data={options}
    keyExtractor={(item) => item.value}
    renderItem={({ item }) => (
      <Pressable
        onPress={() => {
          setSelected(item);
          setOpen(false);
        }}
      >
        <Text>{item.label}</Text>
      </Pressable>
    )}
  />
</Modal>
```

You can add a `TextInput` at the top that filters `options` for search, a checkmark on the selected row, and a close button. Because you own the markup, you control the design, the animation and the accessibility labels.

**Cost.** You write and test it once, then reuse it as a shared component across the app. A single well-built `SelectField` component usually beats several one-off dropdowns scattered through screens.

**Watch for these details:**

- Handle the Android back button so it closes the modal instead of leaving the screen. The `onRequestClose` prop on `Modal` is for this.
- Handle the keyboard when the search field is focused. See our guide to [React Native keyboard handling](/blog/react-native-keyboard-handling) for the layout problems this causes.
- Give each option an accessibility role and state so screen readers announce which one is selected.
- Use `keyExtractor` and a stable `value`, not the array index.

## Option 4: a bottom sheet

A bottom sheet is the modal approach with a better feel on phones. The list slides up from the bottom, the user can drag it to dismiss, and the thumb reaches every option. Many apps use this as their standard selection pattern.

You can build it with the `Modal` component and a translate animation, or use a bottom sheet library built on `react-native-reanimated` and `react-native-gesture-handler`. Using a library brings the same maintenance questions as option 2, with the added requirement that Reanimated and Gesture Handler are installed and configured.

Bottom sheets work well for medium lists with search, such as picking a country, a city or a category. They work less well for tiny lists, where a sheet feels heavy, and for forms where several dropdowns appear on one screen, because each sheet interrupts the flow.

## How to choose

| Situation | A sensible choice |
|---|---|
| Fewer than about ten options, standard form | Native picker package |
| Long list that needs search | Custom modal or bottom sheet with a `FlatList` |
| Multi-select with tags | Dropdown library, or a custom sheet with checkboxes |
| Strict brand design, same look on both platforms | Custom component |
| Prototype or internal tool | Dropdown library for speed |

If you are unsure, start with the custom modal. It is the option that never leaves you stuck, because every requirement that arrives later, such as grouping, icons or async loading, is something you can add yourself.

## Common problems and fixes

### Options load from an API

Do not block the control while data loads. Show a loading row inside the list, and handle the empty and error states. If the list is large, fetch pages as the user scrolls or send the search term to the server instead of filtering on the device.

### The selected value is not in the list

Store the value, not the label, and look the label up from the options. If the saved value disappears from a later list, show it anyway or clear it deliberately, rather than showing a blank field.

### Dropdowns inside a `ScrollView`

Nested scrolling is the most common source of bugs. A modal or sheet sidesteps it, because the list lives outside the parent scroll view. If you must use an inline dropdown, test scrolling on a real Android device, since the behavior differs from the iOS simulator.

### Forms and validation

Treat the dropdown as a controlled input. Connect it to your form library, show an error under the field when it is required, and make the entire field pressable, not only the arrow icon. For more on inputs in general, see our [React Native TextInput guide](/blog/react-native-textinput-guide).

## Questions people ask

### Is there an official dropdown component in React Native?

No. The core library does not include one. The nearest official option is the `@react-native-picker/picker` package, which is maintained by the community and renders the platform's own control.

### Which dropdown library should I use in React Native?

There is no single correct answer, because the options change over time. Check recent releases, open issues, support for your React Native version and the way the library handles long lists. If none meets your needs, a small custom component is often safer than a stale dependency.

### How do I add search to a React Native dropdown?

Put a `TextInput` above a `FlatList` inside a modal or bottom sheet, keep the query in state and filter the options as the user types. For very large or server-side lists, debounce the input and send the query to your API.

### How do I make a dropdown accessible?

Give the field a button role and a label that includes the current value, give each option a role and a selected state, and test with VoiceOver and TalkBack. The native picker handles most of this for you, which is a real reason to choose it for simple cases.

If you want a team to build and maintain a React Native app with you, see [our React Native development page](/technologies/react-native) and tell Hicaso what you need.
