---
headline: Legacy application modernization: rehost, refactor, rebuild or replace
seoTitle: Legacy Application Modernization Approaches — Hicaso
description: Compare the main approaches to legacy application modernization, rehost, refactor, rebuild and replace, and learn how to choose one for your software.
category: web
date: 2027-09-27
keyword: legacy application modernization
---

Legacy application modernization means updating old software so it is safe, maintainable and able to support what the business needs next. There are four common approaches: rehost it on new infrastructure, refactor it in place, rebuild it on a new design, or replace it with an existing product. The right one depends on how well the software still fits your business and how hard it is to change.

Many teams jump to "rewrite it" because the old code is painful. A rewrite is sometimes right, but it is the most expensive and risky option, and you should rule out the cheaper ones first.

## What makes software "legacy"

Age alone does not make software legacy. A ten-year-old system that is tested, documented and easy to change is fine. Software becomes a legacy problem when:

- It runs on a runtime, framework or operating system that no longer gets security updates.
- Few people understand it, and the original developers have left.
- Changes are slow and risky because there are no tests and everything is tangled together.
- It cannot connect to the tools you now need, such as a payment provider, single sign-on or a mobile app.
- Hosting it is costly or fragile, for example it depends on one specific server.
- Hiring is hard because the technology is out of fashion.

Write down which of these apply to you. They point to different remedies.

## The four approaches

Cloud providers and consultancies often use a longer list of "R" names, but these four cover most real decisions.

### 1. Rehost

Move the application as it is to new infrastructure, such as a cloud virtual machine or a container, without changing the code. This is sometimes called "lift and shift."

- **Fixes:** aging hardware, data center exits, the need for backups and repeatable environments.
- **Does not fix:** outdated code, security flaws in old libraries, slow feature work.
- **Effort and risk:** low to medium.
- **Good fit:** the software works well, but the server it sits on is the problem, or you need a quick step while you plan something larger.

Rehosting alone can leave you with the same problems in a new place, so treat it as a first step, not a conclusion. See [web app hosting options](/blog/web-app-hosting-options) for where it might land.

### 2. Refactor

Keep the application's purpose and most of its code, and improve the inside: upgrade the runtime and libraries, add tests, clean up structure, split out hard parts, replace risky components.

- **Fixes:** security exposure from old versions, slow and fragile changes, lack of tests.
- **Does not fix:** a fundamentally wrong design or a technology the business has moved away from.
- **Effort and risk:** medium, and controllable because you work in small steps.
- **Good fit:** the software does the right things but is hard to work on. Moving an old PHP app to a current version is an example, covered in [migrating a PHP app to a modern stack](/blog/migrate-a-php-app-to-a-modern-stack).

A related technique is the strangler pattern, where you build new features, or new versions of existing ones, next to the old system and route traffic to them piece by piece, until the old system serves nothing. It makes a large change into a series of small ones, each of which can be released and reversed.

### 3. Rebuild

Design and write the application again, usually on a new stack, using the old system as a specification for behavior.

- **Fixes:** deep design problems, an unsuitable technology, a product that has outgrown its original shape.
- **Does not fix:** unclear requirements. If nobody knows what the system should do, a rebuild only repeats the confusion in new code.
- **Effort and risk:** highest. Rewrites tend to take longer than planned, and they often drop small rules the old system handled quietly.
- **Good fit:** the business model has changed, the old design blocks the roadmap, and the old code costs more to understand than to replace.

### 4. Replace

Retire the custom software and adopt an off-the-shelf product or SaaS tool, such as a standard CRM, an e-commerce platform, an accounting package or an ERP.

- **Fixes:** maintenance burden for software that does not give you a competitive edge.
- **Does not fix:** processes unique to your business, which may not fit a standard product. Data migration and staff training also take work.
- **Effort and risk:** depends on how well the product fits and how messy your data is.
- **Good fit:** the system handles a common function, such as payroll or helpdesk, where building your own adds little value.

## How to choose

Work through these questions in order.

1. **Does the software still do what the business needs?** If it does, favor rehost or refactor. If the needs have shifted a lot, look at rebuild or replace.
2. **Is it a competitive asset or a commodity?** Custom workflows that set you apart justify keeping and improving custom software. Commodity functions are candidates for replacement.
3. **How well is it understood?** If you have documentation, tests or people who know it, refactoring is realistic. If not, the first project is to learn it, which means reading code, tracing data and writing tests around key flows.
4. **What is the real risk today?** An unsupported runtime facing the internet is urgent and may call for a fast rehost or upgrade before any larger plan.
5. **What can the business absorb?** A rebuild that freezes features for many months needs strong support from leadership. Stepwise approaches fit better when the product must keep moving.
6. **What does the data look like?** Data outlives code. Plan how records, files and history move at each step, and who validates them.
7. **What is the exit cost of each option?** Be wary of choices that tie you to one vendor or one person.

A common result is a mix: rehost now to get stable, refactor the core over the next year, rebuild one module that is beyond saving, and replace a commodity function with a product.

## A step-by-step plan

1. **Take inventory.** List applications, their owners, technologies, hosting, users, integrations and data. Include scheduled jobs, spreadsheets and scripts that the business quietly relies on.
2. **Assess each application** on business value, technical health and risk, and put them in a simple grid. High value and poor health come first.
3. **Pick an approach for each,** with reasons written down.
4. **Build a safety net.** Backups you have restored once, a staging environment, tests for key flows, error monitoring. See [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps).
5. **Start with a pilot** on a smaller, lower-risk piece, to learn how long things take and what surprises are hiding.
6. **Migrate in slices,** releasing each through an automated pipeline. See [CI/CD for small teams](/blog/ci-cd-for-small-teams).
7. **Run old and new in parallel** where possible, compare results, and keep rollback ready.
8. **Retire the old system** on a date, remove access and archive the data you must keep.

## Estimating the work

Avoid a single guess. List the parts (modules, screens, integrations, reports, data migration, testing, deployment), estimate the hours for each part, multiply by the team's rate, and add a contingency, larger when the code is poorly understood. When you get quotes, check that each includes assessment, testing, data migration and a handover, and ask what is out of scope.

## Common mistakes

- Starting with a full rewrite because the code is unpleasant, before trying a cheaper route.
- Treating modernization as a technology project with no business goal. Name the outcome: fewer outages, faster releases, a new integration, lower hosting effort.
- Skipping tests, then breaking behavior nobody wrote down.
- Forgetting the data and the people who use the system every day.
- Letting the project drag with no visible releases, which wears out support.

## Questions people ask

### How do I know if my software needs modernization?

Look for unsupported runtimes, slow and risky changes, trouble hiring, missing integrations and rising maintenance effort. If two or three of these are true, it is worth an assessment.

### Is a full rewrite ever the right choice?

Yes, when the old design blocks what the business needs and the code costs more to understand than to replace. Even then, a gradual replacement with the strangler pattern usually carries less risk than a single switch-over.

### Can we modernize while still shipping new features?

Usually yes, if you work in slices and keep a strong test and release process. Plan capacity for both, and be realistic that each will move more slowly than if it had the team to itself.

### Where does AI fit into modernization?

Tools that read and explain old code, draft tests and suggest conversions can speed up the assessment and some of the routine work. They still need a developer to check the output against how the system really behaves.

If you want a team to assess your software and plan a modernization path, see [Hicaso's app modernization service](/services/app-modernization) and get in touch.
