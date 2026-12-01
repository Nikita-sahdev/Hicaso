---
headline: How to publish an app on Google Play: Play Console, signing and rollout
seoTitle: How to Publish an App on Google Play — Hicaso
description: A step-by-step guide to releasing an Android app: Play Console, app signing, testing tracks, store listing, Data safety and staged rollout.
category: mobile
date: 2027-06-14
keyword: how to publish an app on google play
---

To publish an app on Google Play you create a Play Console developer account, create the app, build a signed Android App Bundle, test it on the internal and closed testing tracks, complete the store listing and policy forms, and then roll it out to production, ideally in stages. Google reviews the release before it goes live.

The steps below follow that order and point out the parts that cause delays: account verification, signing keys, testing requirements for new accounts and the policy declarations.

## Step 1: Create a Play Console account

Go to Google Play Console and sign up with a Google account. You pay a registration fee once, shown on Google's page for your country, and you choose between:

- **Personal account.** For individuals.
- **Organization account.** For companies, with verification of the business, often including a D-U-N-S number.

Google verifies identity and contact details, and may ask for documents. Do this early, since it can take days. Use a shared company Google account, not one developer's personal login, and add other people through Users and permissions with the minimum roles they need.

Newer personal accounts have to meet extra testing requirements before applying for production access. Check the current rules in Play Console Help, and read our notes in [Google Play app rejection](/blog/google-play-app-rejection).

## Step 2: Create the app

In Play Console choose Create app, then set:

- App name, default language, and whether it is an app or a game.
- Free or paid. This cannot be changed from free to paid later, although you can add in-app purchases to a free app.
- Declarations about policies and export laws.

The package name, also called the application ID, is set in your project, such as in the Gradle configuration for a native app. It becomes permanent once you upload your first build, so choose a reverse-domain form that you own, like your company domain followed by the app name.

## Step 3: Build a signed Android App Bundle

New apps are published as an Android App Bundle, which is an `.aab` file. Google Play uses it to generate optimized installs for each device, so users download less.

- In a native project, you build a release bundle with Android Studio's Generate Signed Bundle option, or with the Gradle bundle task.
- In [Flutter](/technologies/flutter) the build command targets the app bundle. In [React Native](/technologies/react-native) you build the release bundle through the Android project's Gradle setup.
- Set the version code, which must increase with every upload, and the version name, which is the label users see.

Always test the release build, not only the debug build. Release builds shrink and obfuscate code, which can break features that use reflection or certain libraries unless the right rules are configured.

## Step 4: Understand app signing

Android needs every app signed with a key. Google offers Play App Signing, which most developers should use.

- You sign your uploads with an **upload key**.
- Google holds the **app signing key** and uses it to sign the apps delivered to users.

This protects you: if you lose the upload key, you can ask Google to reset it. If you were signing with a single key yourself and lost it, you could not update your app. Keep the upload keystore and its passwords in a secure shared place such as your team's secrets manager, never only on one laptop and never in the code repository.

## Step 5: Use testing tracks

Play Console gives you several release tracks. Use them in order.

1. **Internal testing.** For a small group, up to the limit Google sets. Builds are available quickly, which makes it good for daily checks.
2. **Closed testing.** For a chosen list of testers or groups. Used for wider beta checks, and required for some new developer accounts before production.
3. **Open testing.** Anyone can join from the store listing. Optional.
4. **Production.** The public release.

Testers join through an email list or Google group and install through a link. For a first release, run internal testing right away to catch signing and installation problems, then a closed test with real users on varied devices. Use the pre-launch report in Play Console, which runs your app on a range of devices and flags crashes, and check Android vitals after release.

## Step 6: Complete the store listing

Under the main store listing, provide:

- **Short and full descriptions.** Lead with what the app does. See [app store optimization basics](/blog/app-store-optimization-basics).
- **App icon, feature graphic and screenshots** in the required sizes.
- **Category and contact details**, including an email address and optional website.
- **Translations** if you target several languages.

Use real screenshots. Misleading images and claims are a common cause of enforcement.

## Step 7: Policy forms

Several declarations must be complete before you can publish.

- **App content.** Includes the privacy policy link, ads declaration, target audience and content rating questionnaire.
- **Data safety.** What user data the app and its SDKs collect or share, and how it is handled. It must match real behavior.
- **App access.** If the app needs a login, provide demo credentials for reviewers.
- **Permissions declarations.** For sensitive permissions, such as background location or reading SMS, Google may require a declaration and a justification.
- **Account deletion.** Where your app allows account creation, you declare how users can request deletion.
- **Financial or health declarations** for apps in those categories.

Missing or inaccurate forms are the most common reason a release does not go out.

## Step 8: Target API level and technical checks

Google requires apps to target a recent Android API level, and the minimum rises on a yearly schedule. Look at the current requirement in Play Console before you build, so you do not get blocked at upload. Also check:

- Support for 64-bit devices for apps with native code.
- Crash and not-responding rates in the pre-launch report.
- Whether the app handles different screen sizes, including tablets and foldables, if you support them.

## Step 9: Roll out to production

Create a production release, upload or promote the tested bundle, add release notes and send it for review.

You can then choose a **staged rollout**, which sends the release to a percentage of users, and you raise it as you gain confidence. A staged rollout lets you stop a bad release before it reaches everyone. Pick a small share for the first day, watch crashes and reviews in Play Console, then increase.

You can halt a rollout if a serious bug appears, and you can ship a fixed version with a higher version code. Remember that you cannot easily take a bad version back from users who already have it, so the staged approach is your safety net.

## After release

Plan for ongoing work:

- Monitor Android vitals for crashes and slow starts.
- Reply to user reviews, which affect ratings.
- Keep up with policy and target API changes.
- Update dependencies and SDKs, and recheck Data safety if an SDK changes what it collects.

If you would rather have someone own this, see our [maintenance and support service](/services/maintenance-support). For the full picture of releases across both stores, read our guide to [publishing an app to the App Store](/blog/publish-an-app-to-the-app-store).

## Questions people ask

### How long does it take to publish an app on Google Play?

It depends on account verification, testing requirements and review. Allow time for each, particularly for a new developer account, and check Play Console for current requirements.

### Do I need an AAB or an APK?

For new apps on Google Play you upload an Android App Bundle. APK files are still useful for direct installs during testing or distribution outside Play.

### What happens if I lose my signing key?

With Play App Signing, Google holds the signing key, and you can request an upload key reset. Without it, you may be unable to publish updates to the same app.

### Can I publish without a testing period?

That depends on your account type and Google's current rules. Some accounts must run a closed test first, so confirm in Play Console and plan the time.

If you want a team to take your Android release from build to rollout, see [our mobile app development service](/services/mobile-app-development) and talk to Hicaso.
