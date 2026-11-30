---
headline: How to migrate an older PHP app to a modern stack, one step at a time
seoTitle: PHP Migration: Upgrade, Laravel or Rebuild — Hicaso
description: Decide whether to upgrade an old PHP app in place, move it to Laravel or rebuild on a new stack, and how to migrate in small steps without a big-bang switch.
category: web
date: 2027-09-17
keyword: php migration
---

You have three realistic ways to move an older PHP app forward: upgrade it in place to a current PHP version, move it step by step onto a framework such as Laravel, or rebuild it on a different stack. Most of the time the safest path is the first or second, done in small steps behind the live app, rather than a rewrite that replaces everything on one day.

The decision rests on the state of your code, your tests, and what the business needs from the app in the next two years. This guide gives you a way to assess that and a plan for each route.

## Start with an honest assessment

Before choosing a route, find out what you actually have. Spend a few days on this, because the answers decide everything else.

1. **PHP version.** Check what the app runs on today and whether that version still gets security fixes. The PHP project publishes supported versions and end-of-life dates on php.net, so check the current table.
2. **Framework and libraries.** Is it plain PHP files, a custom framework, or an older release of something like CodeIgniter, Symfony, Zend or Laravel? Is it managed with Composer, or are libraries copied by hand into folders?
3. **Dependencies that have stopped updating.** List the libraries that are abandoned or no longer compatible with current PHP.
4. **Tests.** How many automated tests exist? Without tests, every change is a risk, so building a safety net becomes the first job.
5. **Structure.** Is business logic mixed into templates and page scripts, or separated into classes and layers?
6. **Database.** Is the schema documented? Are there migrations, or was the schema changed by hand over years?
7. **Hosting.** What does it run on today, and what do you want?
8. **Why migrate at all.** Security risk, trouble hiring, slow feature work, a missing integration or a performance problem. Each reason pushes you toward a different route.

Write a short list of the app's key flows (log in, checkout, report export), because you will test these at every step.

## Route 1: upgrade in place

Move the existing code to a supported PHP version and update its libraries, keeping the architecture as it is.

**Choose this when:**

- The code is reasonably organized and mostly works well.
- The main problem is an outdated runtime and libraries.
- You need security coverage soon, and a larger change can come later.

**How it goes:**

1. Put the code in Git if it is not already, and set up a staging copy of the app and database.
2. Add Composer if missing, and move third-party libraries under its control.
3. Run static analysis tools such as PHPStan or Psalm, and an automated upgrade tool such as Rector, which can rewrite deprecated syntax. Review its changes instead of accepting them blindly.
4. Upgrade one PHP version at a time, running tests and your key-flow checks at each stage. The PHP manual has migration guides for each version that list removed features and changed behavior.
5. Replace abandoned libraries with maintained ones.
6. Deploy to staging, test, then to production with a way to roll back.

**Watch for:** removed functions, stricter type handling, changes to error handling, and old database extensions that no longer exist.

## Route 2: move to a framework such as Laravel

If the app has no structure, or a framework that has stalled, moving to Laravel brings routing, an ORM, queues, validation, authentication scaffolding and a large ecosystem. Symfony is another mature choice, and which one suits you depends on your team. See our [Laravel technology page](/technologies/laravel) for more on it.

**Choose this when:**

- You want to keep building features for years and need structure to do it.
- You need things like background jobs, an API or modern authentication that are hard in the old code.
- Hiring developers for a custom or abandoned framework is hard.

**The strangler approach.** Instead of a big rewrite, build the new app next to the old one and move the traffic over one route at a time:

1. Put a reverse proxy or router in front of both apps.
2. Pick a small, low-risk feature, such as a static page, a settings screen or a report, and rebuild it in Laravel.
3. Route that URL to the new app. Everything else still goes to the old one.
4. Share the database and sign-in session at first, so users do not notice a seam. This takes care, such as agreeing on one session store and password hashing method.
5. Repeat, feature by feature, starting with the pieces that change most or hurt most.
6. When the old app serves nothing, switch it off.

Many teams find this is slower on paper and faster in practice, because each step ships, delivers value and can be reversed.

**Watch for:** two codebases to maintain in the meantime, authentication shared between them, and database changes that must work for both apps until the old one is gone.

## Route 3: rebuild on a different stack

Sometimes the goal is not just modern PHP. You might want TypeScript across the whole product, a Next.js front end, or a different architecture altogether.

**Choose this when:**

- The product's needs have changed, and the old design cannot reach them.
- Your team's skills are elsewhere, and PHP is a poor fit for hiring.
- The code is in such poor shape that reading it costs more than writing it again.

**Ground rules:**

- **Still migrate in steps if you can.** The same strangler idea works with any target stack, including a [Next.js](/technologies/nextjs) front end or a [Node.js](/technologies/nodejs) API placed in front of the old system.
- **Write down what the old app really does.** Years of small fixes contain rules nobody remembers, and a rewrite that leaves them out will bring old bugs back for customers.
- **Do not freeze features for a year.** Rewrites that stop all other progress tend to lose support in the business.

## Comparing the routes

| | Upgrade in place | Move to a framework | Rebuild on a new stack |
|---|---|---|---|
| Effort | Lowest | Medium to high | Highest |
| Risk | Lower | Medium | Higher |
| Fixes security exposure | Yes | Yes | Yes |
| Improves structure | Little | Yes | Yes |
| Changes language or team skills | No | Little | Yes |
| Can be done in steps | Yes | Yes | Yes, with care |

For a broader view of how to choose between keeping, restructuring, rebuilding and replacing, see [legacy application modernization](/blog/legacy-application-modernization).

## What to do before you touch the code

1. **Back up everything**, including the database, uploaded files and server configuration, and confirm you can restore them.
2. **Create a staging environment** that mirrors production.
3. **Write tests for the key flows first.** Even a few end-to-end tests around sign-in, payment and exports tell you quickly whether a change broke something. Our [QA and testing service](/services/qa-testing) can help here.
4. **Set up error monitoring** so you see problems from real traffic. See [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps).
5. **Set up a deployment pipeline** so each step reaches production the same way every time. See [CI/CD for small teams](/blog/ci-cd-for-small-teams).
6. **Agree on a rollback plan** for each release.

## How to estimate the work

Do not guess a single number. Break the app into parts (screens, integrations, reports, background jobs, admin tools), estimate the hours for each, multiply by your team's rate, and add a contingency for what the assessment will not reveal. Tests, data migration and staging setup are part of the work, not extras. Ask any vendor to show the same breakdown in a quote, and ask what is excluded.

## Questions people ask

### Is PHP still worth using for a new version of my app?

Yes, for many apps. Current PHP versions are quite different from what older code looks like, with strong typing and better performance. If your team knows PHP and the app is a typical web product, a modern PHP stack is a sound choice.

### Should I rewrite from scratch?

Usually not in one go. Rewrites take longer than expected, and the old app keeps needing fixes meanwhile. Replacing it piece by piece lets you ship value early and stop if priorities change.

### How long does a PHP migration take?

It varies widely with code quality, size and test coverage. A short assessment, followed by an estimate for each part, gives a better answer than any general figure.

### Can I migrate without downtime?

Often yes. With a staging copy, backward-compatible database changes and a router in front of both versions, you can move users over gradually and roll back if something goes wrong.

If you want a team to assess an older PHP app and plan its next steps, see [Hicaso's app modernization service](/services/app-modernization) and get in touch.
