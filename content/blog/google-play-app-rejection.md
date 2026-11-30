---
headline: Google Play app rejection and suspension: common causes and how to prepare
seoTitle: Google Play Policy: Why Apps Get Rejected — Hicaso
description: Why Play Store submissions get rejected or suspended, from data safety forms to permissions and testing rules, plus a prep checklist.
category: mobile
date: 2027-05-31
keyword: google play policy
---

Google Play rejects or suspends apps for policy violations, most often around user data and permissions, misleading listings, restricted content, payments, and an inaccurate Data safety form. Most problems come from a mismatch between what the app does and what you declared, so the fix is to read the Developer Program Policies against your app before you submit and keep your declarations accurate.

This post covers the common causes, the difference between a rejection and a suspension, what to prepare, and how to respond. Policy text changes often, so treat Google's own Play Console Help and policy center as the final source.

## Rejection versus suspension

The two outcomes are different and have different consequences.

- **Rejection or update rejection.** A particular release was blocked. The app may stay live at its current version, and you fix the issue and submit a new version.
- **Removal.** The listing is taken down for a violation, usually until you resolve it.
- **Suspension.** A more serious action, often for repeated or severe violations. A suspended app is not available to users, and the account may be affected.
- **Account termination.** The developer account itself is closed. Google ties this to severe or repeated policy breaches, or accounts linked to ones already terminated.

Play Console sends a notice to the account owner's contact email and shows it in Play Console. Keep that email monitored by a person who will act on it, not an unused inbox.

## User data, privacy and the Data safety section

This is one of the most frequent sources of trouble.

- **Data safety form.** You declare what data the app collects and shares and how it is protected. The form must match what the app and every SDK inside it actually do. An analytics or ad library that collects an identifier you did not declare is a mismatch.
- **Privacy policy.** Required for apps that handle personal or sensitive user data, and it must be reachable on a working link and consistent with the form.
- **Prominent disclosure and consent.** For sensitive data, such as location in the background, contacts or the microphone, the app must tell the user clearly, inside the app, before collecting it, and get consent.
- **Account deletion.** Apps that let users create accounts need a way to request account and data deletion, both inside the app and through a web link declared in Play Console. Check the current requirement and its dates in Google's help pages.

## Permissions

Android permissions fall into groups, and some are restricted by policy.

- Request only what the feature needs, and ask when the user reaches that feature.
- Some permissions, such as reading SMS or call logs, and access to all files on the device, are limited to specific core uses and require a declaration form that Google reviews.
- Background location and similar sensitive access get extra scrutiny.
- Use system pickers where they exist, such as the photo picker, instead of broad storage access.

If an app asks for a sensitive permission it cannot justify, expect rejection.

## Listing and metadata

- **Misleading claims.** Descriptions, screenshots and icons must reflect the real app. Claims of rankings or features that are not present can lead to enforcement.
- **Keyword stuffing and unrelated terms** in the title or description.
- **Impersonation.** Using another brand's name, logo or look in a way that suggests affiliation.
- **User reviews and ratings manipulation.** Offering rewards for ratings or posting fake ones is not allowed.
- **Icon, title and description length** limits apply and some content, such as price claims in the title, is restricted. See our notes on [app store optimization](/blog/app-store-optimization-basics) for what to write.

## Content and behavior policies

Play bans or limits whole categories, and the rules can differ by region.

- **User-generated content.** If users can post, you need moderation, a reporting method and blocking tools.
- **Restricted content.** Violence, hate, gambling, health claims, financial products and some other categories carry extra requirements, and some need licenses in certain countries.
- **Malware and deceptive behavior.** Apps that change device settings, hide behavior, or trick users are removed quickly.
- **Ads.** Ads must not be disruptive, imitate system notifications, or appear in ways that interfere with other apps.
- **Intellectual property and spam.** Repetitive low-value apps and copied content can be flagged.

## Payments and subscriptions

Digital goods sold inside an app generally have to use Google Play's billing system, with specific exceptions that vary by country and are changing. Check Play Console Help for the current rules for your market before you design a purchase flow. Subscriptions need clear disclosure of price and billing period, and a simple way to cancel.

## Technical quality and target API level

- **Target API level.** Google sets a minimum target API level for new apps and for updates, with a deadline each year. An app that falls behind may be hidden from some users or blocked from updates. Check the current requirement in Play Console.
- **Crashes and ANRs.** Play Console reports crash and not-responding rates in Android vitals, and high rates can reduce your visibility.
- **App bundle format.** New apps are published as Android App Bundles.
- **64-bit support** and other platform requirements for native code.

## New personal developer accounts and testing

Google has applied extra rules to newer personal developer accounts, including a required period of closed testing with a minimum number of testers before you can apply for production access. The numbers and durations have changed over time, so look up the current requirements in Play Console Help rather than relying on a figure from a blog post. Plan this into your launch schedule, because it can add weeks. Organization accounts have different requirements and need verification of the business, which also takes time.

## Prepare before you submit

1. Read the Developer Program Policies with your feature list beside them.
2. List every SDK in the app and look up what data each collects. Fill out Data safety from that list, not from memory.
3. Publish a privacy policy and confirm it matches the form.
4. Check each permission against a feature that needs it.
5. Set up the account deletion path if you have sign-up.
6. Use the testing tracks, internal first, then closed, then production. Our guide to [publishing an app on Google Play](/blog/publish-an-app-on-google-play) walks through these.
7. Add demo credentials and notes in the app access section so reviewers can get past a login.
8. Check target API level and Android vitals in Play Console before every release.

For apps in sensitive sectors, bring compliance in early. [Fintech](/industries/fintech) and [healthcare](/industries/healthcare) apps often need extra declarations and, in some regions, licenses.

## If you get a notice

1. Read the email and the Play Console message in full. It names the policy and often the specific issue.
2. Fix every violation listed, not just the first, and check the rest of the app against the same policy.
3. Submit the fixed version and, where the notice allows, an appeal or reinstatement request with a short, factual explanation.
4. Do not create a new app or account to get around a decision. Google treats this as evading enforcement and it can make things worse.

Keep records of what you changed and why. If the problem recurs, you can show the pattern is fixed.

## Questions people ask

### How long does Google Play review take?

It varies by app and account history. New accounts and apps that touch sensitive permissions can wait longer, so avoid fixing a launch date until your first submissions have gone through.

### Can a suspended app be reinstated?

Often yes, if you fix the violation and appeal with accurate details. Repeated or severe violations make this harder, so address the root cause and not just the flagged instance.

### Why was my update rejected when the last one passed?

Policies change, and an SDK update can add data collection that no longer matches your Data safety form. Compare the new build against both the current policy and your declarations.

### Does Play review as strictly as the App Store?

They differ in style. Play uses more automated checks and often reviews quickly, while Apple's review is more manual. Both can reject for privacy and payment issues, so prepare for both. See [App Store rejection reasons](/blog/app-store-rejection-reasons).

If you want help preparing an Android release, see [our mobile app development service](/services/mobile-app-development) and contact Hicaso.
