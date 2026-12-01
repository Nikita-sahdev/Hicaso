---
headline: A simple CI/CD pipeline for a small team: tests, previews, deploys and rollbacks
seoTitle: CI/CD Pipeline for Small Teams, Step by Step — Hicaso
description: Build a simple CI/CD pipeline for a small team with automated tests, preview deploys, safe production releases and a rollback plan you have actually tried.
category: web
date: 2027-08-18
keyword: ci cd pipeline
---

A CI/CD pipeline is an automated path from a code change to a running app. Continuous integration (CI) means every change is built and tested automatically. Continuous delivery or deployment (CD) means passing changes are released without someone copying files to a server by hand. For a small team, a good pipeline is short: install, check, test, build, deploy, and a way to go back.

You do not need a platform engineer or a dozen tools. You need a repeatable set of steps that runs on every pull request and every merge, and you need to trust it.

## What the pipeline should do

Think in two stages, each tied to a moment in your Git workflow.

**On every pull request (CI):**

1. Install dependencies from the lock file.
2. Run linting and type checks.
3. Run automated tests.
4. Build the app, to prove it compiles.
5. Optionally deploy a preview so reviewers can click through the change.

**On every merge to the main branch (CD):**

1. Repeat the checks, or reuse the results from the pull request.
2. Build the production artifact, such as a Docker image or a build folder.
3. Deploy to staging, run quick smoke tests, then deploy to production.
4. Notify the team and record what version is live.

Keep the first version small. A pipeline that runs checks and tests and deploys on merge is already a large improvement over manual uploads.

## Choose a tool you already have

The tool matters less than having one. Common options:

- **GitHub Actions** if your code is on GitHub. Workflows are YAML files in `.github/workflows`.
- **GitLab CI/CD** if you use GitLab, with a `.gitlab-ci.yml` file.
- **Bitbucket Pipelines** if you use Bitbucket.
- **Platform-built pipelines.** Hosts such as Vercel, Netlify and Render build and deploy from Git by themselves, which covers the CD half with no extra setup.

Pick the one tied to where your code lives, to avoid one more account, one more set of permissions and one more bill to track. Check the provider's documentation for how many free minutes you get and what happens when you go over, since that changes over time.

## Step 1: make the checks trustworthy

A pipeline is only as useful as its tests. If tests fail at random, people learn to ignore red builds, and the pipeline becomes decoration.

- **Start with what exists.** Run the linter, the type checker and whatever tests you have. Do not wait for perfect coverage.
- **Add tests where bugs have hurt you.** Payment, sign-up, permissions and data imports are common places to start. Our [QA and testing service](/services/qa-testing) covers how teams choose what to automate.
- **Fix or delete flaky tests.** A test that fails one run in ten is worse than no test.
- **Keep it fast.** Aim for a pull request check that finishes while the reviewer is still reading. Cache dependencies between runs, and split slow end-to-end tests into a separate job that runs on merge or on a schedule.

## Step 2: preview deploys

A preview deploy is a temporary copy of the app built from a pull request, with its own URL. Designers, product managers and clients can review the real thing instead of reading a diff.

If you use Vercel, Netlify or Render, previews come with the platform. On your own server, you can build them with a container per branch and a wildcard domain, but this takes real effort, so do it only if reviews are a bottleneck.

Two cautions: point previews at a test database or fake data, never production, and keep them behind a login or an unguessable URL if they show anything private.

## Step 3: deploy to production

Choose a deploy method that matches your hosting:

- **Platform hosts:** merging to main triggers the deploy. Your job is to protect the main branch so only reviewed, passing changes can merge.
- **VPS or container host:** the pipeline builds an image, pushes it to a registry, then connects to the server over SSH (using a deploy key stored as a secret) and runs a script that pulls the image and restarts the service.
- **Managed container services:** the pipeline pushes an image and tells the service to roll out the new version.

Rules for the production step:

1. **Never run it from a laptop.** Deploys come from the pipeline, so there is one known path and a record of who shipped what.
2. **Keep secrets in the CI provider's secret store**, not in the repository, and give the deploy credential only the permissions it needs.
3. **Run database migrations deliberately.** Make migrations backward-compatible, so the old code still works while the new version rolls out. Destructive changes, such as dropping a column, go out in a later release after the code stops using it.
4. **Run a smoke test after deploy.** One request to a health endpoint, plus a check on the login page, catches a lot.

## Step 4: plan the rollback before you need it

Rollback is the part most teams skip, and the part you will need at the worst moment.

- **Keep previous builds.** Platforms store past deployments, and you can promote an old one. With images, tag each one with the commit ID or a version number, and keep several.
- **Make the rollback one command or one button.** Write it in the README and practice it once on staging.
- **Separate deploy from release if you can.** Feature flags let you ship code switched off and turn it on for a few users first. Switching a flag off is faster than redeploying.
- **Know what rollback cannot undo.** If a release ran a migration that changed data, going back to the old code may not be enough. This is another reason to keep migrations backward-compatible.

## Step 5: add visibility

A deploy is not finished when the pipeline turns green. It is finished when you know the app is healthy.

- Send pipeline results to your team chat.
- Track errors and uptime after each release. See [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps) for what to watch.
- Show the deployed version somewhere you can read it, such as a footer or a `/version` endpoint, so support can say exactly which build a customer saw.

## A sample layout

Without tying you to one tool, a small team's workflow can look like this:

| Event | What runs | Result |
|---|---|---|
| Pull request opened or updated | Install, lint, type check, unit tests, build | Pass or fail shown on the pull request, preview URL posted |
| Merge to main | Same checks, build image or bundle | Artifact ready |
| After the build passes | Deploy to staging, smoke test | Staging updated |
| Manual approval or automatic | Deploy to production, smoke test | Production updated, team notified |
| Problem found | Redeploy the previous version | Back to last known good |

Some teams deploy straight to production on every merge, which is fine when tests are strong and flags are in use. Others add an approval step. Choose based on how costly a bad release is for your business.

## Common mistakes

- Skipping tests so the pipeline is "fast," then shipping bugs.
- Letting the main branch be pushed to directly.
- Putting secrets in the repository or in plain pipeline logs.
- Deploying with a different process in staging and production, so staging proves nothing.
- Building a pipeline so complex that only one person understands it.

Pipelines are also where hosting decisions show up in practice, so it helps to settle [your hosting approach](/blog/web-app-hosting-options) and [container setup](/blog/docker-for-small-teams) first.

## Questions people ask

### What is the difference between CI and CD?

CI checks every change by building and testing it. CD takes a change that passed and delivers it to an environment, either automatically (continuous deployment) or after someone approves it (continuous delivery).

### Do small teams really need CI/CD?

A team of two or three still benefits, because it replaces memory and habit with a script. The first time the pipeline catches a broken build before a customer does, it pays for the time spent setting it up.

### How long should a pipeline take?

Short enough that developers do not switch to other work while waiting. Cache dependencies, run jobs in parallel and move slow tests out of the pull request path to keep it quick.

### Should every merge go straight to production?

It works well with strong tests, small changes and feature flags. If a failure would be costly, add a staging step and an approval before production.

If you want help setting up a pipeline and release process, see [Hicaso's cloud and DevOps service](/services/cloud-devops) and get in touch.
