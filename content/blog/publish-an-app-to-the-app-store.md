---
headline: How to publish an app on the App Store, step by step
seoTitle: How to Publish an App on the App Store — Hicaso
description: A step-by-step guide to releasing an iOS app: developer account, certificates, App Store Connect, metadata, TestFlight and App Review.
category: mobile
date: 2027-06-09
keyword: how to publish an app on app store
---

To publish an app on the App Store you enroll in the Apple Developer Program, create an app record in App Store Connect, upload a signed build from Xcode, test it with TestFlight, fill in the store listing and privacy details, and submit it for App Review. Once Apple approves it, you release it manually or automatically.

Each step has a few traps, mostly around accounts, signing and metadata. This guide goes through them in the order you will meet them, so you can plan for the slow ones early.

## Step 1: Enroll in the Apple Developer Program

You need a paid membership to publish. You can enroll as an individual or as an organization.

- **Individual.** Faster, and the app shows your personal name as the seller.
- **Organization.** Shows your company name as the seller and lets several people share access with roles. It requires a legal business entity and a D-U-N-S number, and Apple verifies the details, which can take time.

Choose the account that will own the app long term. See Apple's Developer Program page for the current fee, the enrollment steps in your country and any fee waiver programs. We cover the money side in [app store and Google Play fees](/blog/app-store-and-google-play-fees).

Turn on two-factor authentication for the Apple ID, which Apple requires, and use a shared company email address rather than one person's mailbox for the account owner.

## Step 2: Prepare the app identity

Before you upload, set up three things that must match:

1. **Bundle identifier.** A reverse-domain style identifier, such as the company domain followed by the app name. It is set in Xcode and registered under Identifiers in your developer account. It cannot be changed after you create the app record, so decide it carefully.
2. **App name and version.** The name shown on the store, and the version and build numbers in your project. Every uploaded build needs a build number higher than the previous one for that version.
3. **Capabilities.** Features like push notifications, Sign in with Apple, in-app purchases and associated domains must be enabled for the identifier and the app target.

## Step 3: Signing, certificates and profiles

Apple needs proof that your build came from you. This relies on:

- A **distribution certificate** tied to your developer account.
- A **provisioning profile** linking the certificate, the app identifier and the allowed capabilities.

You have two ways to handle this.

- **Automatic signing in Xcode.** Tick the option, choose your team, and Xcode creates and manages certificates and profiles. This is the simplest path for small teams and first releases.
- **Manual signing.** You create and store certificates and profiles yourself. Larger teams and continuous integration pipelines often do this, or use a tool that manages them, so builds do not depend on one developer's laptop.

Guard the signing keys. If the only copy lives on one person's Mac and that person leaves, you can recover by creating new certificates, but it costs time. Store credentials in your team's password or secrets manager.

## Step 4: Create the app in App Store Connect

App Store Connect is the web console where you manage everything about the listing. Under Apps, add a new app and set:

- Platform, name, primary language.
- Bundle identifier, chosen from the ones you registered.
- SKU, an internal identifier that users never see.

The name must be unique on the store and meet Apple's length limits, so have a backup ready.

## Step 5: Build, archive and upload

In Xcode:

1. Select a generic iOS device as the destination, since you cannot archive for a simulator.
2. Choose the Archive command from the Product menu.
3. In the Organizer window, validate the archive, which catches many signing and configuration errors.
4. Choose Distribute App and send it to App Store Connect.

You can also upload through command-line tools or a continuous integration service that wraps these steps. After upload, App Store Connect processes the build. It appears in the TestFlight tab, sometimes after a wait, and you may get an email about missing compliance information, such as whether the app uses encryption.

For cross-platform apps, the process is the same at this stage, because a [Flutter](/technologies/flutter) or [React Native](/technologies/react-native) project still produces an Xcode archive on a Mac.

## Step 6: Test with TestFlight

TestFlight lets people install pre-release builds.

- **Internal testing.** Up to the limit Apple sets for team members who have App Store Connect roles. Builds are available quickly, with no review.
- **External testing.** You invite outside testers by email or public link. The first build for a group usually goes through a lightweight beta review.

Use this stage on purpose. Install on real devices, run every main flow, test the production server, and check things the simulator cannot show, such as push notifications and in-app purchases in the sandbox. Fix problems and upload a new build with a higher build number each time.

## Step 7: Complete the store listing

Fill in the version page in App Store Connect:

- **Screenshots** in the sizes Apple requires for the device classes you support. Use real app screens.
- **Description, subtitle, promotional text and keywords.** Write for people first. See [app store optimization basics](/blog/app-store-optimization-basics).
- **Support URL and, if you wish, a marketing URL.**
- **Privacy policy URL**, which is required.
- **Category and age rating.** Answer the age rating questionnaire honestly.
- **Copyright and contact details.**
- **Price and availability.** Set the price tier, the countries and the release date.

## Step 8: App Privacy and compliance

Under App Privacy, declare the data the app and its third-party tools collect, and whether it is used to track users. Your answers must match what the app and every SDK in it actually do. Check with the vendors if you are unsure.

Also complete:

- **Export compliance** about encryption use.
- **Content rights** if your app shows third-party content.
- **Sign-in information.** If the app needs a login, add a demo account and instructions in the App Review notes.

## Step 9: Submit for App Review

Select the build you tested, add review notes, and submit. A reviewer opens the app and checks it against the App Store Review Guidelines. Our post on [App Store rejection reasons](/blog/app-store-rejection-reasons) lists the usual causes of failure, and reading it before you submit saves a cycle.

You will get one of these outcomes:

- **Approved.** Move to release.
- **Rejected or metadata rejected.** Read the message, fix the issue and resubmit.
- **Needs more information.** Reply in the Resolution Center.

## Step 10: Release

When choosing release, you have these options:

1. **Manual release.** The approved version waits until you press the release button. Good for coordinating with a marketing date.
2. **Automatic release.** The version goes live as soon as it is approved.
3. **Scheduled release.** Goes live on or after a date you set.
4. **Phased release.** For updates, Apple rolls the version out gradually over several days, and you can pause it.

Pick manual release for a first launch, so a late approval does not surprise you.

## After launch

Publishing is the start of maintenance. Watch crash reports in Xcode Organizer and App Store Connect, answer user reviews, and plan a first update soon. Every update repeats steps 5 through 10 on a smaller scale. If you want a team to handle ongoing releases and fixes, look at our [maintenance and support service](/services/maintenance-support).

## Questions people ask

### How long does it take to publish an app on the App Store?

The account setup, the app build and the review each have their own timing. Developer enrollment can take days for organizations, review usually takes a short time but varies, so leave a buffer in your launch plan.

### Can I publish an iOS app without a Mac?

Not directly. You need Xcode on macOS to archive and upload, though some teams use a cloud Mac or a hosted build service for that step.

### Do I need TestFlight?

It is not required, but you should use it. It is the closest thing to the real release path, and it catches signing, capability and server problems before review.

### Can I change the app name after publishing?

Yes, the name can be changed when you submit a new version, subject to the name being available. The bundle identifier cannot be changed.

If you want a team to handle the whole path from build to release, see [our mobile app development service](/services/mobile-app-development) and get in touch with Hicaso.
