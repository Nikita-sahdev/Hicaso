---
headline: Website maintenance: what it covers and what to check regularly
seoTitle: Website Maintenance: What It Covers — Hicaso
description: What website maintenance includes: updates, backups, security, uptime, content and performance checks, with a schedule you can follow.
category: web
date: 2027-11-10
keyword: website maintenance
---

Website maintenance is the ongoing work that keeps a site secure, available, fast and accurate after launch. It covers software updates, backups, security monitoring, uptime checks, content fixes and performance reviews.

A site that is not maintained does not stay the same. Software ages, certificates expire, links break and content goes out of date, so small neglected jobs turn into outages.

## Software updates

Almost every site depends on code you did not write: a CMS such as WordPress, a framework such as Laravel or Next.js, plugins, themes and libraries. Their authors publish fixes, many of them for security problems.

What maintenance includes:

- Updating the CMS, plugins and themes, and the framework and package dependencies for custom sites.
- Updating the server operating system, runtime (PHP, Node.js, Python) and database when they approach end of life.
- Testing the update on a staging copy first, then deploying.
- Removing plugins and packages you no longer use. Unused code is still an attack surface.

For custom projects, a dependency audit command such as `npm audit` shows known issues in packages. Treat the output as a prompt to investigate, since not every finding is exploitable in your setup.

## Backups you have actually restored

A backup is only useful if you can restore it. A good setup has:

1. Automatic backups of the database and uploaded files.
2. Copies stored in a different place from the server, so one failure does not take both.
3. A retention period long enough to recover from a problem you notice late.
4. A restore test, done on a schedule, to prove the backup works and to learn how long recovery takes.

Hosting company backups can be a helpful second layer, but check how often they run and how long they are kept. Do not assume.

## Security checks

Security maintenance is mostly routine:

- Keep software patched, as above.
- Use strong, unique passwords and two-factor authentication for admin accounts, hosting, DNS and email.
- Review user accounts and remove people who left.
- Monitor for suspicious logins, unknown admin users and changed files.
- Make sure HTTPS works and the certificate renews. Many hosts renew certificates automatically, but verify that this is true for yours.
- Review security headers and a web application firewall if you use one.

For a deeper checklist, see [website security basics](/blog/website-security-basics).

## Uptime and error monitoring

You should learn about downtime from a monitor, not from a customer.

- Use an uptime monitor that checks your home page and key pages, such as checkout or login, from outside your network, and alerts a person.
- Collect server and application errors in a tool where someone reads them.
- Watch disk space, memory and database size, because full disks cause sudden failures.
- Track domain and certificate expiry dates. An expired domain or certificate takes the whole site offline.

For web apps, our guide to [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps) goes further.

## Performance reviews

Sites slow down as content grows, plugins are added and third-party scripts pile up. Once a month or quarter:

- Run your main templates through a performance test and compare with the last result.
- Review the Core Web Vitals report in Search Console. See [Core Web Vitals explained](/blog/core-web-vitals-explained).
- Check for oversized images added by editors.
- Review third-party scripts such as chat widgets and trackers, and remove those nobody uses.
- Look at slow database queries and cache hit rates if you run a dynamic site.

## Content and link checks

Maintenance is not only technical.

- Find and fix broken internal and external links.
- Update pricing, contact details, opening hours, team pages and legal pages when they change.
- Review forms: send a test message and confirm it reaches the right inbox and is not caught as spam.
- Revisit your top pages for outdated facts, and refresh them.
- Check your cookie notice and privacy policy match what the site really does. See [cookie consent and analytics](/blog/cookie-consent-and-analytics).

## A schedule to copy

| Frequency | Tasks |
|---|---|
| Continuous | Uptime monitoring, error alerts, automatic backups |
| Weekly | Review alerts, apply security updates, check form submissions |
| Monthly | Update plugins and dependencies on staging then production, review analytics and Search Console, scan for broken links |
| Quarterly | Restore test of a backup, performance review, user and permissions review, content review of top pages |
| Yearly | Domain, certificate and hosting renewals, runtime and framework upgrades, security review |

Adjust it to your site. A brochure site needs less than a store taking payments.

## What to put in a maintenance log

Whoever does the work, keep a simple written log. Each entry needs the date, what changed, who did it and how to undo it. When something breaks a week later, the log answers the first question anyone asks: what changed recently?

Include:

- Version numbers of the CMS, framework, plugins and runtime before and after an update.
- Backup runs and restore tests, with the result.
- Incidents, with the cause and the fix.
- Open risks you have chosen to accept for now, such as a plugin with no update available, so the decision is visible.

A log also helps when you change providers, because the next team can see the history instead of starting blind.

## Doing it yourself, or hiring

You can maintain a small site yourself if you are comfortable with updates and have a staging copy. Consider outside help when:

- The site takes payments or holds customer data.
- Nobody on your team is comfortable with servers or deployments.
- Downtime has a direct cost to the business.
- The site is custom-built and the original developers are not around.

If you hire, ask exactly what is included: which updates, how fast they respond to incidents, how backups are tested and what is reported to you each month. Our [maintenance and support service](/services/maintenance-support) is organized around those items, and our guide to [website maintenance cost](/blog/website-maintenance-cost) explains how the work is usually estimated.

## Questions people ask

### How often should a website be maintained?

Monitoring and backups should run all the time, security updates weekly, and fuller reviews monthly and quarterly. Sites that take payments or hold personal data need closer attention.

### What happens if I do not maintain my website?

Outdated software is a common route for attackers, certificates and domains can expire, and broken forms or links cost you leads. Problems usually appear suddenly, even though they built up slowly.

### Does a static site need maintenance?

Less, because there is no database or admin to attack, but it still needs dependency updates, hosting and domain renewals, link checks and content updates.

### Is hosting the same as maintenance?

No. Hosting provides the server. Maintenance is the work of updating, securing, monitoring and fixing what runs on it.

If you would rather hand this over, Hicaso can take it on through our [maintenance and support service](/services/maintenance-support).
