---
headline: Web application firewall basics: what a WAF blocks, your options, and its limits
seoTitle: Web Application Firewall Basics for Teams — Hicaso
description: Understand what a web application firewall blocks, how managed and self-run WAFs differ, and which security work a WAF cannot do for your web app.
category: web
date: 2027-09-06
keyword: web application firewall
---

A web application firewall (WAF) sits in front of your web app and inspects incoming HTTP requests, blocking those that look malicious, such as SQL injection attempts, cross-site scripting payloads and floods of bot traffic. It protects at the edge so bad requests never reach your code.

A WAF is a useful layer, and it is not a substitute for secure code. It reduces noise and buys you time when a vulnerability is found, but it cannot fix a flaw in how your app handles permissions, data or business rules.

## How a WAF works

Every request passes through the WAF before it reaches your server. The WAF compares it with a set of rules and takes an action:

- **Allow** the request through.
- **Block** it and return an error.
- **Challenge** it, for example with a CAPTCHA or a browser check.
- **Log** it without blocking, which is how you test new rules safely.
- **Rate limit** it when one client sends too many requests.

Rules come from several sources. Providers maintain managed rule sets for common attacks. The OWASP Core Rule Set is a widely used open-source set of generic detection rules. You add your own rules for your app, such as "block everything to `/admin` unless it comes from the office network."

## What a WAF can block

A WAF is good at pattern-based and volume-based problems:

- **Injection attempts.** SQL injection and command injection patterns in query strings, form fields and headers.
- **Cross-site scripting (XSS).** Script tags and common payloads in user input.
- **Known exploit paths.** Requests aimed at specific vulnerabilities in popular software, such as an old WordPress plugin or a known framework flaw.
- **Bad bots and scrapers.** Automated clients that hit login pages, scrape content or probe for weaknesses.
- **Credential stuffing and brute force.** Rate limits on login and password reset endpoints slow down attackers trying stolen passwords.
- **Application-layer denial of service.** Floods of HTTP requests aimed at expensive pages.
- **Unwanted regions or networks.** Blocking traffic from countries or networks you have no business with, if that suits your situation.

The OWASP Top 10 is a good checklist of web risks, and the OWASP documentation explains each. A WAF helps with several, though not all.

## What a WAF does not replace

This is the part to read before you rely on one.

- **Broken access control.** If user A can open user B's invoice by changing a number in the URL, the request looks entirely normal. A WAF cannot know that the user should not see that record. Only your code can enforce it.
- **Business logic flaws.** A coupon that can be applied twenty times, or a refund flow that can be abused, uses legitimate requests.
- **Vulnerable dependencies.** An outdated library is a hole in your app. A WAF might block some known exploits, but updating the library is the real fix.
- **Insecure secrets and configuration.** Keys in a public repository, open storage buckets and default passwords are not traffic problems.
- **Weak authentication.** Use strong password handling, multi-factor authentication and sensible session settings.
- **Attacks that do not go through your WAF.** If your server's real address is exposed, attackers can bypass the WAF by going straight to it. Restrict the origin so it accepts traffic only from the WAF or CDN.

Think of the WAF as a guard at the gate, not a replacement for locked doors inside the building.

## Managed versus self-run

### Managed (cloud) WAFs

These run at the edge of a provider's network, often alongside a CDN. Examples include Cloudflare WAF, AWS WAF, Azure Web Application Firewall, Google Cloud Armor, Fastly, Akamai and Imperva.

**Pros.** Quick to turn on, often by pointing your DNS at the provider or attaching it to a load balancer. Rule sets are maintained for you. Absorbs large traffic floods. Little to operate.

**Cons.** Pricing is usually based on a mix of requests, rules and features, so read the current pricing page and estimate with your own traffic. Your traffic passes through a third party. Tuning is still needed, and a default setup can block real users.

**Good fit.** Most small and mid-size teams, especially those with no security staff.

### Self-run WAFs

You run the software yourself, for example ModSecurity with the OWASP Core Rule Set, or Coraza, which is a newer open-source engine compatible with those rules. These can run in a reverse proxy such as Nginx or in a Kubernetes ingress.

**Pros.** Full control over rules and data. No per-request provider fee. Works where you cannot send traffic to an outside provider.

**Cons.** You maintain the software, update rules and tune out false positives. It takes security knowledge, and it does not by itself absorb a large flood of traffic.

**Good fit.** Teams with strict data-handling rules, or with the skills to run it.

### Built into your hosting

Some hosting platforms include a basic WAF or firewall rules in their plans. They are a reasonable first step, but check which rules are included and whether you can customize them.

## How to roll one out safely

A WAF turned on in blocking mode on day one can lock out real customers. A safer path:

1. **Map your traffic.** Know your main routes, your API endpoints, your admin paths and any third parties that call you, such as payment or webhook providers. See [webhooks explained](/blog/webhooks-explained) for why those callers need to get through.
2. **Start in log-only mode.** Watch what the rules would have blocked for a week or two.
3. **Look for false positives.** Rich text editors, search fields, file uploads and API payloads containing code-like text often trigger rules. Add exceptions for those routes only.
4. **Switch to blocking** for rule groups you trust, one at a time.
5. **Add rate limits** on login, sign-up, password reset and search.
6. **Lock down the origin** so it accepts requests only from the WAF's network.
7. **Review logs regularly.** Rules age, and your app changes.
8. **Pair it with monitoring** so a spike in blocked requests, or a drop in real traffic after a rule change, is visible. See [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps).

## Other layers to pair with a WAF

- Keep the framework and dependencies up to date.
- Validate input on the server and use parameterized queries.
- Enforce access checks on every record, not just on page navigation.
- Set security headers such as Content-Security-Policy and Strict-Transport-Security.
- Use HTTPS everywhere.
- Store secrets outside the code, and rotate them.
- Run security testing before launch and after big changes. Our [QA and testing service](/services/qa-testing) page describes the kind of testing involved.

## Questions people ask

### Do I need a WAF for a small website?

Not always. A brochure site with no logins or forms carries less risk. An app with accounts, payments or an admin area gains from one, and many CDN plans make it easy to add.

### Does a WAF slow down my site?

A well-placed managed WAF adds very little time to each request, and when it sits with a CDN it can speed up your site by caching. A self-run WAF adds processing on your server, so test it under realistic load.

### Is a WAF the same as a network firewall?

No. A network firewall controls which ports and addresses can connect to a server. A WAF reads the content of HTTP requests and understands web attacks, so it works at a higher level.

### Can a WAF stop all hacking?

No. It lowers the risk from common attacks and bots. Flaws in your own logic, access control and dependencies need to be fixed in the code and the setup.

If you want a team to review your app's security setup and build safer web apps, see [Hicaso's web development service](/services/web-development) and get in touch.
