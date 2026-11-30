---
headline: End-to-end testing with Playwright: what to cover, selectors, test data and CI
seoTitle: Playwright Testing: A Practical Setup Guide — Hicaso
description: Set up Playwright end-to-end tests that stay stable: what to cover, how to pick selectors, how to manage test data and how to run them in CI.
category: web
date: 2028-02-02
keyword: playwright testing
---

Playwright is a test framework that drives a real browser the way a user would: it opens your app, clicks, types and checks what appears on screen. A good Playwright suite covers a short list of critical user journeys, uses stable selectors based on roles and labels, controls its own test data, and runs on every pull request in continuous integration (CI).

The common failure is the opposite: hundreds of slow, flaky tests that fail for reasons nobody can explain, until the team stops trusting them. This guide focuses on the choices that keep a suite small, fast and believable.

## What end-to-end tests are for

End-to-end tests check that the whole system works together: browser, front end, API, database and third-party glue. They are slower and more expensive to maintain than unit tests, so use them for what only they can prove.

A reasonable balance:

- **Unit tests** for logic: pricing rules, validators, formatters.
- **Integration or API tests** for server behavior and database queries.
- **End-to-end tests** for the journeys that make or lose money.

Put differently, if a bug could be caught by a unit test, catch it there. Save Playwright for the questions such as "Can a new user sign up, add a payment method and place an order?"

## What to cover first

Start with five to ten journeys, not fifty. Pick by business risk:

1. **Sign up and sign in**, including sign out and a password reset flow.
2. **The main money path**: checkout, subscription upgrade, invoice payment or booking.
3. **The core action of your product**: creating a project, sending a message, submitting a form.
4. **Permission boundaries**: a normal user cannot open an admin page.
5. **One smoke test per major page**, confirming it loads without console errors.

Skip pixel-perfect checks, every edge case of a form, and anything a faster test can cover. Add a new end-to-end test when a bug escapes to production and a test at this level would have caught it.

## Set up Playwright

The official getting-started guide at playwright.dev walks through installation. The usual first step is to run the initializer, which creates a config file, an example test and a folder for tests.

```bash
npm init playwright@latest
```

A first test looks like this:

```ts
import { test, expect } from '@playwright/test';

test('user can sign in', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('test.user@example.com');
  await page.getByLabel('Password').fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
```

Set `baseURL` in the Playwright config so tests use relative paths. Run tests with `npx playwright test`, and open the HTML report to see failures with screenshots and traces.

## Stable selectors

Most flaky tests are really fragile selectors. A test that finds an element with `div > div:nth-child(3) > button` breaks the day someone adds a wrapper.

Playwright recommends locators that match how users find things. In order of preference:

1. **By role:** `page.getByRole('button', { name: 'Save' })`. This matches how assistive technology sees the page, so it doubles as a light accessibility check.
2. **By label:** `page.getByLabel('Email')` for form fields.
3. **By text:** `page.getByText('Order confirmed')` for content.
4. **By test ID:** `page.getByTestId('order-total')` when no accessible name is available. Add a `data-testid` attribute in your code for these cases.

Avoid CSS classes tied to styling, positional selectors and long XPath. If a role locator is hard to write, the page may have an accessibility problem worth fixing.

### Let Playwright wait

Playwright locators wait automatically for an element to be ready before acting, and `expect` assertions retry until they pass or time out. This means you rarely need a fixed pause. Avoid `page.waitForTimeout(3000)`: it makes tests slow when the app is fast and still flaky when the app is slow. Wait for a condition instead, such as a response, a visible element or a URL change.

## Test data

Tests that depend on data someone created by hand will fail unpredictably. Each test should create what it needs, or start from a known state.

Options, from simplest to most robust:

- **A seeded test database** reset before the run, with known users and records.
- **API setup:** a helper calls your API to create a user or an order before the browser steps start. This is faster than clicking through the UI to set up state.
- **Unique data per test:** generate an email like `user-<timestamp>@example.com`, so parallel tests do not collide.
- **Clean up after:** delete what you created, or run against a throwaway database.

Keep tests independent. Each should pass alone and in any order, because Playwright runs files in parallel by default.

### Skip repeated sign-in

Signing in through the UI in every test wastes time. Playwright can save the signed-in state of the browser (cookies and storage) to a file in a setup step, and later tests load it. The official docs call this authentication state reuse. Keep that file out of version control, since it holds session data.

### Control what you do not own

Do not let tests depend on third parties. Use test or sandbox modes for payment providers, and mock calls to services you cannot control with `page.route()`, which can fulfill a request with a fixed response. Mock sparingly: the more you mock, the less the test proves.

## Running in CI

Tests that run only on a laptop do not protect the main branch. Run them in CI on every pull request.

A typical setup:

1. Install dependencies and the Playwright browsers. Playwright's docs include a ready-made GitHub Actions workflow.
2. Build and start the app, or point at a preview deployment.
3. Run `npx playwright test`, with a few retries enabled in CI only.
4. Upload the HTML report and traces as build artifacts, so a failure can be opened and replayed.

Settings worth choosing deliberately:

- **Workers:** parallel runs are faster but need isolated data.
- **Retries:** one or two in CI can absorb rare network hiccups. If a test only passes on retry, treat it as flaky and fix it. Playwright reports flaky tests separately.
- **Traces:** record a trace on first retry. Opening a trace shows each step, the DOM and the network calls, which makes failures much easier to diagnose.
- **Browsers:** Chromium by default. Add Firefox and WebKit if your users need them, which costs more run time.

Keep the whole suite under a time your team will tolerate, for example a few minutes. If it grows past that, split it into a fast smoke set on every pull request and a fuller set that runs on merge or overnight.

## Keep the suite healthy

- Fix or delete flaky tests the week they appear. A suite that cries wolf is ignored.
- Use page objects or small helper functions for repeated steps, but do not abstract too early.
- Name tests by behavior: "guest can check out with a saved card", not "test 14".
- Review failures as a team. A failing test either found a bug or is itself the bug.
- Pair automated tests with exploratory manual testing. Our [QA testing service](/services/qa-testing) describes how the two fit together.

## Questions people ask

### Is Playwright better than Cypress or Selenium?

They solve the same problem with different trade-offs. Playwright supports Chromium, Firefox and WebKit, several languages, auto-waiting and built-in tracing. Compare against your needs and team skills rather than a general ranking, and try a small pilot in your own app.

### Can Playwright test mobile apps?

It can emulate mobile browsers and screen sizes for web apps, and it can test responsive layouts. It does not drive native iOS or Android apps. For those you need a mobile-specific tool.

### How many Playwright tests should I have?

Fewer than you think. A suite of ten to thirty well-chosen journeys that always pass is worth more than hundreds of fragile ones. Grow it from real production bugs.

### Should tests run against production?

Avoid it for anything that creates or changes data. Run against a staging or preview environment with test data. Read-only smoke checks on production are a separate practice with their own safeguards.

If you want a team to set up reliable automated testing for your web app, see [our web development service](/services/web-development) and tell Hicaso which journeys matter most to your business.
