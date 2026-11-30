---
headline: Web app internationalization: getting a web app ready for other languages
seoTitle: Web App Internationalization (i18n) Guide — Hicaso
description: How to prepare a web app for other languages and regions: translatable strings, dates, numbers, plurals, right-to-left layouts and testing.
category: web
date: 2027-12-08
keyword: internationalization
---

Internationalization, often shortened to i18n, means building your web app so it can support any language or region without changing code. You move text out of the code into translation files, format dates and numbers by locale, and make layouts that cope with longer text and right-to-left scripts.

Doing it early is far cheaper than retrofitting. Localization, the act of translating and adapting for a specific market, then becomes mostly content work.

## Internationalization vs localization

- **Internationalization (i18n)** is the engineering: code and design that can be adapted.
- **Localization (l10n)** is the adaptation for one locale: translated text, local formats, perhaps different images or legal pages.

A locale combines language and region, written as a tag such as `en-US`, `en-GB`, `hi-IN` or `de-DE`. Language alone is not enough: American and British English differ in spelling, and `en-IN` formats numbers with a different digit grouping.

## 1. Stop hard-coding strings

Every user-visible string in your code is a future problem. The fix is a message catalog: a file per language with keys and translated values.

```json
{
  "cart.title": "Your cart",
  "cart.empty": "Your cart is empty"
}
```

Code refers to the key, and a library picks the right file for the user's locale. For React and Next.js projects, libraries such as `react-i18next` and `next-intl` do this, and similar tools exist for Vue, Angular and server-rendered frameworks. Use your framework's documentation to choose one that fits your routing and rendering model.

Rules that save pain:

- Never build sentences by joining fragments. Word order differs between languages, so use one message with placeholders.
- Give translators context, such as a short note on where the text appears. "Book" could be a noun or a verb.
- Keep keys stable, and avoid using the English text itself as a key if copy changes often.
- Include text inside images, alt text, form errors, emails, PDF invoices and push notifications in the scope.

## 2. Handle plurals and variables properly

English has two plural forms, but other languages have more: some have one form for everything, others have several. Do not write `count === 1 ? "item" : "items"`.

Use a message format that supports plural rules, such as ICU MessageFormat, which many i18n libraries use:

```
{count, plural, one {# item} other {# items}}
```

The runtime applies the correct rule for each language, based on the Unicode CLDR data. The same approach handles gender and select cases. Translators edit the full message, so grammar stays correct.

## 3. Format dates, times, numbers and currency by locale

The browser's built-in `Intl` API handles most of this, with no extra library:

```js
new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(1234.5);
new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date());
new Intl.RelativeTimeFormat('es', { numeric: 'auto' }).format(-1, 'day');
```

Points to get right:

- **Store dates in UTC** and convert to the user's time zone for display.
- **Currency is not the same as locale.** A German user may still pay in US dollars. Keep currency in your data, and use the locale only for formatting.
- **Don't parse formatted numbers.** `1.234,5` means different things in different places. Keep raw numbers in your data and format at the edge.
- **Sorting and searching** differ by language. Use `Intl.Collator` or the database's collation settings, not plain string comparison.
- **First day of the week, calendars and units** vary. Let the platform handle them.

## 4. Design for text expansion

Translated text is often longer than English, and sometimes shorter. A button that fits "Save" may break with a longer word in another language.

- Let buttons, labels and menus grow, with flexible layouts rather than fixed widths.
- Avoid truncating critical text.
- Test with pseudo-localization: a build that replaces text with longer, accented lookalikes, so you can see overflow and missing strings before any translation exists.
- Allow multi-line headings and tabs that wrap or scroll.

## 5. Support right-to-left languages

Arabic, Hebrew, Persian and Urdu are written right to left. Supporting them is more than flipping text.

- Set `dir="rtl"` and the correct `lang` attribute on the `html` element for those locales.
- Use **CSS logical properties** instead of left and right: `margin-inline-start`, `padding-inline-end`, `inset-inline-start`, and `text-align: start`. They flip automatically with direction.
- Mirror directional icons such as arrows and "back," but not logos, media controls or icons that represent real-world objects.
- Check mixed content: numbers, brand names and English words inside RTL text follow the Unicode bidirectional algorithm. Test real sentences.
- Test forms, tables and charts, since their alignment often needs adjustment.

If you use a CSS framework, check how it handles RTL or logical properties before you pick it.

## 6. Pick a URL and detection strategy

Search engines and users both need clear signals.

1. **URL structure.** Common choices are a path prefix (`/de/`), a subdomain, or a country domain. A path prefix is simplest to run for most apps.
2. **Language detection.** Read the `Accept-Language` header on the first visit to suggest a language, but let the user switch and remember the choice. Do not force a redirect based on IP location, which is often wrong.
3. **SEO tags.** For public pages, add `hreflang` annotations linking each language version, and a `lang` attribute on each page. Translate titles and descriptions too.
4. **Fallbacks.** Decide what happens when a translation is missing, and show the fallback language rather than a raw key.

For Next.js specifics, the framework's own docs describe routing options for internationalization, which differ between versions, so check the version you run. Our [Next.js page](/technologies/nextjs) and [React page](/technologies/react) describe how we work with both.

## 7. Treat translations as a workflow

Code is the easy part. A translation process needs:

- A way to export new strings and import finished translations, often through a translation management tool.
- Review by a native speaker who knows your product.
- A rule that a feature is not done until its strings exist in the source language catalog.
- Continuous checks that find missing keys, unused keys and broken placeholders in CI.
- Time in the schedule for translations to arrive before a release.

Machine translation can give a fast first draft, but review it for tone and terms, especially for legal, medical or financial text.

## 8. Check the parts people forget

- Emails, SMS and push notifications.
- Error messages from the server. Return error codes and let the client translate them.
- Legal pages, tax and address formats. Address forms differ widely by country, so don't require a state or a postal code format that does not exist locally.
- Names: do not assume a first and last name split.
- Payment methods, which vary by market.
- Fonts that support the scripts you serve, such as Devanagari, Arabic or CJK characters.
- Search, if it needs to match accented or non-Latin text.

When your app is a product for several markets, plan this from the start of the [SaaS development](/services/saas-development) or [web development](/services/web-development) work.

## Questions people ask

### When should I add internationalization?

Before you have many screens. Moving strings out of code and using locale-aware formatting from day one costs little. Retrofitting a large app means touching every screen.

### Which i18n library should I use?

The one that matches your framework and rendering model, with support for ICU plurals and server rendering if you need them. Check its maintenance status and documentation before adopting it.

### Do I need to translate everything at launch?

No. Launch with the languages where you have users or a clear plan, but make the code ready for more. A missing translation should fall back gracefully.

### How do I test right-to-left layouts?

Switch `dir` to `rtl` in your browser's developer tools, then walk through each screen. Have a native reader check the final result.

If you are planning a multilingual product and want help structuring it, Hicaso can work with you through our [web development service](/services/web-development).
