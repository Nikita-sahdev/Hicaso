---
headline: Application monitoring for web apps: what to track, which logs to keep, which alerts matter
seoTitle: Application Monitoring for Web Apps — Hicaso
description: Learn what to monitor in a web app, which logs are worth keeping, and how to set alerts that tell you about real problems without waking you for noise.
category: web
date: 2027-08-27
keyword: application monitoring
---

Application monitoring means watching your web app while it runs, so you find out about problems before your customers tell you. The useful basics are four: is it up, is it fast enough, is it throwing errors, and is the business flow that earns money still working. Logs let you find out why, and alerts tell the right person when something needs action.

You can set up a solid baseline in an afternoon. The harder part is deciding what not to alert on, so that alerts stay worth reading.

## Monitoring, logging and alerting are different jobs

- **Monitoring** collects numbers over time: response times, error counts, CPU, memory, queue length.
- **Logging** records individual events: a request came in, a payment failed, a user logged in.
- **Alerting** turns a bad number or a pattern in the logs into a message to a person.

You need all three, and each answers a different question. Monitoring says something is wrong. Logs say what happened. Alerts decide who finds out and when.

## What to monitor

### 1. Availability

Is the site reachable from outside? An uptime check, from a service such as UptimeRobot, Better Stack, Pingdom or your cloud provider's own checks, requests a URL every minute or so from several locations and tells you when it fails. Point it at a health endpoint that also touches the database, not only at the home page, so a dead database does not hide behind a cached page.

### 2. Errors

Track unhandled exceptions with an error-tracking service such as Sentry, Rollbar, Bugsnag or an open-source equivalent. They group repeated errors, show the stack trace and the user's steps, and tell you which release introduced the problem. Connect them to your release process so each error is tied to a version. See [CI/CD for small teams](/blog/ci-cd-for-small-teams).

Watch the rate of server errors (HTTP `5xx` responses) as well. A single exception can be an odd case, while a rising error rate means something broke.

### 3. Performance

Measure the speed users actually feel:

- **Server response time**, as typical and slow cases. Averages hide problems, so look at the slowest slice of requests, such as the 95th percentile.
- **Slow database queries.** Most database engines can log queries slower than a threshold you choose.
- **Front-end metrics.** Google's Core Web Vitals (Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift) measure loading, responsiveness and visual stability. Google's documentation on web.dev explains each and the thresholds.

### 4. Infrastructure

CPU, memory, disk space and network on your servers or containers. Disk full and memory exhaustion are the classic quiet causes of outages. If you use a managed platform, many of these are handled for you, but you still watch the app's own numbers.

### 5. Background work

Queues and scheduled jobs fail silently. Monitor queue length, the age of the oldest waiting job, and failed job counts. For scheduled tasks, use a "dead man's switch" check, where the job pings a monitoring URL when it finishes, and you get an alert if the ping does not arrive. This also catches webhook processing that has stopped. See [webhooks explained](/blog/webhooks-explained).

### 6. Business flows

The most valuable checks are tied to what your company needs to work. Sign-ups per hour, successful checkouts, invoices sent, and API calls to a payment provider. A sudden drop to zero in any of these is an incident even if the servers look healthy. A synthetic test that logs in and completes a key flow every few minutes is worth the setup.

## Logs worth keeping

Good logs make incidents short. Bad logs are noise that costs storage.

**Log these:**

- Each request: method, path, status code, duration and a request ID.
- Authentication events: logins, failures, password resets, permission changes.
- Business events: order created, payment confirmed, refund issued, with the record's ID.
- Errors, with the stack trace and the request ID.
- Calls to outside services, with status and duration.
- Deploys and configuration changes.

**Never log:**

- Passwords, tokens, API keys and session cookies.
- Full card numbers or other payment details.
- Health or other sensitive personal data, unless you have a clear need and protection for it.

Review privacy rules that apply to you, such as GDPR in Europe, and set a retention period instead of keeping everything forever.

### Make logs searchable

- **Use structured logs.** Write JSON lines with consistent field names rather than free text, so you can filter by `user_id` or `status`.
- **Add a request ID** to every log line for a request, so you can follow one request across services.
- **Use levels.** `error` for failures that need attention, `warn` for odd but handled situations, `info` for normal events, and `debug` only when needed.
- **Send logs to one place.** Services such as Grafana Loki, Datadog, the Elastic stack, Better Stack or your cloud's log service let you search across servers. Writing to standard output and letting the platform collect it is the simplest start.

## Alerts that matter

An alert should mean "a person needs to do something now." If it does not, it is a report, and it belongs on a dashboard.

Good first alerts:

1. **Site down** from two locations, for more than a couple of minutes.
2. **Error rate** above your normal level for several minutes.
3. **Response time** much slower than usual for several minutes.
4. **Disk space** running low, with enough warning to fix it in working hours.
5. **Queue or job failure**, including a missed scheduled job.
6. **Business flow drop**, such as no successful checkouts in a period when you normally have some.
7. **Certificate or domain expiry** coming up within a few weeks.

Rules to keep alerts useful:

- **Alert on symptoms users feel**, not every internal cause. CPU at a high level for a minute is not an incident if the site is fine.
- **Require a duration** so a brief blip does not page anyone.
- **Route by severity.** Urgent issues go to a phone via your on-call tool or a messaging app. Lower-priority items go to a chat channel or email.
- **Include a next step.** A link to the dashboard or runbook in the alert saves time at 3 a.m.
- **Review monthly.** Delete or tune every alert that fired and led to no action.

## A starter setup for a small team

You can cover the basics without much spend:

1. An uptime check against a health endpoint.
2. An error-tracking service connected to your deploys.
3. Structured logs written to standard output and collected by your host or a log service.
4. Dashboards for request rate, error rate and response time.
5. A handful of the alerts above, sent to a team channel, with one or two sent to someone's phone.
6. A short incident note after every outage: what happened, how you found out, and what changes.

Check each provider's pricing page for current limits and free tiers, since they change. Many tools have free plans that suit a small app, and you can upgrade when volume grows.

Monitoring also depends on where you host. Managed platforms provide some built-in dashboards, while a self-run server needs more of this set up by you. Our [web app hosting options](/blog/web-app-hosting-options) post covers how those differ.

## Questions people ask

### What is the difference between monitoring and observability?

Monitoring checks for problems you already know to look for. Observability is the ability to ask new questions about your system using its logs, metrics and traces, including problems you did not predict. In practice, good monitoring and well-structured logs get a small team most of the way.

### What should I monitor first?

Start with uptime and error tracking, since they catch the most common failures with the least setup. Then add response time and a check on your most important business flow.

### How long should I keep logs?

Long enough to investigate incidents and meet any legal or contractual needs, and no longer. Many teams keep detailed logs for a few weeks and summaries or audit events longer. Check the rules that apply to your industry.

### Do I need distributed tracing?

Not for a single app with one database. Tracing helps when a request passes through many services and you need to see where the time goes. Add it when that becomes a real problem.

If you want a team to set up monitoring, deploys and support for your app, see [Hicaso's maintenance and support service](/services/maintenance-support) and get in touch.
