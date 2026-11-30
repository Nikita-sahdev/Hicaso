---
headline: App maintenance: what it covers after launch and why it never ends
seoTitle: App Maintenance: What to Plan After Launch — Hicaso
description: See what app maintenance includes after launch: OS updates, store policy changes, dependencies, security fixes, monitoring and support.
category: mobile
date: 2028-02-09
keyword: app maintenance
---

App maintenance is the ongoing work that keeps a released app running on new phones and operating systems, accepted by the app stores, secure and useful. It is not optional. An app that is not maintained will eventually stop installing, crash on new devices or be removed from a store.

Plan for it before launch. Teams that treat the release as the finish line end up paying for emergency fixes instead of steady upkeep.

## Why an app needs maintenance when you have not changed it

Nothing about your code changes, yet everything around it does:

- Apple and Google release new operating system versions every year, and new phones and screen sizes arrive with them.
- Both stores update their policies and raise the minimum target API or SDK level for new submissions and updates.
- Libraries and frameworks you depend on publish fixes, deprecate features and stop supporting older versions.
- Your backend, payment provider, maps service or login provider changes an API.
- New security issues are found in components you already ship.

Software behaves like a vehicle in this respect: it needs regular service even when the driver has not changed anything.

## The main kinds of maintenance work

Maintenance is usually grouped into four kinds. It helps to keep them separate in a budget, because they behave differently.

1. **Corrective.** Fixing bugs and crashes found after release.
2. **Adaptive.** Changing the app so it keeps working as its environment changes, such as a new OS version or a new store requirement.
3. **Perfective.** Improving performance, usability and small features based on feedback and data.
4. **Preventive.** Updating dependencies, removing dead code and adding tests so future changes are cheaper and safer.

Corrective work is the one everyone expects. Adaptive and preventive work are the ones that surprise founders, because they have no visible new feature to show for the effort.

## What a maintenance plan should cover

### OS and device support

Each year brings new iOS and Android versions, usually announced in the spring or early summer with beta builds available before the public release. Use the betas. Test your app on them in the months before launch day, so you find breakage before your users do.

Review your minimum supported OS version once a year. Supporting very old versions adds test work and can block you from using current APIs.

### Store requirements

Apple and Google both set deadlines for the SDK or API level new builds must target, and they change privacy and data disclosure rules. Missing a deadline can mean you are blocked from publishing updates or, in some cases, that the app is hidden from new installs.

Assign someone to read the developer announcements from Apple Developer and the Google Play Console, and to turn each one into a ticket with a date.

### Dependencies and frameworks

Whether you use native code, Flutter or React Native, you rely on packages. Each has a release schedule and an eventual end of support.

- Update dependencies on a regular schedule, in small steps, rather than once every two years in a large painful jump.
- Read changelogs for breaking changes.
- Remove packages you no longer use.
- Watch for abandoned libraries and plan a replacement before you are forced to.

Cross-platform apps have extra work here, because framework upgrades have to be compatible with native plugins and the latest Xcode and Android Gradle tooling.

### Security

Maintenance includes patching known vulnerabilities in your dependencies, rotating keys and certificates before they expire, and reviewing how the app stores tokens and handles data. A recurring review against a checklist is cheaper than a breach. See our [mobile app security checklist](/blog/mobile-app-security-checklist) for items to include.

### Backend, APIs and infrastructure

The app is usually one half of a system. Server software, databases, certificates, cloud services and third-party APIs also need upkeep. A forced upgrade of a payment API or a login provider can break your app overnight, so keep a list of every external service and the contact or changelog for each.

### Monitoring and support

You cannot fix what you cannot see. Set up:

- **Crash reporting.** Tools such as Firebase Crashlytics or Sentry show where and on which devices the app fails.
- **Performance monitoring.** Startup time, slow screens and network errors.
- **Analytics.** Which features people use, where they drop out.
- **Store reviews and support inbox.** Someone must read and respond to them.
- **Alerting.** A crash spike after a release should reach a person within hours, not weeks.

### Releases

Every update still goes through store review. Keep a release routine: version bump, test pass, staged rollout, monitor, and the ability to halt a rollout if crashes rise. Both stores support staged or phased releases, and using them reduces the damage from a bad build.

## What drives maintenance cost

Because we cannot know your app, think about the factors, not a single number.

- **Size and complexity.** More screens, integrations and platforms mean more to test and update.
- **Number of platforms.** iOS, Android and web each add their own cycle.
- **Technology choices.** Heavily customized native modules and many plugins increase upgrade work.
- **Quality of the original build.** Tests, clear structure and documentation make updates cheaper. A codebase with no tests makes every change risky.
- **Release frequency.** An app that ships features every two weeks needs more process than one updated quarterly.
- **Support expectations.** Response times and the hours someone must be reachable.
- **User scale.** More users means more edge cases and more load on your backend.

To estimate it, list the recurring tasks, assign hours to each per year, multiply by the team's rate, and add a contingency for unplanned fixes. Our guide to [app maintenance cost](/blog/app-maintenance-cost) walks through this in more detail.

## Ways to organize the work

There are three common setups.

| Setup | How it works | Watch out for |
|---|---|---|
| In-house team | Your developers do upkeep alongside features | Maintenance gets pushed aside by feature deadlines |
| Original agency or developer | A retainer or support agreement | Check response times and what is included |
| Dedicated or separate maintenance team | A team focused on upkeep and releases | Needs good handover and documentation |

Whichever you pick, put the scope in writing: which kinds of work are included, response times for urgent issues, how many hours are covered each month, and what happens beyond that.

## Questions to ask about any maintenance offer

- Which operating system and SDK updates are included, and who tracks store deadlines?
- How are urgent fixes handled and what are the response times?
- How are dependency updates planned?
- What monitoring is set up, and who sees the alerts?
- Do you get the source code, documentation and access to every account?
- What is not covered, and how is it billed?

## Questions people ask

### Is app maintenance a one-time cost?

No. It continues as long as the app is live. Store requirements, operating systems and dependencies keep changing, so the work is recurring.

### What happens if I stop maintaining my app?

It usually keeps working for a while, then starts to degrade. New OS versions can break features, store requirements can block updates, and unpatched security issues become a risk. In the end the app may be removed or become unusable.

### How often should an app be updated?

It depends on the product, but plan at least a regular cycle for dependency and OS compatibility updates, and a faster path for urgent fixes. Many teams do a small release every few weeks and a larger review every year.

### Can a different company maintain an app they did not build?

Yes, if there is a clean codebase, documentation and access to the repositories and store accounts. Expect a short audit first so the new team understands what they are taking on.

If you need a team to look after a live app, see [our maintenance and support service](/services/maintenance-support) and tell Hicaso what you run today.
