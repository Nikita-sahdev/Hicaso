---
headline: React Native TextInput example: multiline, keyboard types, secure entry
seoTitle: React Native TextInput Example and Guide — Hicaso
description: A practical React Native TextInput guide with code for multiline fields, keyboard types, secure entry, focus handling and common pitfalls.
category: mobile
date: 2027-02-01
keyword: react native textinput example
---

`TextInput` is React Native's built-in component for typing text. You control it with a `value` and an `onChangeText` handler, and you shape the experience with props: `multiline` for text areas, `keyboardType` for the right keyboard, `secureTextEntry` for passwords and `ref.focus()` to move between fields.

This guide has copy-ready examples for the cases you will meet most, and the mistakes that cause bugs. Props can change between React Native versions, so confirm details in the official `TextInput` documentation for your version.

## A basic controlled input

```tsx
import { useState } from 'react';
import { TextInput, StyleSheet } from 'react-native';

export function NameField() {
  const [name, setName] = useState('');

  return (
    <TextInput
      style={styles.input}
      value={name}
      onChangeText={setName}
      placeholder="Full name"
      autoCapitalize="words"
      autoComplete="name"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});
```

Points to notice:

- `onChangeText` gives you the new string directly. Use `onChange` only if you need the full event object.
- Setting `value` and `onChangeText` together makes the input controlled: state is the source of truth.
- A `TextInput` has no border or padding by default, so you style it yourself.
- Keep `fontSize` at 16 or more where you can. It is more readable, and it avoids surprises such as page zoom on web builds.

## Multiline text areas

Add `multiline` to allow several lines:

```tsx
<TextInput
  style={{ minHeight: 100, textAlignVertical: 'top' }}
  value={notes}
  onChangeText={setNotes}
  multiline
  numberOfLines={4}
  placeholder="Write a note"
/>
```

Things that trip people up:

- **Vertical alignment.** On Android, multiline text starts in the middle by default, so set `textAlignVertical: 'top'`.
- **Height.** `numberOfLines` is Android-only in effect. For consistent behavior on both platforms, set `minHeight` (and a `maxHeight` if you want it to stop growing) in the style.
- **Return key.** In a multiline input, the return key inserts a new line. It does not submit.
- **Auto-growing.** Multiline inputs expand with their content when you do not fix their height. If your layout breaks, cap it with `maxHeight`.
- **Character limits.** Use `maxLength`, and show a counter built from `value.length` so users see the limit before they hit it.

## Keyboard types and input hints

Choose the keyboard that fits the data. It saves taps and reduces mistakes.

| Data | Suggested props |
|---|---|
| Email | `keyboardType="email-address"`, `autoCapitalize="none"`, `autoComplete="email"` |
| Phone | `keyboardType="phone-pad"`, `autoComplete="tel"` |
| Whole numbers | `keyboardType="number-pad"` |
| Decimal numbers | `keyboardType="decimal-pad"` |
| URL | `keyboardType="url"`, `autoCapitalize="none"` |
| Search | `returnKeyType="search"`, `autoCorrect={false}` |

Some caveats:

- **A numeric keyboard does not validate.** Users can still paste letters, so validate the value in code.
- **`number-pad` and `decimal-pad` have no return key on iOS,** so users cannot dismiss or submit from the keyboard. Add a "Done" button or an accessory view, or tap outside to dismiss.
- **Decimal separators depend on the user's locale,** so a comma may appear instead of a dot. Normalize the string before parsing.
- **Keyboard types behave slightly differently on iOS and Android.** Test on both.

Relevant props such as `autoComplete`, `textContentType` (iOS) and `inputMode` help autofill and keyboards. Check the documentation for which are supported on your platforms.

## Secure entry for passwords

```tsx
const [password, setPassword] = useState('');
const [show, setShow] = useState(false);

<TextInput
  value={password}
  onChangeText={setPassword}
  secureTextEntry={!show}
  autoCapitalize="none"
  autoCorrect={false}
  autoComplete="password"
  textContentType="password"
/>
```

- `secureTextEntry` masks the characters and disables copy and some keyboard features.
- A show or hide toggle is easy to add: flip `secureTextEntry` with state. Put the toggle button next to the input, and label it for screen readers.
- For a new password field, `textContentType="newPassword"` and `autoComplete="new-password"` tell password managers to offer to save or generate one.
- Do not log the value, store it in plain text or put it in analytics events.

## Focus handling and moving between fields

To move to the next field when the user presses the keyboard's next key, use a ref:

```tsx
import { useRef } from 'react';
import { TextInput } from 'react-native';

export function LoginFields() {
  const passwordRef = useRef<TextInput>(null);

  return (
    <>
      <TextInput
        placeholder="Email"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        ref={passwordRef}
        placeholder="Password"
        secureTextEntry
        returnKeyType="done"
        onSubmitEditing={() => {
          // submit the form
        }}
      />
    </>
  );
}
```

Other helpful props and methods:

- `autoFocus` focuses the field on mount. Use it sparingly, because it opens the keyboard immediately and can surprise people.
- `ref.current?.blur()` closes the keyboard, and `Keyboard.dismiss()` does the same from anywhere.
- `onFocus` and `onBlur` let you style the focused state, such as a stronger border, or run validation on blur.
- For multiline inputs, `submitBehavior` controls whether the return key submits, blurs or adds a new line. Check your version's documentation, since this replaced an older prop named `blurOnSubmit`.

## Styling the focused and error states

Track focus in state and switch the style:

```tsx
const [focused, setFocused] = useState(false);

<TextInput
  onFocus={() => setFocused(true)}
  onBlur={() => setFocused(false)}
  style={[styles.input, focused && styles.focused, hasError && styles.error]}
/>
```

Pair the red error border with text that says what is wrong. Color alone fails for people who cannot distinguish it. Our form post, [React Native form validation](/blog/react-native-form-validation), shows how to produce those messages.

Also set `placeholderTextColor` explicitly, because the default can be too faint in dark mode, and set `selectionColor` or `cursorColor` if your brand needs it.

## The keyboard covering your input

On a phone, the keyboard takes up much of the screen and can hide the field. The basic tools:

- Wrap the screen in `KeyboardAvoidingView`, and set its `behavior` to `padding` on iOS. Test Android separately, because many projects handle it with the window's resize mode.
- Put long forms in a `ScrollView` with `keyboardShouldPersistTaps="handled"` so taps on buttons work while the keyboard is open.
- Consider a keyboard-aware scroll library for complex forms.

We go into the details in [React Native keyboard handling](/blog/react-native-keyboard-handling).

## Common pitfalls

- **Cursor jumping or lost text.** It happens when state updates are asynchronous or when you transform the text in `onChangeText` in a way that conflicts with the native value. Keep the transformation simple, and avoid setting `value` to something different from what was typed unless you mean to.
- **Typing lag in big forms.** Each keystroke updates state and re-renders. Keep the state local to the field, or use a form library that limits re-renders.
- **Autocorrect surprises.** Turn off `autoCorrect` and `autoCapitalize` for emails, usernames and codes.
- **Placeholder used as a label.** It disappears when typing. Add a visible label above the field.
- **Different behavior on web builds.** If you use React Native for Web, test the input there.
- **Input events in tests.** Use a testing library to simulate typing, and test the real device for keyboard behavior.

## Questions people ask

### How do I get the value of a TextInput in React Native?

Store it in state with `onChangeText`, and read the state when you need it. This is the controlled pattern shown above, and it is the standard way.

### How do I make a TextInput multiline?

Add the `multiline` prop, and set a `minHeight` in the style. On Android, also set `textAlignVertical: 'top'` so the text starts at the top.

### How do I hide the keyboard?

Call `Keyboard.dismiss()` from React Native, or call `blur()` on the input's ref. You can also dismiss when the user taps outside the field, using a pressable around the screen or the `keyboardDismissMode` prop on a scroll view.

### How do I move to the next input when the user taps Next?

Set `returnKeyType="next"` on the current field and call `focus()` on the next field's ref inside `onSubmitEditing`.

If you are building a mobile app and want help with forms, input handling and the rest of the screen flow, see Hicaso's [mobile app development service](/services/mobile-app-development).
