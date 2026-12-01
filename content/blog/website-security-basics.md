---
headline: Website security basics: the baseline protections every site needs
seoTitle: Website Security Basics: A Practical Baseline — Hicaso
description: A practical baseline for website security: HTTPS, security headers, updates, authentication, input handling, backups and monitoring.
category: web
date: 2027-06-04
keyword: website security
---

Website security starts with a short list of baseline protections: serve everything over HTTPS, keep software updated, protect logins, treat all input as untrusted, set security headers, back up your data and test the restore, and watch for problems. These steps address the everyday attacks, which are mostly automated and opportunistic, not targeted.

You do not need a security team to do them. You need a checklist and an owner. The sections below give the checklist in order of importance, with what to check in each.

## 1. Use HTTPS everywhere

HTTPS encrypts traffic between the visitor and your server, so passwords, forms and session cookies cannot be read or altered on the way.

- Get a certificate. Let's Encrypt issues free ones, and most hosts and CDNs set this up for you.
- Redirect all HTTP requests to HTTPS with a `301`.
- Enable HSTS (the `Strict-Transport-Security` header) so browsers refuse to connect over plain HTTP. Add it once you are sure every subdomain works over HTTPS.
- Set up automatic renewal, and monitor expiry. An expired certificate scares visitors away faster than most attacks.
- Fix mixed content, where an HTTPS page loads scripts or images over HTTP.

## 2. Keep software updated

Most hacked sites run something outdated. That includes the CMS, plugins, themes, frameworks, libraries and the server operating system.

1. List everything your site depends on, including packages in `package.json`, `composer.json` or `requirements.txt`.
2. Turn on automated alerts, such as Dependabot or similar tools, for known vulnerabilities.
3. Apply security updates promptly and test on a staging copy first when you can.
4. Remove plugins, themes and packages you do not use. Unused code is still attackable.
5. Retire abandoned dependencies, which will never get a patch.

If you run WordPress, plugin updates matter more than almost anything else. See [WordPress vs a custom website](/blog/wordpress-vs-custom-website). Regular updating is a core part of [website maintenance](/blog/website-maintenance), and our [maintenance and support service](/services/maintenance-support) covers it.

## 3. Protect logins

Accounts are the front door.

- Hash passwords with a slow, purpose-built algorithm such as Argon2id or bcrypt. Never store them in plain text or with a fast hash such as plain SHA-256.
- Require a sensible minimum length and check new passwords against lists of known breached passwords.
- Offer multi-factor authentication, and require it for admin accounts.
- Limit login attempts, and add delays or temporary lockouts after repeated failures.
- Use a unique, non-default admin URL and username only as a minor extra, not a substitute for the controls above.
- Give each person their own account with only the permissions they need.
- Remove accounts when people leave.

For the design choices in a custom app, see [web app authentication](/blog/web-app-authentication).

## 4. Treat all input as untrusted

Most web vulnerabilities come from trusting data that arrives from the browser.

### SQL injection

Never build SQL by joining strings with user input. Use parameterized queries or your ORM's query builder, so the database treats input as data.

### Cross-site scripting (XSS)

XSS happens when user-supplied text is inserted into a page as HTML and runs as script. Escape output by default. Modern frameworks such as React escape values automatically, but be careful with `dangerouslySetInnerHTML` or similar features, and sanitize any HTML you must allow.

### Cross-site request forgery (CSRF)

CSRF tricks a logged-in user's browser into sending an unwanted request. Defend with `SameSite` cookies and anti-CSRF tokens on state-changing requests.

### File uploads

Check file type and size on the server, store uploads outside the web root or in object storage, rename files, and never execute them.

### Validation

Validate on the server, always. Client-side checks improve user experience but do not protect anything.

## 5. Set security headers

HTTP response headers instruct browsers to apply extra protections.

| Header | What it does |
|---|---|
| `Content-Security-Policy` | Limits which sources can load scripts, styles and frames, reducing XSS impact |
| `Strict-Transport-Security` | Forces HTTPS |
| `X-Content-Type-Options: nosniff` | Stops browsers guessing file types |
| `Referrer-Policy` | Controls how much URL information is sent to other sites |
| `Permissions-Policy` | Restricts browser features such as camera and geolocation |
| `frame-ancestors` (in CSP) or `X-Frame-Options` | Blocks other sites from embedding yours in a frame, which prevents clickjacking |

A strict Content Security Policy is the most valuable and the hardest to get right, since inline scripts and third-party tools may break. Start in report-only mode, read the reports, then enforce. Mozilla's HTTP Observatory is a free scanner that grades your headers.

Cookies need flags too: `Secure` so they travel only over HTTPS, `HttpOnly` so scripts cannot read them and `SameSite` to limit cross-site sending.

## 6. Control access and secrets

- Keep API keys, database passwords and tokens out of your code repository. Use environment variables or a secrets manager, and rotate them if they leak.
- Run the database and admin tools on private networks, not open to the internet.
- Use the principle of least privilege: the web application's database user should not be able to drop tables or read unrelated data.
- Protect admin areas with MFA and, where practical, an IP allowlist or VPN.
- Turn off directory listings and remove test files, debug modes and default credentials from production.

## 7. Back up, and test the restore

Backups protect you from ransomware, bad deployments and accidental deletion.

1. Back up the database and uploaded files automatically, on a schedule that matches how much you can afford to lose.
2. Store copies away from the server, in a separate account or region.
3. Keep several generations, so a corrupted backup does not overwrite the only good one.
4. Test a restore on a regular schedule. An untested backup is a hope, not a plan.

## 8. Monitor and prepare

You cannot respond to what you do not see.

- Keep application and server logs, and watch for unusual patterns such as failed logins, error spikes and unexpected admin actions. See [monitoring and logging for web apps](/blog/monitoring-and-logging-web-apps).
- Use uptime monitoring and alerts.
- Consider a web application firewall, which filters malicious requests before they reach your app. Our guide to [web application firewall basics](/blog/web-application-firewall-basics) explains what it does and what it does not.
- Rate limit your API and forms to slow down bots and scrapers.
- Write a short incident plan: who gets called, how to take the site offline, how to rotate credentials, who to notify. If personal data is involved, check your legal duty to report breaches in your region.

## 9. Test it

- Run a vulnerability scan against your own site, and scan dependencies automatically.
- Review the OWASP Top 10, a widely used list of common web risks, against your application.
- For sites that handle payments or sensitive data, commission an independent penetration test before launch and after big changes. Our [QA and testing service](/services/qa-testing) is one place to start.

## A starting checklist

1. HTTPS with redirects and HSTS.
2. Automatic updates or alerts for all software.
3. Strong password storage, MFA for admins, login rate limits.
4. Parameterized queries, output escaping, CSRF protection.
5. Security headers and secure cookie flags.
6. Secrets outside the code, least-privilege access.
7. Offsite backups and a tested restore.
8. Logging, alerts and a written incident plan.

## Questions people ask

### What is the most common way websites get hacked?

Outdated software and weak or reused passwords are the usual causes, along with vulnerable plugins and exposed admin panels. Most attacks are automated scans looking for known flaws.

### Is HTTPS enough to make a website secure?

No. HTTPS protects data in transit only. It does nothing about SQL injection, weak passwords or vulnerable plugins, so you still need the other protections here.

### Do small websites need security?

Yes. Attackers scan the whole internet for weak targets, and small sites are often used to host spam or malware. The baseline above costs little and applies to every site.

### How often should I back up my website?

Match it to how much data you can afford to lose. A site with daily content changes needs at least daily backups, and a shop taking orders may need more frequent database backups. Test restores regularly.

If you want help hardening a site or setting up ongoing protection, Hicaso offers [maintenance and support](/services/maintenance-support) that covers updates, backups and monitoring.
