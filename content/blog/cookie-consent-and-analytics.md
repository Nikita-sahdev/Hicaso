---
headline: Cookie consent and analytics: what the rules ask and how to set it up
seoTitle: Cookie Consent and Analytics: Setup Guide — Hicaso
description: What cookie consent rules ask in the EU, UK and India, and how to load analytics tags only after a visitor agrees, with Consent Mode explained.
category: web
date: 2027-11-19
keyword: cookie consent
---

If your site uses analytics or advertising cookies and has visitors in the EU or UK, you generally need to ask for consent before those tags run, and to make refusing as easy as accepting. In India, the Digital Personal Data Protection Act points the same way for personal data, though it does not describe cookie banners in the same detail.

This guide explains the principles, then the technical setup. It is general information, not legal advice, so have a lawyer check your final wording for the markets you serve.

## What the rules ask

### EU and EEA

Two laws apply together. The ePrivacy Directive, implemented in each member state, requires consent before storing or reading information on a user's device, such as a cookie, unless it is strictly necessary for a service the user asked for. The GDPR sets the standard for what consent means: freely given, specific, informed and unambiguous, with a clear action from the user.

In practice that means:

- No analytics or advertising cookies before the visitor agrees.
- No pre-ticked boxes, and no treating scrolling or continued browsing as consent.
- Rejecting must be about as easy as accepting.
- The visitor can change their mind later, as easily as they agreed.
- You can show that consent was given and what they agreed to.

### United Kingdom

The UK has similar rules through the Privacy and Electronic Communications Regulations and the UK GDPR. The regulator, the Information Commissioner's Office, publishes guidance on cookies. Check its current position on analytics cookies, since the law around exemptions has been under review.

### India

The Digital Personal Data Protection Act, 2023 requires a valid, informed and specific consent for processing personal data in many cases, along with notice of what is collected and why, and a way to withdraw consent. Rules under the Act are being phased in, so check the current status and any official guidance. If you serve visitors in the EU or UK as well, follow the stricter rules for those visitors.

## Which cookies need consent

Sort what your site stores into groups:

| Group | Examples | Consent needed? |
|---|---|---|
| Strictly necessary | Session cookie, shopping cart, security token, load balancer | Generally no |
| Preferences | Language or region choice | Often yes, unless the user explicitly asked for it and it is needed for the service |
| Analytics | Google Analytics, session recording | Generally yes in the EU and UK |
| Advertising | Ad pixels, retargeting | Yes |

Cookie rules also cover similar technologies such as local storage and tracking pixels. Run a scan of your live site, or open the browser's developer tools and look at Application, then Cookies and Local Storage, to list what is actually set. You may be surprised by what third-party embeds add, such as video players and chat widgets.

## What a good consent banner does

- Appears on first visit and offers Accept, Reject and a way to choose categories.
- Does not use dark patterns: no tiny reject link, no colors that push people to accept.
- Names the purposes in plain language and links to a cookie policy listing the tags.
- Stores the choice, along with a time and version of the banner text.
- Offers a link in the footer to reopen settings.
- Does not block the whole page on mobile.

You can build the banner yourself or use a consent management platform (CMP). A CMP gives you category management, logging and updates when rules change, but adds a script and a cost. For a small site with few tags, a simple self-built banner can be enough if it is correct.

## Loading tags only after consent

This is the technical heart of it. The failure to avoid is a banner that looks right while your analytics script has already fired.

1. **Do not hard-code the analytics snippet.** Load it only after the visitor accepts the relevant category.
2. **Use your tag manager's consent features.** In Google Tag Manager, tags can be set to require consent types, and triggers can fire after a consent update.
3. **Test it.** Open the site in a private window, reject all, and check the Network tab. Requests to analytics or ad domains should not appear.
4. **Re-check after each change.** New plugins and embeds often add trackers.

In a framework like [Next.js](/technologies/nextjs), render the analytics component only when the stored consent allows it, and read that state on the client.

## Google Consent Mode

If you use Google Analytics or Google Ads, Consent Mode lets your tags adapt to the visitor's choice. You set a default state before any Google tags load, then update it when the visitor decides. The consent types include `analytics_storage`, `ad_storage`, `ad_user_data` and `ad_personalization`.

A default of denied, followed by an update on acceptance, looks like this:

```js
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }

gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});

// Later, when the visitor accepts analytics:
gtag('consent', 'update', { analytics_storage: 'granted' });
```

The default must run before the Google tag loads. Check Google's current Consent Mode documentation for how its modes work, how modeled data is handled, and any regional requirements, since these have changed over time. Consent Mode does not replace a lawful consent flow; it only passes your visitor's choice to Google's tags.

## Analytics without cookies

If you want to reduce what needs consent, you can choose analytics tools designed to work without cookies or personal identifiers. Whether such a tool still needs consent depends on how it works and on the regulator's view in each country, so read the vendor's documentation and take advice. Even then, a privacy policy that says what you collect is still needed.

## A practical setup

1. List every cookie, tag and embed on the site.
2. Classify each as necessary, preferences, analytics or advertising.
3. Choose a banner or CMP that offers real reject and category choices.
4. Set default consent to denied, and load tags only after consent.
5. Write a cookie policy that lists the tags and links to your privacy policy.
6. Test in a clean browser profile with each choice.
7. Review every few months, and after every new third-party script.

For the analytics side after consent, see [how to set up GA4 for a business website](/blog/ga4-setup-for-a-business-website). On a store, add consent to your [launch checklist](/blog/online-store-launch-checklist).

## Questions people ask

### Do I need a cookie banner if I only use Google Analytics?

If you have visitors in the EU or UK, generally yes, because analytics cookies are not strictly necessary. Check your regulator's guidance, and if you use a cookieless tool, check whether it avoids consent requirements.

### Is "by continuing to browse, you accept cookies" valid?

Not under the GDPR standard. Consent needs a clear affirmative action, and continued browsing or scrolling does not count.

### Does the banner need to appear for visitors outside the EU?

Not always by law, but many sites show it to everyone because it is simpler than detecting location. If you geo-target, make sure the detection is reliable.

### Can I use Google Analytics without consent mode?

Yes, but you must still obtain consent where it is required and stop the tags from running before then. Consent Mode is a way to connect that choice to Google's tags, not a legal requirement itself.

If you want your site's consent and tracking set up properly, Hicaso can do it as part of our [web development service](/services/web-development).
