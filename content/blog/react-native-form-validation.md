---
headline: React Native form validation: inputs, a form library and schema rules
seoTitle: React Native Form Validation: A Practical Guide — Hicaso
description: Build React Native forms with validation using controlled inputs, React Hook Form and a Zod schema, with clear error messages.
category: mobile
date: 2027-01-22
keyword: react native validation
---

The cleanest way to validate a form in React Native is to describe the rules in a schema, such as one written with Zod, and connect it to a form library such as React Hook Form. The library tracks field values and errors, the schema decides what is valid, and your `TextInput` components only display the value and the message.

This post starts with a plain controlled input, so you see what the libraries are saving you, then builds a small sign-up form with a schema, and ends with the details that make validation feel right on a phone.

## The plain version: controlled inputs

A controlled input keeps its value in state:

```tsx
import { useState } from 'react';
import { TextInput, Text, View, Button } from 'react-native';

export function EmailForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!email.includes('@')) {
      setError('Enter a valid email address');
      return;
    }
    setError(null);
    // send to your API
  };

  return (
    <View>
      <TextInput
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {error ? <Text>{error}</Text> : null}
      <Button title="Continue" onPress={submit} />
    </View>
  );
}
```

This is fine for one field. With five or six fields, it grows into a pile of state variables, repeated checks and inconsistent error handling. That is where a form library earns its place.

## Pick a form library

Two options are common:

- **React Hook Form.** Popular, small, works well with React Native through its `Controller` component, and keeps re-renders low. It supports schema validation through resolvers.
- **Formik.** Another widely used option with a similar purpose, though many newer projects choose React Hook Form.

You can also write your own with `useReducer` for tiny forms. Do that only when the form has two or three fields and no shared rules.

React Native has no HTML form element, and its inputs do not expose a native `ref` value the way a browser input does. So React Hook Form's `register` shortcut for web inputs does not apply, and you wire each field with `Controller`.

## Describe the rules with a schema

A schema library such as Zod or Yup lets you write validation once, in a form that is readable and reusable on the client and server. Here is a sign-up schema with Zod:

```tsx
import { z } from 'zod';

export const signUpSchema = z
  .object({
    email: z.string().min(1, 'Email is required').email('Enter a valid email'),
    password: z.string().min(8, 'Use at least 8 characters'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  });

export type SignUpValues = z.infer<typeof signUpSchema>;
```

Notes:

- `refine` is how you write rules across fields, such as matching passwords, and `path` tells the form which field the message belongs to.
- `z.infer` gives you a TypeScript type from the schema, so your form values and your validation cannot drift apart.
- Zod's API changes between major versions, for example in how email validation is written. Check the documentation for the version you install.

## Connect the schema to the form

Install `react-hook-form` and the resolvers package, which connects schema libraries to it. Then build the form:

```tsx
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { View, TextInput, Text, Button } from 'react-native';
import { signUpSchema, SignUpValues } from './schema';

export function SignUpForm() {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { email: '', password: '', confirm: '' },
    mode: 'onTouched',
  });

  const onSubmit = async (values: SignUpValues) => {
    // call your API with values
  };

  return (
    <View>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />
      {errors.email ? <Text>{errors.email.message}</Text> : null}

      {/* password and confirm fields follow the same pattern */}

      <Button
        title="Create account"
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      />
    </View>
  );
}
```

How it works: `Controller` takes care of passing `value`, `onChange` and `onBlur` to your input. `handleSubmit` runs the schema, and only calls your `onSubmit` when everything passes. Otherwise `errors` fills with messages.

To avoid repeating this per field, wrap the `Controller`, `TextInput` and error text in a small reusable component, and pass `control`, `name` and a label.

## When to validate

The timing decides how the form feels. React Hook Form's `mode` option controls it.

| Mode | Validates when | Feels like |
|---|---|---|
| `onSubmit` | The user presses submit | Quiet, but errors arrive late |
| `onBlur` | A field loses focus | Fine for most forms |
| `onTouched` | First on blur, then on every change | Good balance: no early nagging, quick fixing |
| `onChange` | Every keystroke | Noisy, useful for password strength hints |

A good rule: do not show an error while someone is still typing their first attempt. Show it when they leave the field, then update it live as they correct it. That is what `onTouched` does.

## Writing error messages

- **Say what to do,** not what went wrong: "Use at least 8 characters" beats "Invalid password."
- **Put the message next to the field,** and keep it visible with the keyboard open.
- **Give screen readers the information.** Set `accessibilityLabel` on inputs, and consider `accessibilityLiveRegion` on Android or announcements for errors so they are not visible only.
- **Do not rely on color alone.** Pair a red border with text.
- **Keep the tone neutral.** Avoid blame such as "You entered a wrong email."

## Handling the keyboard and focus

Forms on a phone are about the keyboard.

- **Choose the right keyboard** with `keyboardType`, such as `email-address`, `numeric` or `phone-pad`. Our [TextInput guide](/blog/react-native-textinput-guide) covers the options.
- **Move between fields** with `returnKeyType="next"` and focus the next input through a ref in `onSubmitEditing`.
- **Stop the keyboard hiding fields.** Use `KeyboardAvoidingView` or a keyboard-aware scroll view. See [React Native keyboard handling](/blog/react-native-keyboard-handling).
- **Set `autoComplete` and `textContentType`** so password managers and autofill can help.

## Server-side errors and double submits

Client validation improves the experience, but it is not security. The server must validate again, because anyone can call your API directly.

- Return errors from the server in a predictable format, with a field name and message.
- Map them into the form with `setError('email', { message: '...' })`, so "this email is already registered" appears under the right field.
- Disable the submit button while a request runs, using `isSubmitting`, to prevent double submissions.
- Handle network failures with a retry message, and keep the user's input.

## Async and conditional rules

Some rules depend on the server, such as checking whether a username is free. Run these on blur or on submit, not on every keystroke, and debounce when you must check live. Keep the check separate from the schema if it hits the network, or use an async refinement and accept the cost.

For conditional fields, such as a company name only when "business account" is selected, you can build the schema with a discriminated union or conditional refinements. Unregister or ignore hidden fields so stale values do not block submission.

## Testing

Test the schema on its own, because it is plain code: valid values pass, each rule fails with the right message. Then test the form with a component testing library for React Native, entering text and checking messages. Finally, try it on a real device with the keyboard open, since layout bugs only appear there. Our [QA and testing service](/services/qa-testing) can help if you want that covered.

## Questions people ask

### What is the best form library for React Native?

React Hook Form is a common choice, because it works with controlled inputs through `Controller`, keeps re-renders low and supports schema validation. Formik works too, so choose based on what your team already knows.

### Can I use Zod with React Native?

Yes. Zod is plain TypeScript with no dependency on the browser, so it works in React Native. Pair it with React Hook Form through the Zod resolver.

### Where should I show validation errors?

Directly under the field, in text, once the user has left the field or tried to submit. Keep the message visible while the keyboard is open.

### Do I still need server validation?

Yes. Client checks help users, but the server must enforce every rule, since requests can come from anywhere. Show server errors on the matching field.

Hicaso builds forms like these as part of its [mobile app development service](/services/mobile-app-development), and you can read more on our [React Native page](/technologies/react-native).
