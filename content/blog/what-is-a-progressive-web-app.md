---
headline: What is a progressive web app? Service workers, install, offline and push explained
seoTitle: Progressive Web Apps Explained for Teams — Hicaso
description: Learn what a progressive web app is, how service workers, install and offline work, and where browser support still has gaps.
category: web
date: 2026-12-30
keyword: progressive web apps
---

A progressive web app, or PWA, is a website built with a few extra browser features so it can be installed on a phone or desktop, open in its own window, work with a poor connection and, in many browsers, send push notifications. It is still a web app: you ship it with HTML, CSS and JavaScript, and users reach it through a URL.

There is no special PWA file format and no store review required to publish one. A site becomes a PWA by adding a web app manifest, a service worker and HTTPS. What you get from that, and what you do not, depends on the browser and operating system your users are on.

## What makes a web app "progressive"

The word "progressive" means the app works for everyone and gets better where the browser supports more. A plain visitor in any browser sees a normal website. A visitor in a browser with service worker support gets caching and offline behavior. A visitor who installs it gets an icon and a standalone window.

In practice, a PWA has three parts:

1. **HTTPS.** Service workers only run on secure origins, with localhost allowed for development.
2. **A web app manifest.** A JSON file that tells the browser the app's name, icons, start URL, theme color and display mode.
3. **A service worker.** A JavaScript file that runs in the background, separate from the page, and can intercept network requests.

Everything else, such as responsive layout, fast loading and sensible error states, is ordinary good web development.

## The web app manifest

The manifest is a file linked from your HTML with a `<link rel="manifest">` tag. It describes how the app should look once installed. The fields you will use most are:

- `name` and `short_name`, shown under the icon and in the app switcher.
- `icons`, in several sizes, including a maskable icon so Android can crop it into different shapes.
- `start_url`, the page that opens when someone launches the installed app.
- `display`, usually `standalone`, which hides the browser address bar.
- `theme_color` and `background_color`, used for the title bar and splash screen.

Browsers use these fields to decide whether the site is installable and to draw the install prompt. The full list of members is documented on MDN and on web.dev.

## Service workers: the part that does the work

A service worker is a script the browser runs on its own thread. It has no access to the page's DOM, but it sits between your page and the network. Every request the page makes can pass through it, and it can answer from a cache, go to the network, or combine the two.

A service worker has a lifecycle you need to understand before you ship one:

1. **Register.** Your page calls `navigator.serviceWorker.register()` with the path to the script.
2. **Install.** The browser downloads the script and fires an `install` event. This is where you usually pre-cache files the app needs to start.
3. **Activate.** Once installed, the worker fires `activate`. This is the place to delete old caches.
4. **Fetch.** From then on, the worker receives a `fetch` event for each request from pages it controls.

A minimal fetch handler that tries the cache first looks like this:

```js
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
```

That is a teaching example, not something to ship. Real apps choose a caching strategy per kind of request.

### Common caching strategies

| Strategy | How it works | Good for |
|---|---|---|
| Cache first | Serve from cache, fall back to network | Fonts, images, versioned JS and CSS |
| Network first | Try the network, fall back to cache | Pages and API data where freshness matters |
| Stale while revalidate | Serve cache now, refresh it in the background | Content that can be a little old |
| Network only | Never cache | Payments, anything that must be live |

Most teams use a library such as Workbox rather than writing this by hand, because cache versioning and cleanup are easy to get wrong.

## Offline: what it can and cannot mean

"Works offline" is a vague promise. Decide which of these you actually need:

- **An offline page.** When the network fails, show a friendly screen instead of the browser's error. This is the cheapest option and often enough.
- **Offline reading.** The app shell and previously viewed data load from cache. Good for catalogs, documentation and dashboards that can show slightly old data.
- **Offline writing.** The user can create or edit data with no connection, and the app syncs later. This is real engineering: you need local storage such as IndexedDB, a queue of pending changes and rules for conflicts when two devices edit the same record.

Background Sync, which retries queued requests when the connection returns, is available in Chromium-based browsers but not everywhere. If your design depends on it, test the fallback of syncing when the app is next opened.

## Installing a PWA

Installation differs by platform.

- **Android and desktop Chrome and Edge.** The browser can show an install prompt when the site meets the manifest and service worker requirements. Your code can listen for the `beforeinstallprompt` event and show its own install button.
- **iOS and iPadOS.** Safari has no automatic install prompt. Users choose Share, then Add to Home Screen. You can show a short hint explaining that. Installed sites open in their own window.
- **Desktop Safari and Firefox.** Support for installing web apps varies by version and platform, so check current documentation instead of assuming.

Because the install experience is uneven, treat installation as an enhancement. The site should still be useful in a normal browser tab.

## Push notifications

PWAs can receive web push messages through the Push API and the Notifications API. Your server sends a message to a push service operated by the browser vendor, which delivers it to the service worker, which shows the notification.

Some points to plan for:

- The user must grant permission, and browsers penalize sites that ask on first visit. Ask after the user has seen the value, for example after they enable an alert.
- On iPhone and iPad, web push works for web apps that the user has added to the Home Screen, on iOS 16.4 and later. It does not work from an ordinary Safari tab.
- You need a server component that stores subscriptions and sends messages, using the Web Push protocol with VAPID keys.

Compare that with native apps, where push goes through APNs on iOS and Firebase Cloud Messaging on Android and is more predictable.

## What a PWA cannot do as well as a native app

PWAs have narrowed the gap, but some limits are worth knowing before you choose one:

- Access to some hardware and operating system features is limited or missing, especially on iOS. Check each API you need, such as Bluetooth, NFC and background location, against current browser support.
- There is no store listing by default, so users find you through search or links, not an app store search.
- Background work is more limited than in native apps.
- Installed web apps on iOS have historically had more restrictions than on Android, so test on real devices.

If your product depends on deep device features or store distribution, read our comparison of [PWAs and native apps](/blog/pwa-vs-native-app) before deciding. A [mobile app development](/services/mobile-app-development) project may be the better fit.

## When a PWA is a good choice

A PWA tends to suit you when:

- Your users already visit your site and you want a lighter way to return, such as a home screen icon.
- The product is content, forms, dashboards or internal tools rather than hardware-heavy features.
- You want one codebase and instant updates with no store review.
- You are building a [web application](/services/web-development) anyway and want install and offline as extras.

It tends to suit you less when you need store discoverability, heavy graphics, or background tasks that must run reliably.

## Questions people ask

### Is a PWA the same as a mobile app?

No. A PWA is a web app that can be installed, but it is built with web technology and runs in the browser engine. A native app is built for iOS or Android and distributed through the stores. A PWA can feel similar for simple products, but it has different capabilities and limits.

### Do PWAs work on iPhone?

Yes, with limits. Safari supports service workers and lets users add a site to the Home Screen, and web push works for installed web apps on iOS 16.4 and later. Some features available on Android are missing or behave differently, so test on actual iPhones.

### Do I need to publish a PWA in an app store?

No. You publish it like any website. Some teams do wrap a PWA for the Google Play Store using a Trusted Web Activity, but that is optional and has its own requirements.

### Does a PWA help SEO?

A PWA does not rank higher because it is a PWA. Search engines index the pages like any site. The speed and reliability work that goes into a good PWA can help users, which supports the same goals as SEO.

If you want a team to build a PWA or add install and offline support to an existing site, see our [web development service](/services/web-development) and tell Hicaso what your users need.
