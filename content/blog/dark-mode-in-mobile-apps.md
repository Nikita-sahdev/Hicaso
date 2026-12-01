---
headline: Dark mode in mobile apps: color tokens, images, testing and user choice
seoTitle: Dark Mode in Mobile Apps: How to Do It Right — Hicaso
description: How to add dark mode to an iOS or Android app: semantic color tokens, images, elevation, testing and letting users pick their theme.
category: mobile
date: 2027-11-08
keyword: dark mode app
---

To support dark mode in a mobile app, define your colors by purpose (background, surface, primary text) instead of by value, give each purpose a light and a dark value, and let the app follow the system setting by default. Then fix images, shadows and third-party screens, and test every screen in both themes.

The code is the easy part. The real work is the design decisions behind it, and the habit of never writing a raw color value into a screen.

## What dark mode actually changes

Dark mode is not an inverted light mode. Inverting colors gives harsh contrast, muddy brand colors and photos that look like negatives. A proper dark theme is a second palette designed on purpose.

Things that change:

- **Backgrounds** become dark grey or near-black, not always pure black.
- **Text** becomes light, usually slightly softer than pure white to reduce glare.
- **Accent colors** often need a lighter or less saturated variant so they stay readable on dark surfaces.
- **Elevation** is expressed differently. In light mode, a shadow suggests a raised card. On a dark background shadows barely show, so raised surfaces are usually a slightly lighter shade instead.
- **Dividers and borders** need their own values, since a pale grey line looks too bright on dark.

## Use semantic color tokens

The single most useful decision is to stop using raw colors in components. Instead, define named tokens that describe a role.

| Token | Role | Light | Dark |
|---|---|---|---|
| `background` | Screen background | white-ish | dark grey |
| `surface` | Cards, sheets | slightly off-white | slightly lighter dark grey |
| `textPrimary` | Main text | near-black | near-white |
| `textSecondary` | Supporting text | mid grey | light grey |
| `accent` | Buttons, links | brand color | adjusted brand color |
| `danger` | Errors | red | adjusted red |

Components use `textPrimary`, never `#111111`. A theme object then supplies the right value for the active mode. When a designer changes the dark background, you edit one place.

Every platform has a native version of this idea:

- **iOS.** Color assets in the asset catalog can hold separate light and dark appearances, and system colors such as the label and background colors adapt automatically.
- **Android.** Resource qualifiers (`values` and `values-night`) let you define the same color name twice, and the DayNight themes in Material choose between them. Jetpack Compose and Material 3 use color schemes.
- **Flutter.** `MaterialApp` takes a `theme` and a `darkTheme`, and `themeMode` decides which is used.
- **React Native.** The `useColorScheme` hook and the `Appearance` API tell you the system setting. Most teams put tokens in a theme provider, so components read colors from context.

## Following the system, and letting the user choose

The default should be to follow the device setting, because that is what most users expect. Many people also have the device set to switch automatically at sunset.

Offer a manual choice when it is cheap to add, with three options: **System**, **Light** and **Dark**. Store it locally, apply it at app start, and make "System" the default value.

Two details matter here:

1. **Apply the saved theme before the first frame.** If the app flashes light and then switches to dark, it looks broken. Read the preference early, or show a neutral splash until it loads.
2. **Update live.** If the user changes the system theme while your app is open, the app should switch without a restart.

Native APIs help: iOS lets an app override the interface style per window, and Android's AppCompat has a default night mode setting.

## Images, icons and illustrations

This is where most dark mode bugs are found.

- **Icons.** Use single-color icons that take their color from a token. Vector icons and SF Symbols tint easily. Bitmap icons with baked-in colors will not.
- **Logos.** A dark logo on a dark background disappears. Provide a light variant, or a logo with a transparent background that works on both.
- **Photos.** Usually left as they are. Do not tint photos.
- **Illustrations.** Often need a second version, because white backgrounds and light skin or paper tones glow on dark screens. A common compromise is to design illustrations without a background rectangle so they sit on either theme.
- **Images with transparent backgrounds** and dark text, such as a chart exported as a PNG, become unreadable. Prefer drawing charts in code with theme colors.
- **Screenshots and marketing art** inside the app need review too.

## Things that are easy to miss

- **Status bar and navigation bar.** The text and icons in the system bars must switch between light and dark content so they stay visible.
- **Keyboard appearance.** Text inputs can request a dark keyboard when the theme is dark.
- **Web views and embedded content.** A web view shows its own page colors. If you control the content, support the `prefers-color-scheme` media query in its CSS, or inject styles.
- **Maps.** Map SDKs usually offer a dark style you have to turn on. See [maps and location in apps](/blog/maps-and-location-in-apps).
- **Third-party SDK screens.** Payment sheets, login screens and permission dialogs may or may not follow the theme. Check each one.
- **Splash and launch screens.** Both platforms let you set separate launch screen appearances for light and dark.
- **Push notification images** and email templates linked from the app.
- **Charts and data visualizations.** Pick colors with enough contrast on both backgrounds, and do not rely on color alone.

## Contrast and accessibility

Dark mode does not excuse low contrast. Light grey text on dark grey can fail the same contrast checks as the reverse. Check text and key components in both themes against WCAG's contrast criteria, as covered in our guide to [mobile app accessibility](/blog/mobile-app-accessibility).

Pure white text on pure black can also vibrate for some readers, which is why many dark themes use off-white on very dark grey. On OLED screens, true black can save some battery and looks clean, but it can cause smearing when scrolling, so it is a design choice rather than a rule.

## How to test dark mode

1. **Switch the device theme** and walk through every screen. Do it again with the app already running.
2. **Run through each state**, not just the happy path: empty, loading, error, disabled, selected, pressed.
3. **Use screenshot tests** if you have them, one set per theme, so regressions are caught in review.
4. **Test on real devices.** Colors look different on a phone panel than on a calm design monitor.
5. **Check large text and dark mode together**, since layout issues stack.
6. **Search the codebase for raw colors.** Any hard-coded hex value in a component is a future bug. A lint rule can enforce this.

Our [QA testing](/services/qa-testing) approach treats theme as one more dimension in the test matrix.

## How much work is it?

It depends mostly on when you start. If the app already uses a design system with tokens, adding a dark palette is a small task. If colors are scattered through hundreds of files, you first have to centralize them, which is the larger cost. For a new build, it is a small addition to the design and development plan, so decide early. For an existing app, a quick audit that counts hard-coded colors and custom images gives a realistic estimate.

## Questions people ask

### Is dark mode worth adding to my app?

Many users switch their device to dark and expect apps to follow. It is rarely the top priority for a first release, but it is much cheaper to build in from the start than to add later.

### Should my app follow the system setting or have its own toggle?

Follow the system by default, and add an optional System, Light, Dark choice in settings. That respects the device and still gives control to people who want something different in your app.

### Does dark mode save battery?

On OLED screens, dark pixels use less power, so it can help somewhat. The effect depends on the screen type and how dark the content is, so treat it as a minor benefit and not the reason to build it.

### How do I handle dark mode in a cross-platform app?

Define tokens once in a theme object and read them everywhere. Both React Native and Flutter give you the system setting and a way to switch themes at runtime, so one palette serves both platforms.

If you want help building a themeable design system and the app on top of it, see [Hicaso's UI/UX design service](/services/ui-ux-design).
