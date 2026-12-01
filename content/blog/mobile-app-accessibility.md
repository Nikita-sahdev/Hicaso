---
headline: Mobile app accessibility: screen readers, text size, contrast and touch targets
seoTitle: Mobile App Accessibility Guide — Hicaso
description: A practical guide to mobile app accessibility on iOS and Android: screen readers, large text, contrast, touch targets and how to test them.
category: mobile
date: 2027-10-29
keyword: mobile app accessibility
---

Mobile app accessibility means people can use your app with a screen reader, larger text, high contrast, a switch device, voice control or just one hand and a cracked screen. In practice it comes down to labeling controls, scaling text, keeping contrast and touch targets adequate, and testing with the tools built into iOS and Android.

Most of this is cheap if you plan it at design time and expensive to retrofit. It also overlaps with ordinary good usability, so the work rarely goes to waste.

## Why it matters for a product team

Accessibility is partly about the people who rely on assistive technology every day, and partly about everyone else: someone using the app in bright sun, with a broken wrist, or with tired eyes. It is also increasingly a legal and procurement topic. Depending on your market and customers, rules such as the Americans with Disabilities Act in the US or the European Accessibility Act in the EU may apply to your product. Whether they apply to you is a question for a lawyer, not a blog post. What you can do as a product lead is build the basics in from the start.

The reference most teams use is the Web Content Accessibility Guidelines (WCAG). They were written for the web, but their principles, and many of their success criteria, apply to mobile apps as well. Our post on [web accessibility and WCAG basics](/blog/web-accessibility-wcag-basics) explains the structure.

## Screen readers: VoiceOver and TalkBack

VoiceOver on iOS and TalkBack on Android read out the screen and let people move through it with gestures. They only work well if your app tells them what each element is.

For every interactive element, make sure it has:

- **A label.** What it is called, such as "Add to cart", not "button 3" or an icon filename.
- **A role.** Button, link, header, image, text field, switch.
- **A state.** Selected, disabled, expanded, checked.
- **A sensible reading order.** Usually top to bottom, left to right, matching the visual layout.

Native iOS and Android controls do most of this for you. The trouble starts with custom views and icon-only buttons.

In React Native, the main props are `accessible`, `accessibilityLabel`, `accessibilityRole`, `accessibilityState` and `accessibilityHint`. In Flutter, the `Semantics` widget and the `semanticsLabel` options on common widgets do the same job. In SwiftUI you use accessibility modifiers such as `accessibilityLabel`, and in Jetpack Compose you use `semantics` and `contentDescription`.

A few rules save a lot of trouble:

- **Decorative images should be hidden** from the screen reader so it does not announce noise.
- **Images that carry meaning need a description**, such as a chart or a product photo.
- **Group related text.** A card with a title, price and rating should usually read as one item, not four.
- **Announce changes.** When a toast, error or loading state appears, tell the screen reader. Both platforms have an announcement API.
- **Keep focus where the user expects it.** After closing a modal, return focus to the control that opened it.

## Text size and layout

Both platforms let users increase text size in system settings. iOS calls its system Dynamic Type, and Android scales text set in `sp` units with the user's font-size setting. Apps that ignore this are some of the most common accessibility complaints.

- **Use scalable text styles** instead of fixed pixel sizes.
- **Let layouts grow.** Do not give a button or card a fixed height that clips larger text. Use wrapping, minimum heights and scrolling.
- **Test at the largest setting.** Text that gets cut off, overlaps or pushes a button off screen is a bug.
- **Do not stop scaling to protect the layout.** Disabling font scaling hides the problem and shuts out the people who need it.

React Native scales text by default and has props such as `allowFontScaling` and `maxFontSizeMultiplier` if you need to cap it in a few tight places. Flutter respects the system text scale through `MediaQuery`. Plan for it in the design file, not just in code.

## Color and contrast

Contrast is the difference in brightness between text and its background. WCAG sets minimum contrast ratios for text and for interface components, and free tools can calculate the ratio for any pair of colors. Check them against the current WCAG success criteria rather than relying on memory.

Practical points:

- **Check your brand colors early.** Light grey text on white and white text on a pale accent are the usual offenders.
- **Never rely on color alone.** An error shown only in red is invisible to some people. Add an icon, text or a pattern.
- **Check both themes.** If you ship dark mode, each theme needs its own contrast check. See [dark mode in mobile apps](/blog/dark-mode-in-mobile-apps).
- **Respect system settings.** iOS offers options such as Increase Contrast and Reduce Transparency, and Android offers high-contrast text and color correction.

## Touch targets and gestures

Small targets are hard for people with limited dexterity and for everyone on a moving bus.

- Apple's Human Interface Guidelines recommend a minimum tappable area of 44 by 44 points.
- Android's accessibility guidance recommends at least 48 by 48 dp.
- The visible icon can be smaller than the target. Add padding or a larger hit area.
- Leave space between adjacent targets so a tap does not land on the wrong one.

For gestures, offer an alternative to anything that needs a precise swipe, drag, pinch or long press. If swiping a row deletes it, provide a visible button or a custom accessibility action too. Do not make time-limited interactions the only route, and avoid motion that cannot be turned off. Both platforms expose a "reduce motion" setting that your animations should respect.

## Forms, errors and feedback

Forms are where apps most often lose people.

1. **Label every field** with visible text, not just a placeholder that disappears.
2. **Use the right keyboard type** and autofill hints for emails, phone numbers and one-time codes.
3. **Put the error next to the field**, say what is wrong and how to fix it, and make the screen reader read it.
4. **Do not clear the form** when validation fails.
5. **Confirm success** in text, not only with a color flash.

## How to test accessibility

Automated checks catch only some problems, so combine three kinds of testing.

1. **Automated scans.** Android has the Accessibility Scanner app and accessibility checks you can enable in Espresso tests. iOS has the Accessibility Inspector in Xcode and an accessibility audit API for UI tests.
2. **Manual testing with a screen reader.** Turn on VoiceOver or TalkBack, close your eyes or turn the screen off, and try to complete the main flow: sign up, find something, pay. This is the single most revealing test.
3. **Settings sweep.** Run the app with the largest text size, bold text, reduce motion, high contrast and dark mode switched on.

Whenever possible, test with people who use assistive technology daily, because they will notice things a developer will not. Add the checks to your regular [QA testing](/services/qa-testing) so a new release does not undo the work, and design with these constraints from the start, as described in our [UI/UX design service](/services/ui-ux-design).

## Where to start if you have an existing app

You do not have to fix everything at once.

1. Pick the three most important flows, such as onboarding, search and checkout.
2. Walk them with a screen reader and at the largest text size, and write down every failure.
3. Fix the blockers first: unlabeled buttons, clipped text, unreachable controls.
4. Add accessibility checks to your pull request and release checklists.
5. Review new designs for contrast and target size before they reach developers.

## Questions people ask

### Is mobile app accessibility a legal requirement?

It depends on where you operate, who your customers are and what kind of organization you are. Some laws and public-sector contracts reference WCAG or similar standards. Ask a lawyer about your specific case, and treat the guidelines as the practical baseline either way.

### What is the difference between VoiceOver and TalkBack?

VoiceOver is the built-in screen reader on iOS, and TalkBack is the screen reader on Android. Both read the screen aloud and let people navigate by gesture, and both depend on the labels and roles your app provides.

### Do cross-platform frameworks support accessibility?

Yes. React Native and Flutter both map your accessibility properties to the native VoiceOver and TalkBack systems. You still need to set labels, roles and states, and test on real devices with each screen reader.

### How much does accessibility add to a project?

It is a modest share of the work when built in from the start, and a larger one when added to a finished app, because layouts and components may need rework. The exact amount depends on your design system and how custom your controls are.

If you want a team to build an accessible app with you, see [our mobile app development service](/services/mobile-app-development) and tell Hicaso what you are making.
