---
headline: Web accessibility and WCAG basics: what teams need to build and test
seoTitle: Web Accessibility and WCAG Basics for Teams — Hicaso
description: A practical introduction to WCAG for product teams: semantic HTML, keyboard use, contrast, forms and how to test with tools and real people.
category: web
date: 2027-05-26
keyword: web accessibility
---

Web accessibility means people with disabilities can use your site: perceive it, operate it and understand it, using their own tools such as screen readers, keyboards, voice control or zoom. The standard most teams and laws refer to is WCAG, the Web Content Accessibility Guidelines from the W3C, and the usual target is Level AA.

You do not need to memorize WCAG to get started. Most problems come from a handful of habits: non-semantic markup, mouse-only interactions, low contrast, unlabeled forms and missing alternatives for images. Fix those and you have covered most of what users actually hit.

## What WCAG is

WCAG is organized around four principles, often shortened to POUR:

- **Perceivable.** Information can be presented in ways users can sense, such as text alternatives for images and captions for video.
- **Operable.** Users can operate the interface, including with a keyboard alone, and have enough time and no seizure-triggering content.
- **Understandable.** Content and behavior are predictable, and forms help users avoid and correct errors.
- **Robust.** Content works with current and future assistive technology, which comes mostly from valid, semantic markup.

Each principle contains success criteria at three levels: A, AA and AAA. Most legal and procurement requirements ask for AA. Current versions are WCAG 2.1 and 2.2, and 2.2 adds criteria on focus visibility, target size and accessible authentication. Check which version and level your market's rules or your customers' contracts require, and confirm with legal advice, since rules differ by country and sector.

## Start with semantic HTML

Native elements come with built-in accessibility for free. A `<button>` is focusable, activates with Enter and Space and is announced as a button. A `<div onclick>` is none of those.

- Use `<button>` for actions and `<a href>` for navigation.
- Use landmark elements: `<header>`, `<nav>`, `<main>`, `<footer>`. Screen reader users jump between them.
- Use headings in order, one `<h1>`, then `<h2>` and `<h3>` for structure. Do not pick heading levels for their size.
- Use real lists and tables for list and table content, with `<th>` cells for headers.
- Set the page language with `<html lang="en">`.
- Give each page a unique, descriptive `<title>`.

ARIA, the set of `aria-*` attributes, fills gaps native HTML cannot, such as custom tabs or comboboxes. The first rule of ARIA is to prefer a native element when one exists. Wrong ARIA is worse than none, since it announces false information.

## Keyboard use

Many users never touch a mouse: people with motor disabilities, screen reader users, and power users. Test by unplugging your mouse.

1. Press Tab through the whole page. Everything interactive should be reachable, in an order that matches the visual layout.
2. A visible focus indicator must show where you are. Do not remove the outline with `outline: none` unless you replace it with something clear.
3. Menus, dialogs and carousels must work with the keyboard. A modal dialog should move focus inside it, trap Tab while open, close on Escape and return focus to the trigger.
4. Offer a "skip to main content" link so keyboard users can bypass repeated navigation.
5. Avoid keyboard traps, where focus enters a widget and cannot leave.

## Color, contrast and visual design

WCAG AA asks for a contrast ratio of at least 4.5 to 1 for normal text and 3 to 1 for large text and for interface components such as input borders and icons. Browser DevTools show the ratio when you inspect a color, and free checkers exist.

- Do not use color as the only signal. An error shown only in red fails for color-blind users, so add text or an icon.
- Support zoom to 200 percent and text resizing without losing content or function. Avoid fixed-height containers that clip text.
- Make the layout reflow for narrow screens without horizontal scrolling at a width equal to 320 CSS pixels.
- Respect the `prefers-reduced-motion` setting and avoid auto-playing animation that cannot be paused.
- Make touch targets large enough to tap. WCAG 2.2 sets a minimum target size.

## Images, audio and video

- Every meaningful image needs a text alternative in the `alt` attribute that conveys its purpose, not just its appearance. Purely decorative images get an empty `alt=""` so screen readers skip them.
- Charts and diagrams need a text summary or data table.
- Video needs captions, and often a transcript. Audio-only content needs a transcript.
- Do not start media with sound automatically.

## Forms

Forms are where accessibility failures cost businesses the most, since they block sign-ups and purchases.

- Every input needs a visible `<label>` connected with `for` and `id`, or wrapping the input. A placeholder is not a label, because it disappears once the user types.
- Mark required fields in text, and use `autocomplete` attributes for common fields such as name and email.
- Show errors next to the field in text, describe how to fix them and link them to the input with `aria-describedby`. Move focus to the first error or announce it in an `aria-live` region.
- Group related controls, such as radio buttons, with `<fieldset>` and `<legend>`.
- Do not rely on a CAPTCHA that has no alternative. WCAG 2.2 also asks that logins not depend on solving a cognitive test.

The same ideas apply to apps. See our notes on [mobile app accessibility](/blog/mobile-app-accessibility).

## How to test

Use several methods, since each finds different problems.

### Automated tools

axe DevTools, Lighthouse, WAVE and `eslint-plugin-jsx-a11y` catch things like missing alt text, low contrast and bad ARIA. They find only a portion of issues, so a passing score does not mean the site is accessible. Run them in your build pipeline so regressions fail early.

### Manual checks

- Keyboard-only walkthrough of key journeys.
- Zoom to 200 percent, and test narrow viewports.
- Turn off CSS and check the reading order.
- Check headings and landmarks with a browser extension.

### Screen readers

Test key flows with NVDA or JAWS on Windows, VoiceOver on macOS and iOS, and TalkBack on Android. You do not need to be fluent; you need to confirm that the page can be understood and completed.

### People with disabilities

Nothing replaces testing with real users who rely on assistive technology. Even a small round shows problems no tool will. Our [QA and testing service](/services/qa-testing) can include accessibility checks in a test plan.

## Making it part of the process

Retrofitting is more costly than building it in.

1. Choose a target, usually WCAG 2.2 AA.
2. Put contrast, focus states and target sizes into your design system.
3. Add accessibility acceptance criteria to tickets.
4. Use accessible component libraries as a base, and still test them in your own context.
5. Run automated checks in continuous integration.
6. Publish an accessibility statement and a way to report barriers.
7. Re-test after major releases. Our [UI and UX design service](/services/ui-ux-design) builds these checks into design from the start.

## Questions people ask

### Is web accessibility a legal requirement?

In many countries, laws and regulations require or are applied to accessible websites, especially for public bodies and certain private sectors. Rules vary by country and sector and change over time, so check with a lawyer for your situation.

### What is the difference between WCAG A, AA and AAA?

They are conformance levels. A is the minimum, AA is the usual target for legal and contract purposes, and AAA is the strictest and not required for whole sites because some criteria cannot be met for all content.

### Can an overlay or plugin make my site accessible?

Overlays cannot reliably fix underlying problems in markup, and many disability advocates and users find them unhelpful. The dependable route is to fix the code and design.

### Does accessibility help SEO?

They overlap. Semantic headings, descriptive links, alt text and clear structure help both people and search engines, though accessibility is not a ranking trick.

If you want help auditing or building an accessible site, Hicaso can help through [web development](/services/web-development).
