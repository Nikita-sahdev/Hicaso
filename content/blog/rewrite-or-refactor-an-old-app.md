---
headline: App rewrite or refactor: how to decide what to do with an ageing app
seoTitle: App Rewrite or Refactor: How to Decide — Hicaso
description: Learn how to decide between a full app rewrite and gradual refactoring, with signs that point each way and a safe way to proceed.
category: mobile
date: 2028-02-16
keyword: app rewrite
---

Rewrite an app only when its foundations can no longer carry what the business needs. Otherwise, refactor it step by step. A rewrite looks cleaner on paper, but it throws away years of fixes and edge cases, and it usually takes longer than anyone plans.

The better question is not "old or new?" but "what, exactly, is stopping us from shipping?" The answer tells you which path fits.

## Why this decision is hard

An ageing app often feels slow to change. Every feature takes longer than it should, bugs appear in unrelated places, and developers dread certain files. The natural reaction is to start over.

But the existing app contains information nobody wrote down: the odd payment case, the carrier-specific bug workaround, the screen a major customer depends on. A rewrite has to rediscover all of it, while the old app keeps needing fixes.

That cost is real, and it is why many rewrites run long and end up with a different set of problems. It does not mean rewriting is wrong. It means you should be able to name the reason.

## Define what "bad" means

Before choosing, write down the specific problems. Vague dissatisfaction leads to vague plans. Typical items:

- Releases are slow or risky because there are no automated tests.
- The app depends on a framework or language version that is no longer supported.
- It cannot meet current store requirements or target the required SDK level.
- Performance or crash rates are poor and the causes are unclear.
- The architecture makes a needed feature impossible, such as offline mode or multi-tenant accounts.
- Few developers know the technology, and hiring is hard.
- The original developers have left and nothing is documented.

Each item has a different remedy. Some need a rewrite. Most do not.

## Signs that point to refactoring

Refactoring means changing the internal structure of the code while the app keeps working, usually in small, tested steps.

Lean toward it when:

1. **The app works and users are mostly satisfied.** The pain is internal, such as slow development.
2. **The technology is still supported.** The framework gets updates and developers can be hired.
3. **The problems are local.** A few modules are tangled, but the rest is reasonable.
4. **You need to keep shipping.** The business cannot pause features for months.
5. **You can add tests around risky areas.** Tests are what make safe change possible.
6. **The business logic is complex or poorly documented.** The existing code is the only specification you have.

Refactoring can be done alongside feature work: pick the module you are about to change, add tests, improve its structure, then ship the feature on top.

## Signs that point to a rewrite

A rewrite replaces the app, or large parts of it, with new code.

Lean toward it when:

1. **The platform is end of life.** The framework or language is unsupported and cannot receive security updates or meet store requirements.
2. **The architecture blocks the product.** The business needs something the current design cannot support, and no incremental path gets there.
3. **The code is small relative to the problems.** A small app with poor quality can be cheaper to rebuild than to repair.
4. **The product itself is changing.** A new business model, new user group or new platform strategy may mean most screens change anyway.
5. **Nobody can safely change it.** If every change causes regressions and tests cannot be added, the cost of change may exceed the cost of replacement.
6. **You are moving technology deliberately.** For example, from two native apps to one cross-platform codebase, with a clear reason.

Even when you rewrite, the old app is still your best source of requirements. Treat it as a specification, not as waste.

## A middle path: replace it piece by piece

You do not have to choose all or nothing. The incremental replacement pattern, often called the strangler approach, works well for apps.

- Build new screens or features in the new stack and ship them inside the existing app, or behind the same navigation.
- Move one area at a time, starting with a self-contained one.
- Keep the old and new parts working together until the old part has nothing left to do.
- Remove old code once the replacement is stable.

On mobile, this is possible with native modules embedded in a cross-platform app, or the other way around. Both React Native and Flutter document ways to add their views to an existing native app, so you can migrate screen by screen. Check each framework's official integration guide for current steps.

The benefit is that you ship value and learn early. The risk is running two stacks for a while, so set an end date.

## How to compare the options honestly

Estimate each path with the same method, then compare:

1. List every screen, integration and background job in the current app.
2. For a rewrite, estimate hours to rebuild each item, including testing and data migration. Add the cost of running both apps during transition.
3. For refactoring, estimate the work to add tests and restructure the parts that block you, plus the ongoing drag if the rest stays as it is.
4. Multiply hours by the team's rate and add a contingency. Use a larger contingency for the rewrite, because unknown requirements hide in old code.
5. Compare what you have at the end: time to first release, risk, and what users see in the meantime.

Our post on the [cost of rewriting a legacy app](/blog/cost-of-rewriting-a-legacy-app) explains what drives those numbers.

## If you do rewrite

Reduce the risk with a few rules.

- **Do an audit first.** Read the old code and list its behaviors, including the quiet ones.
- **Freeze scope.** A rewrite is not the time to add every wish. Match the current behavior, then improve.
- **Migrate data deliberately.** Plan for user accounts, stored files and purchases, and test the migration on copies of real data.
- **Ship early to a small group.** A staged rollout shows problems while the old app is still available.
- **Keep the old app maintained until the new one replaces it.** Users do not wait.
- **Write tests as you go.** Otherwise you will be back in the same position in three years.

For app-specific concerns, such as keeping the same store listing and bundle identifier so existing users upgrade in place, check the Apple and Google documentation before you plan the release.

## If you refactor

- Start by adding tests around the code you will touch.
- Make one kind of change at a time, and keep each change small enough to review.
- Upgrade dependencies in steps, not all at once.
- Track a few measures, such as crash-free sessions, build time and time to ship a small change, so you can see whether the work is paying off.
- Stop when the app is good enough to change safely. Perfect structure is not the goal.

If your app is built on old web or server technology, see also how to [migrate a PHP app to a modern stack](/blog/migrate-a-php-app-to-a-modern-stack).

## Questions people ask

### How do I know if my app needs a rewrite?

If the platform is unsupported, the architecture blocks a needed feature, or no one can change the code safely, a rewrite is worth costing out. If the main complaint is that development is slow, try targeted refactoring first.

### Is rewriting an app more expensive than refactoring?

Often yes in total, because you rebuild features that already work, but not always. A small app with poor quality can cost less to rebuild. Estimate both with the same method and add a larger contingency to the rewrite.

### Can I keep my users when I replace the app?

Yes, if you publish the new version as an update to the same store listing with the same app identifier, and migrate their data. Plan this early, because it constrains how you build.

### Should I move to Flutter or React Native during a rewrite?

Only if it solves a specific problem, such as maintaining one codebase instead of two. Changing the technology adds risk, so do it deliberately and not just because it is current.

If you want an outside review of an ageing app and a plan for what to change, see [our app modernization service](/services/app-modernization) and talk to Hicaso.
