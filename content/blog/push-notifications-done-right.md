---
headline: Push notifications done right: timing, relevance and how FCM and APNs work
seoTitle: Push Notifications Done Right for Apps — Hicaso
description: How to design push notifications people keep on: when to ask permission, what to send, how often, and how FCM and APNs deliver them.
category: mobile
date: 2027-08-13
keyword: push notifications
---

Push notifications stay welcome when they are useful, timely and sent with the user's permission at the right moment. Ask for permission after the person has seen the value of the app, send only messages tied to something they care about, and give them control over what they receive. Under the surface, your server sends a message to Apple Push Notification service (APNs) or Firebase Cloud Messaging (FCM), which delivers it to the device.

This guide covers the design decisions first, then the technical flow, then the mistakes that make people turn notifications off.

## How push notifications reach a phone

A push notification travels through a platform service, not directly from your server to the phone.

1. The app asks the operating system for permission to show notifications.
2. If the user agrees, the app registers with the platform and receives a **device token**: APNs issues one on iOS, and FCM issues a registration token on Android.
3. The app sends that token to your backend, which stores it against the user.
4. When something happens, your backend sends a request to APNs or FCM with the token and the message.
5. The platform service delivers it to the device, even if the app is closed.

Firebase Cloud Messaging can also deliver to iOS by passing messages through APNs, so many teams use FCM as a single sending API for both platforms. You then upload your APNs authentication key to your Firebase project. Details for current setup are in the Firebase documentation and Apple's developer documentation.

Tokens change. They can be refreshed by the platform, become invalid when the app is uninstalled, and differ per device. Your backend should update tokens when the app reports a new one, and remove tokens that the platform reports as invalid.

## Notification types you will use

Understanding the types helps you pick the right one for each job.

- **Notification messages** are displayed by the system. They are simple and reliable for alerts.
- **Data messages** carry a payload your app handles itself. They are useful for syncing content, but on both platforms the operating system limits what a background app may do with them.
- **Local notifications** are scheduled by the app on the device with no server involved, such as a reminder at a time the user chose.
- **Silent or background pushes** wake the app to refresh content. iOS may delay or drop them to protect battery life, so never rely on them for anything time-critical.

## When to ask for permission

Permission is the highest-leverage decision you make about notifications.

On iOS, the system permission prompt can be shown once. If the user declines, the app cannot show it again, and the person has to change the setting in the iPhone's Settings app. On Android 13 and later, apps must ask for the runtime notification permission, and the user can decline there too. Older Android versions enable notifications by default.

Because a decline is hard to undo, do not trigger the system prompt on the first launch before the person knows what your app does. Instead:

1. **Wait for a moment of value.** Ask after the user has placed an order, followed a topic, booked an appointment or finished a first task.
2. **Show your own explanation first.** A short screen or dialog that says what notifications they will receive and why, with a clear button to continue and a way to skip.
3. **Trigger the system prompt only on a yes.** If they skip your screen, you have not used up the one system prompt.
4. **Plan a way back.** If notifications are off, show a gentle note in settings with a button that opens the system settings page for your app.

Apple's Human Interface Guidelines and the Android developer documentation on notification permission describe the current rules and wording.

## What to send: relevance first

A useful notification passes three tests: it is about something the user chose, it is timely, and it tells them something they can act on.

Strong categories include:

- **Transactional.** Order confirmed, driver arriving, payment received, password reset code.
- **Time-based and personal.** An appointment tomorrow at 10:00, a bill due, a flight gate change.
- **Social and direct.** A message from another person, a reply to the user's comment.
- **User-requested alerts.** A price drop on an item they watch, a new episode of a show they follow.

Weak categories include generic announcements, "we miss you" messages sent to everyone, and promotions with no link to anything the person did.

Write like a person. A good notification has a short title, one clear line of detail and opens straight to the relevant screen. "Your order is out for delivery" that opens the tracking page beats "Check out our app!" that opens the home screen.

## How often is too often

There is no single right number, because it depends on the product. A messaging app sends many; a budgeting app might send a few a week. These rules hold across products:

- **Match frequency to the user's expectation.** Someone tracking a delivery expects several updates. Someone browsing a store does not.
- **Batch and summarize.** If ten things happen in an hour, send one summary, not ten alerts.
- **Respect quiet hours.** Use the user's time zone and avoid night-time sends unless the alert is truly urgent.
- **Cap marketing messages.** Set a limit per user per week in your sending logic, so campaign tools cannot stack up messages.
- **Stop when the goal is met.** If someone has already completed the action you are nudging, cancel the reminder.

Watch the signals that show you have crossed a line: the share of users who disable notifications, uninstall rates after a send, and opt-out requests in your support inbox.

## Give people control

Put notification settings inside your app, with choices by topic. A person who can turn off promotions but keep order updates will usually keep the important ones on. On Android, **notification channels** let users control categories at the system level, and Android 8 and later requires you to assign each notification to a channel. On iOS, notification categories and time-sensitive or summary options give similar control, and users can manage them from system settings.

Also provide a clear way to unsubscribe from marketing, and follow local rules for consent. Requirements differ by region, such as GDPR in Europe and the UK, so confirm what applies to your audience with legal advice.

## Technical details that cause problems

These are the issues teams run into after launch.

- **Android 13 permission.** Forgetting to request the notification permission means nothing shows on newer devices.
- **Notification channels.** Missing channels cause notifications to be dropped on Android 8 and later.
- **Wrong APNs environment.** Development and production use different APNs environments, and a token from one will not work with the other. Check your build and your sending configuration match.
- **Expired or invalid tokens.** Remove tokens when APNs or FCM reports they are no longer valid, so you do not keep sending to dead addresses.
- **Deep links.** Test that tapping a notification opens the right screen from three states: app in the foreground, in the background and fully closed.
- **Delivery is best effort.** Neither service promises delivery or exact timing, so do not use push as the only way to deliver something critical. Provide the same information inside the app, and by email or SMS where it matters.
- **Testing.** Use test devices on both platforms, on cellular and Wi-Fi, with battery saver modes on and off.

If you use React Native, our notes on [Expo and bare workflows](/blog/expo-vs-bare-react-native) explain how setup differs. Teams building on Flutter can read about the [Flutter](/technologies/flutter) approach and its plugins in the official Firebase documentation.

## Measure what matters

Track these for each notification type:

- **Sent and delivered**, as reported by FCM and your analytics.
- **Opened**, meaning the user tapped it.
- **Action completed**, meaning they did the thing you wanted, such as finishing a purchase.
- **Opt-out rate**, meaning how many users turn notifications off after receiving it.

Send tests to small groups first and compare. Opens matter less than completed actions and opt-outs, because an alert that gets taps but drives people to disable notifications costs you the channel.

See [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics) for setting up the events behind these numbers.

## Questions people ask

### Do I need a server to send push notifications?

You need something that holds device tokens and sends requests to FCM or APNs. That can be your own backend, a cloud function, or a messaging service. Local notifications do not need a server.

### Why is my iOS push notification not arriving?

Common causes are a missing or wrong APNs key or certificate, a token from the wrong environment, notifications disabled in the phone's settings, and testing on a simulator that does not support remote push in the same way. Check the delivery logs in Firebase or your sending service first.

### Can I send push notifications from a web app?

Yes, using the Web Push standard and a service worker. On iPhone it works for web apps added to the home screen on iOS 16.4 and later. Our [PWA vs native app](/blog/pwa-vs-native-app) guide covers the trade-offs.

### How do I get people to turn notifications on?

Show the value first, ask after a meaningful action, and explain what you will send. Pushing people to accept on first launch usually lowers acceptance.

If you want a team to build and tune notifications as part of an app, see [our mobile app development service](/services/mobile-app-development).
