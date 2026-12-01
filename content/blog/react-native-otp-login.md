---
headline: OTP login in React Native: input UI, SMS autofill, backend checks and rate limits
seoTitle: OTP Login in React Native: Full Build Guide — Hicaso
description: Build phone OTP login in React Native: the code input, SMS autofill on iOS and Android, server-side verification and rate limiting.
category: mobile
date: 2027-02-26
keyword: otp react native
---

Phone OTP login in React Native has four parts: a screen that collects the phone number, a code input that supports autofill, a backend that sends and verifies one-time codes, and limits that stop abuse. The app is the easy half. The security of the flow lives on the server, so a good OTP login is mostly decisions about how codes are generated, stored, expired and rate limited.

This guide covers the flow end to end and shows where teams usually go wrong.

## The flow in six steps

1. The user enters a phone number in international format.
2. The app calls your backend, which generates a code and sends it by SMS through a provider.
3. The app shows a code screen with a resend timer.
4. The device reads the SMS and offers to fill the code, or the user types it.
5. The app sends the phone number and code to the backend.
6. The backend checks the code, and if it is valid and unexpired, returns a session: an access token and a refresh token.

Nothing about the code check happens in the app. The app is a thin client that collects two values and displays the result.

## Step 1: the phone number screen

Use `keyboardType="phone-pad"` and `autoComplete="tel"` on the `TextInput`. Do not make users type their country code by hand. Offer a country selector with a default based on the device locale, and normalize the number to E.164 format, such as a plus sign, country code and number, before sending it. Your SMS provider and your database should both see that one format.

Validate on the client for convenience only, for example to catch obvious typos. A library such as `libphonenumber-js` can parse and check numbers. Validate again on the server, because the client can be bypassed.

Tell the user what will happen: "We will text you a code." Standard SMS rates may apply, and the user should not be surprised.

## Step 2: the OTP input

You have two approaches for the code entry screen.

**One hidden input and several boxes.** A single `TextInput` holds the real value and is invisible or sits behind the boxes. You render four to six display boxes from the string. This is the most reliable way to get autofill, paste and the delete key to behave correctly, because the system sees one ordinary text field.

**One input per digit.** Each box is its own `TextInput`, and you move focus as the user types. It looks right but is fragile. Backspace across boxes, paste of the whole code and autofill all need extra handling.

Prefer the first approach, or a maintained library that implements it. Whichever you choose, set these props on the real input:

```tsx
<TextInput
  value={code}
  onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
  keyboardType="number-pad"
  textContentType="oneTimeCode"
  autoComplete="sms-otp"
  maxLength={6}
/>
```

The `textContentType="oneTimeCode"` prop tells iOS to offer the code from an incoming message above the keyboard. The `autoComplete="sms-otp"` prop is the Android equivalent in React Native's `TextInput`. Check the current `TextInput` documentation to confirm both for your React Native version.

Submit automatically when the last digit arrives, but also keep a visible button for users who prefer to tap, and disable it while a request is in flight so a double tap does not send two verifications.

## SMS autofill on iOS

On iOS, autofill works through the keyboard's QuickType bar. When a text message containing a code arrives, and the focused field is marked as a one-time code field, iOS shows the code as a suggestion. The user taps it and the field fills.

What you control is the field setup above and the message format. Apple documents a domain-bound format for messages: a line at the end of the SMS that names your domain, which lets the system associate the code with your site or app. If you control the SMS template, read Apple's documentation on this at developer.apple.com and test it with your provider.

You cannot read SMS messages directly on iOS from your own app, and you should not try to work around that.

## SMS autofill on Android

Android offers two official routes, and both avoid asking for broad SMS permissions.

- **SMS Retriever API.** Your app starts a listener, and the system hands the app a message that contains an 11-character app hash that your server includes in the SMS. The app does not need the read SMS permission. Your server must add the hash to the text it sends.
- **SMS User Consent API.** The system asks the user for permission to share one incoming message with your app. You do not need a hash, but the user sees a prompt.

Both are part of Google Play services. Google's documentation on developer.android.com describes the message format and the code. In React Native you reach them through a community package or a small native module, and this is the area where package maintenance matters most. Check that the package you pick supports your React Native version.

Do not request the broad `READ_SMS` or `RECEIVE_SMS` permissions for OTP. Google Play restricts those permissions to a short list of use cases, and an OTP screen is not one of them, since better APIs exist.

## Step 3: the backend

The server holds all the security. Here is the design.

### Generating and storing codes

- Generate the code with a cryptographically secure random source, not `Math.random`. In Node.js, the `crypto` module provides this.
- Use six digits for most apps. Four digits have far fewer combinations, which makes guessing easier.
- **Store a hash of the code, not the code itself,** along with the phone number, an expiry time, an attempt counter and a used flag.
- Expire codes quickly. A few minutes is typical. Say the exact value in your own policy and test it against delivery delays on your SMS provider.

### Verifying

On a verify request, the server should:

1. Find the latest unused code for that phone number.
2. Reject if it is expired or used.
3. Increase the attempt counter first, then compare the hash using a constant-time comparison.
4. Mark the code as used on success, so it cannot be replayed.
5. Create or fetch the user, then return a session.

Return the same generic error for a wrong code, an expired code and an unknown number where you can. Detailed errors help attackers learn which numbers have accounts.

### Using a verification service

Instead of storing and checking codes yourself, you can use a managed verification service from an SMS provider or a hosted authentication provider such as Firebase Authentication's phone sign-in. These handle generation, delivery, expiry and some abuse checks. The trade-off is that you depend on the provider's pricing, supported countries and sender rules. Check the provider's current pricing page rather than relying on figures from articles.

## Step 4: rate limits and abuse protection

SMS costs money each time you send one, which makes the send endpoint a target. Attackers can trigger floods of messages to numbers they do not own, a pattern called SMS pumping or toll fraud.

Put limits at several layers:

- **Per phone number.** Limit sends in a window, and enforce a minimum wait between resends.
- **Per IP address and per device.** Limit send requests from one source. Do not rely on IP alone, since mobile networks share addresses.
- **Per verification attempt.** Allow only a few wrong guesses for each code, then invalidate it and require a new one.
- **Global.** Set alerts on total sends per hour, and a hard cap so a bug or attack cannot run up a large bill overnight.
- **Country allow list.** If you only serve certain regions, restrict the countries you send to.
- **App attestation.** Checks such as Play Integrity on Android and App Attest on iOS help show that requests come from your genuine app. See each platform's documentation for details.

Show a resend countdown in the app, but never trust it. The real timer lives on the server.

## Step 5: sessions after verification

After a successful check, return a short-lived access token and a longer-lived refresh token. Store them in the platform's secure storage, using `react-native-keychain` or the secure storage that Expo provides, not in `AsyncStorage`, which is not encrypted. For a broader view of this choice, see our guide to [mobile app authentication options](/blog/mobile-app-authentication-options).

Plan for the users who cannot receive SMS: travelers abroad, people who changed numbers, and poor coverage. Offer a fallback such as email sign-in, or a voice call code, and a way to recover an account.

## Testing the flow

- Use test numbers and fixed codes from your provider in development, and make sure that path is disabled in production builds.
- Test code expiry, wrong codes, repeated resends, and a locked-out number.
- Test autofill on a real iPhone and a real Android device. Simulators do not receive real SMS.
- Test paste, backspace and rotating the screen on the code input.

## Questions people ask

### Is SMS OTP secure enough for login?

It is convenient and widely understood, but SMS can be intercepted or redirected through SIM swapping. For low-risk apps it is a reasonable first factor. For banking or other sensitive data, add a stronger second factor such as an authenticator app or passkeys.

### How do I read an OTP automatically in React Native?

On iOS, set `textContentType="oneTimeCode"` on the input and the keyboard will suggest the code. On Android, use the SMS Retriever or SMS User Consent API through a native module or maintained package, and set `autoComplete="sms-otp"` on the input.

### How long should an OTP be valid?

Keep it short, usually a few minutes, and make it single use. Pick a value based on how fast your SMS provider delivers messages in the countries you serve.

### Should I build OTP login myself or use Firebase?

A managed provider is faster to launch and handles delivery details. Building it yourself gives you control over cost, data and providers. Start with a managed option if speed matters, and keep your own user table so you can switch later.

If you want a team to build secure sign-in for your app, see [our mobile app development service](/services/mobile-app-development) and talk to Hicaso about your requirements.
