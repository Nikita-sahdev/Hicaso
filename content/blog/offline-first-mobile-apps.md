---
headline: Offline-first mobile apps: local storage, sync and conflict handling
seoTitle: Offline-First App Design: Storage and Sync — Hicaso
description: How to design a mobile app that works without a connection: what to store locally, how to queue and sync changes, and how to resolve conflicts.
category: mobile
date: 2027-08-23
keyword: offline first app
---

An offline-first app treats the local database on the phone as the main source of truth for the screen, and syncs with the server in the background when a connection is available. People can read and change data with no signal, and their changes are sent later. It takes more design work than an app that just calls an API, so it pays off when your users really do lose connectivity.

This guide covers when to build offline-first, how to store data, how to sync, and how to handle the conflicts that sync creates.

## Decide how offline your app needs to be

"Works offline" can mean very different things, and each level costs more than the last.

1. **Graceful failure.** The app shows a clear message and does not crash when the network drops. Every app needs this.
2. **Read-only cache.** Recently viewed content stays available offline. This suits news, catalogs, menus and reference material.
3. **Queued writes.** The user can create or edit things offline, and the app sends them when it reconnects. This suits field service, surveys, notes and checklists.
4. **Full offline-first.** The local database is the main source of truth. Every screen reads from it, and sync runs continuously. This suits tools used in basements, aircraft, warehouses, rural areas or hospitals with poor signal.

Pick the lowest level that matches how your users work. Ask where and when they use the app, and what they must be able to do when the connection is gone. A banking app may deliberately block money movement offline, while an inspection app must let a worker finish a form in a tunnel.

## Choose local storage

Your choice depends on the shape of your data and your framework.

| Need | Common options |
|---|---|
| Small settings and flags | `UserDefaults` on iOS, `SharedPreferences` or DataStore on Android, `shared_preferences` in Flutter, AsyncStorage in React Native |
| Structured data with queries | SQLite, usually through a library: Room on Android, Core Data or SwiftData on iOS, Drift or sqflite in Flutter, WatermelonDB or expo-sqlite in React Native |
| Object-style data | Realm-style databases and Isar, where the project is still maintained |
| Secrets such as tokens | Keychain on iOS, Android Keystore, or a secure storage plugin |
| Large files | The app's file storage directory, with paths stored in the database |

SQLite is a safe default for anything non-trivial. It is mature, runs on both platforms and supports transactions. Before adopting any library, check that it is actively maintained and supports the current version of your framework, since some local database packages have been abandoned over the years.

Keep tokens and other secrets out of plain storage, as covered in our [mobile app security checklist](/blog/mobile-app-security-checklist).

## Make the local database the source of truth for the UI

The key architectural shift is this: screens read from the local database, never directly from the network.

The flow looks like this:

1. The UI observes the local database and renders what is there.
2. A sync layer fetches fresh data from the server and writes it into the local database.
3. The UI updates automatically because the data changed.
4. When the user makes a change, the app writes it to the local database first, then queues it for the server.

This is often called the repository pattern. It removes loading spinners for data you already have, makes offline behavior the same as online behavior, and gives you one place to handle sync rules.

## Design the sync

Sync has two directions, and both need rules.

### Pulling changes from the server

You can refetch everything, but that wastes data and battery. Better options:

- **Timestamps or version numbers.** Each record has an `updated_at` or a revision. The app asks for everything changed since its last sync.
- **Change tokens or cursors.** The server returns a cursor with each response, and the app sends it back next time to get only newer changes.
- **Soft deletes.** When a record is deleted on the server, mark it deleted instead of removing it, so offline devices can learn about the deletion.

Use pagination for large sets, and make each sync step safe to repeat.

### Pushing changes to the server

Store each user action as a row in an **outbox** table: what changed, when, and its status. A background process sends outbox items in order and removes them once the server confirms.

Rules for a reliable outbox:

- **Idempotent requests.** Give each action a unique ID generated on the device, and have the server ignore duplicates. Retries after a lost response then do no harm.
- **Retry with backoff.** Wait longer between each failed attempt, and stop at a reasonable limit with a visible error.
- **Preserve order** where order matters, such as "create order" before "add item to order".
- **Show status.** A small "waiting to sync" marker tells people that their work is safe and not lost.

For background sync, use the platform tools rather than a plain timer. That means WorkManager on Android and background tasks on iOS, which the system schedules according to battery and network rules. Neither platform promises an exact time, so also sync when the app opens and when connectivity returns.

## Handle conflicts

A conflict happens when two devices, or a device and the server, change the same record while apart. You must decide in advance what happens.

Common strategies:

- **Last write wins.** The most recent change replaces the older one. It is simple and fine for low-stakes data, but it silently discards work. Use server time or a version check, not device clocks, because phone clocks are often wrong.
- **Field-level merge.** If one person edited the phone number and another edited the address, keep both. This works well for records with many independent fields.
- **Server wins.** The server's version is authoritative, and the app shows the user what changed. This suits records with business rules, such as inventory or prices.
- **Ask the user.** For high-stakes edits, show both versions and let the person choose.
- **Special data types.** Collaborative text editing uses techniques such as CRDTs or operational transforms. These are large topics, and an existing library is usually a better choice than writing your own.

Avoid conflicts where you can. Making records append-only, such as adding a note instead of editing a shared note, removes many cases. Splitting data so that each user owns their own records removes more.

## Offline-friendly UI

Good behavior depends on the interface as much as the data layer.

- Show whether the app is online, and which items have not synced.
- Disable actions that truly need a connection, with a message that explains why, instead of letting them fail after a spinner.
- Keep text inputs and forms usable offline, and save drafts as the user types.
- Use optimistic updates: show the result of an action immediately, and roll it back with a clear message if the server later rejects it.
- Do not rely on the device's "connected" flag alone. A phone can show a network and still have no real internet access, so treat failed requests as the real signal.

Skeleton screens, covered for React Native in [skeleton loading in React Native](/blog/skeleton-loading-in-react-native), fill the gap while first-time data loads.

## Testing offline behavior

Offline code has many states, so test them on purpose.

- Switch airplane mode on and off during actions, mid-upload and mid-sync.
- Use network link conditioners or throttling to simulate slow and unstable connections.
- Test long offline periods, then reconnect with many queued changes.
- Test two devices editing the same record.
- Test app updates that change the local database structure. Write migrations for the local schema and test upgrades from older versions.
- Test low storage and a force-quit during sync, to confirm nothing is half-written.

Our [mobile app testing strategy](/blog/mobile-app-testing-strategy) shows where these checks fit alongside unit and end-to-end tests.

## Questions people ask

### What does offline-first mean?

It means the app is designed to work without a connection as the normal case, with the local database powering the screens, and the network used to sync when available. The opposite is online-first, where the app depends on the server for each screen.

### Is offline-first harder than a normal app?

Yes. You add a local database, a sync layer, conflict rules and extra testing. The effort grows with how much users can change offline, so a read-only cache costs far less than full two-way sync.

### Which database should I use for offline sync?

SQLite-based storage is a dependable choice on both platforms. Some backend platforms ship their own sync features, so compare them with building your own, checking cost, lock-in and how they handle conflicts.

### How do I keep offline data secure?

Encrypt sensitive data at rest where your risk requires it, store keys and tokens in the Keychain or Keystore, and wipe local data on logout. Consider what happens if a phone is lost, and decide how long data may stay on a device.

If your app has to work in the field, see [our mobile app development service](/services/mobile-app-development) for how Hicaso can help you design and build it.
