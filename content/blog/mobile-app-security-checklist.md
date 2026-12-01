---
headline: A mobile app security checklist for product and engineering teams
seoTitle: Mobile App Security Checklist for Teams — Hicaso
description: A practical mobile app security checklist covering data storage, network, authentication, secrets, dependencies and testing, with steps to follow.
category: mobile
date: 2027-09-15
keyword: mobile app security
---

Mobile app security comes down to six areas: how you store data on the device, how the app talks to the network, how users log in, where your secrets live, which dependencies you ship, and how you test all of it. This checklist walks through each one so a team can review an app before release and again after major changes.

Assume the phone is not a safe place. Users root and jailbreak devices, lose them and install malware. Anything stored in the app, including keys, can be inspected by someone determined. Your server is the place that enforces the rules.

## Use a standard to organize the review

You do not need to invent a checklist structure. The OWASP Mobile Application Security project publishes two references used across the industry:

- **OWASP MASVS** (Mobile Application Security Verification Standard) lists what a secure app should do, grouped by topic such as storage, cryptography, authentication, network and platform interaction.
- **OWASP MASTG** (Mobile Application Security Testing Guide) explains how to test each requirement on Android and iOS.

The OWASP Mobile Top 10 is a shorter risk list for awareness. Use the MASVS as your reference and this article as a working summary. Check the OWASP site for the current versions.

## 1. Data storage on the device

Ask for every piece of data: do we need to store it at all?

- **Store less.** Do not keep full card numbers, passwords or personal data on the phone if the server can hold them.
- **Use the platform's secure storage for secrets.** Keychain on iOS, and Android Keystore with encrypted storage on Android. Do not put tokens in `SharedPreferences`, `UserDefaults`, AsyncStorage or plain files.
- **Encrypt local databases that hold sensitive data**, and keep the key in the Keystore or Keychain, not in the code.
- **Keep sensitive data out of logs.** Debug logging that prints tokens, personal data or request bodies often ships by accident.
- **Check backups.** On Android, decide whether sensitive files should be excluded from automatic backups. On iOS, mark files that should not be included in backups.
- **Clean up on logout.** Delete tokens, caches and local records, so the next person using the phone sees nothing.
- **Watch the clipboard, screenshots and the app switcher.** For sensitive screens, blank the preview in the task switcher, and consider blocking screenshots where the content demands it.

## 2. Network communication

- **HTTPS everywhere.** Use TLS for all traffic, and do not turn off certificate checks to make a development server work. Review the platform settings that allow plain HTTP, which are App Transport Security on iOS and the cleartext traffic setting on Android.
- **Validate on the server.** Never trust anything sent by the app, including prices, user IDs and permission flags.
- **Consider certificate pinning for high-risk apps.** Pinning ties the app to specific certificates or public keys, which makes interception harder. It adds maintenance, because expired or rotated certificates can lock users out, so plan rotation and a safe update path. For many apps, standard TLS validation is enough.
- **Do not put secrets in URLs.** URLs end up in logs and proxies. Send tokens in headers.
- **Handle errors without leaking.** API error messages should not expose stack traces, SQL or internal paths.

## 3. Authentication and sessions

Most real incidents come from weak server-side checks, so spend time here.

- Check **authorization** on the server for every request, including each object ID. A user changing an ID in a request must not be able to read another user's data. This class of flaw is called broken object-level authorization, and it tops many API security lists.
- Use short-lived access tokens and rotate refresh tokens, and let the server revoke them.
- Limit login attempts, and protect password reset and OTP endpoints from abuse.
- Offer multi-factor authentication for accounts that hold money or sensitive data.
- Use biometrics to unlock a stored credential, and tie it to a Keystore or Keychain key.

See [mobile app authentication options](/blog/mobile-app-authentication-options) for the trade-offs between methods.

## 4. Secrets and keys in the app

An app package can be unpacked and read. Treat everything inside it as public.

- **Never embed private API keys, database credentials or signing keys in the app.** Move calls that need them to your backend.
- **Know which keys are meant to be public.** Some client keys, such as a maps key or a Firebase configuration, are designed to be in the app. Restrict them to your app identifier and to the specific APIs they need, using the restrictions in the provider's console.
- **Keep keystores and signing certificates safe.** Store them in your CI provider's secret store, back them up, and limit who can access them. For Android, use Play App Signing so Google holds the app signing key.
- **Rotate a secret if it leaks.** Scan the repository, including its history, for committed credentials, and use a secret scanner in CI.
- **Use remote configuration carefully.** It is useful for flags, but it must not carry secrets.

## 5. Code protection

Code protection raises the cost for an attacker. It does not stop a determined one.

- **Turn on release hardening.** On Android, enable code shrinking and obfuscation with R8 in release builds. On iOS, release builds strip debug symbols, and you keep the dSYM files for crash reports.
- **Detect tampering where the risk justifies it.** Root, jailbreak and debugger detection, and app integrity checks such as Play Integrity API on Android and App Attest on iOS, help you spot modified apps. Treat these as signals your server can use, not as a wall.
- **Keep sensitive logic on the server.** Anything the app decides on its own can be changed by an attacker.
- **Cross-platform apps.** React Native and Flutter bundles can be inspected too. For React Native, consider compiling JavaScript to Hermes bytecode, and for Flutter, build releases with the obfuscation flag, remembering both only raise the effort.

## 6. Platform features and permissions

- **Request the minimum permissions**, and ask at the moment of use, with a plain explanation.
- **Handle deep links and intents safely.** Validate everything that arrives through a URL scheme, universal link, app link or exported Android component, because other apps can send input to them.
- **Check WebViews.** Disable JavaScript where it is not needed, avoid loading untrusted content, and be careful with any bridge that exposes native functions to web pages.
- **Handle copy and paste, and keyboard caching,** for password and card fields.
- **Review push notification content.** Notifications can show on a locked screen, so avoid putting sensitive details in them.

## 7. Dependencies and supply chain

Most of your app is other people's code.

- **Keep a list of dependencies** and their versions, and update on a schedule.
- **Use automated vulnerability alerts**, such as the ones built into your code host, and `npm audit`, Gradle dependency checks or similar tools.
- **Pin versions** with lockfiles so builds are repeatable.
- **Review new packages** before adding them: who maintains it, when it was last updated, and what permissions or native code it brings.
- **Audit SDKs.** Analytics, ads and other SDKs run with your app's permissions and can collect data. Know what each collects, and declare it truthfully in the App Store privacy details and Google Play Data safety form.

## 8. Testing

Security testing belongs in the normal release process.

1. **Static analysis in CI** for code issues and leaked secrets.
2. **Dependency scanning** on every build.
3. **Dynamic testing of a release build** on real devices, including intercepting traffic with a proxy to see what the app really sends.
4. **API security testing**, with a focus on authorization between accounts.
5. **Penetration testing** by a qualified third party before a major launch, and after significant changes, for apps that handle payments or sensitive data.
6. **Retest fixes.** Confirm each finding is resolved in a new build.

A tool such as [Appkavo](/products/appkavo), built for mobile app security testing, can support the automated side of this. Our [QA and testing service](/services/qa-testing) covers the functional and security checks together. Cost depends on app size and depth, and we cover this in [app security testing cost](/blog/app-security-testing-cost).

## 9. Before and after release

- Remove test accounts, debug menus and staging endpoints from release builds.
- Turn off debuggable flags.
- Set up crash and error reporting, and review it for unusual patterns. See [crash reporting and app analytics](/blog/crash-reporting-and-app-analytics).
- Have a response plan: who decides, how you revoke keys, how you force an update, and how you tell users. Our [force update](/blog/force-update-mobile-app) post covers the last part.
- Keep patching. New OS versions and library issues appear after launch, which is what [maintenance and support](/services/maintenance-support) work is for.

## Questions people ask

### What are the most common mobile app security mistakes?

Storing tokens in plain storage, embedding secrets in the app, skipping server-side authorization checks, logging sensitive data and using outdated libraries. All of them are avoidable with a short review.

### Is certificate pinning required?

No. Standard TLS validation is enough for many apps. Pinning is worth considering for banking, health and other high-risk apps, as long as you have a safe process for certificate changes.

### How often should I test my app's security?

Run automated checks on every build, and arrange a deeper review before major releases and after large changes to login, payments or data handling.

### Does using Flutter or React Native change the checklist?

The items stay the same, since the same risks apply. You add checks for the framework's own packages and bundles, and for any native modules the plugins bring in.

If you want a second pair of eyes on your app or help building security in from the start, see [our QA and testing service](/services/qa-testing) and talk to Hicaso.
