---
headline: Web app authentication: sessions or tokens, passkeys, MFA and which provider to use
seoTitle: Web App Authentication: Sessions, Tokens, Passkeys — Hicaso
description: How to choose between sessions and tokens, set password rules, add social login, passkeys and MFA, and decide between building auth and buying it.
category: web
date: 2027-06-16
keyword: web app authentication
---

For most web apps, the safest default is server-side sessions stored in a secure cookie, with passwords hashed using Argon2id or bcrypt, multi-factor authentication for sensitive accounts, and an established provider or library doing the heavy lifting. Tokens such as JWTs fit specific cases like APIs consumed by mobile apps or separate services, but they are not automatically more secure.

Authentication answers "who are you?". Authorization, a separate problem, answers "what may you do?". This guide covers the first, and touches the second where the two meet.

## Sessions or tokens

### Server-side sessions

After login, the server creates a session record and gives the browser a random session ID in a cookie. On each request, the server looks up the ID.

- **Pros:** Easy to revoke, since you delete the record. Simple mental model. Works well with cookies, which browsers handle for you.
- **Cons:** Needs a session store, such as Redis or a database, and shared access to it when you run several servers.

Set the cookie with `HttpOnly` so scripts cannot read it, `Secure` so it travels only over HTTPS and `SameSite=Lax` or `Strict` to reduce CSRF risk. Rotate the session ID at login to prevent session fixation.

### Token-based, such as JWT

A JSON Web Token is a signed set of claims that the client sends with each request, commonly in the `Authorization` header. The server verifies the signature and does not need a lookup.

- **Pros:** Stateless verification, good for APIs and for services that share a trust relationship. Natural for mobile apps and third-party clients.
- **Cons:** Hard to revoke before they expire. Anything stored in a token is readable by the client. If you keep tokens in `localStorage`, any XSS bug can steal them.

If you use tokens, keep access tokens short-lived, use refresh tokens that are stored securely and rotated, and prefer `HttpOnly` cookies over `localStorage` for browser apps.

### How to choose

| Situation | Reasonable choice |
|---|---|
| Server-rendered or single-page app on one domain | Server-side sessions in a cookie |
| Public API used by mobile apps and partners | Short-lived tokens with refresh |
| Several services behind one login | Central identity provider issuing tokens through OpenID Connect |

Do not pick tokens because they sound modern. Pick them because your architecture needs them. Our related guide on [mobile app authentication options](/blog/mobile-app-authentication-options) covers the mobile side.

## Passwords done properly

If you store passwords, the rules are strict.

1. **Hash, do not encrypt.** Use Argon2id, bcrypt or scrypt with a unique salt per password. Your library handles salting.
2. **Minimum length over complexity.** Current guidance, such as NIST's digital identity guidelines, favors longer passwords and screening against known-breached passwords, and discourages forced composition rules and periodic rotation.
3. **Allow paste and password managers.** Blocking paste harms security.
4. **Rate limit and watch for credential stuffing.** Attackers reuse passwords leaked from other sites. Limit attempts per account and per IP, and consider CAPTCHA or bot detection for suspicious bursts.
5. **Give neutral error messages** such as "email or password incorrect," so the form does not reveal which accounts exist.
6. **Secure reset flows.** Send a single-use, short-lived link. Do not email passwords. Invalidate sessions after a reset.

## Social and single sign-on

"Sign in with Google," Apple, Microsoft or GitHub uses OAuth 2.0 and OpenID Connect. The identity provider authenticates the user and your app receives proof.

- **Benefits:** Less friction for users and no password for you to store.
- **Cautions:** Use the authorization code flow with PKCE. Verify the `state` parameter and the ID token. Match accounts on a stable user ID from the provider, not email alone, to avoid account takeover from unverified emails.
- **Fallback:** Some users do not have, or do not want, a social account, so offer email sign-in or a magic link as well.

For business customers, enterprise single sign-on through SAML or OpenID Connect is often a sales requirement. It is easier to add if your user model separates identity from profile data from the start.

## Passkeys

Passkeys are a passwordless login method based on the WebAuthn standard. The user's device holds a private key, your server stores only the public key, and the user approves with a fingerprint, face scan or device PIN.

- They resist phishing, since the credential is bound to your domain.
- Nothing secret is stored on your server to leak.
- They sync across devices through the platform, such as Apple, Google or a password manager.

Support is broad across current browsers and operating systems, but check compatibility for your audience. A practical rollout adds passkeys as an option next to existing methods, then promotes them. Use a well-tested WebAuthn library or provider rather than implementing the protocol by hand.

## Multi-factor authentication

MFA adds a second proof. Choose factors by strength.

1. **Passkeys or hardware security keys.** Strongest and phishing resistant.
2. **Authenticator app codes (TOTP).** Good, widely supported.
3. **Push approvals.** Convenient, but watch for approval fatigue attacks.
4. **SMS codes.** Better than nothing, but weak against SIM swapping and interception, so avoid them for high-risk accounts when you can.

Provide recovery codes, so a lost phone does not lock users out permanently. Require MFA for admins and for actions such as changing an email or payout details.

## Build or buy

Authentication is easy to get subtly wrong, so think hard before building from scratch.

| Option | Examples | Fits when |
|---|---|---|
| Framework or library | Laravel's built-in auth, Auth.js, Passport, Devise | You want control, with a maintained base |
| Hosted identity service | Auth0, Clerk, Firebase Authentication, Supabase Auth, Amazon Cognito | You want speed, MFA and social login out of the box |
| Self-hosted identity server | Keycloak, Ory | You need data control and enterprise features |

Compare pricing models on the vendors' pages, since some charge by monthly active users and rates change. Also compare lock-in: can you export users and password hashes if you leave? Does the service support your login methods, custom claims and the compliance needs of your industry?

For a custom web product, our [web development](/services/web-development) and [SaaS development](/services/saas-development) services typically start from a maintained auth library or provider, and do not write cryptography by hand.

## Authorization and related pieces

- **Check permissions on the server for every request.** Hiding a button is not security.
- **Use roles, or finer permissions, and plan multi-tenant boundaries** from the start in SaaS. See [multi-tenant SaaS architecture](/blog/multi-tenant-saas-architecture).
- **Log security events,** such as logins, failures, password changes and MFA changes, and alert on unusual patterns.
- **Handle logout and revocation.** Provide a way to end all sessions for an account.
- **Re-authenticate for sensitive actions.**

The wider checklist, including headers and updates, is in [website security basics](/blog/website-security-basics).

## Questions people ask

### Are JWTs better than sessions?

Not in general. JWTs suit APIs and distributed services, but they are harder to revoke and easy to misuse. For a typical web app on one domain, cookie-based sessions are simpler and at least as safe.

### Where should I store a token in the browser?

An `HttpOnly`, `Secure`, `SameSite` cookie is the safer choice, because scripts cannot read it. Storing tokens in `localStorage` exposes them to any cross-site scripting flaw on your site.

### Should I add passkeys now?

If your users are on modern devices, adding passkeys as an optional login method is a reasonable step, since they reduce phishing and password resets. Keep another sign-in method available for users who cannot use them.

### Is it safe to build my own login system?

It is possible, but easy to get wrong. Use a maintained library or provider for hashing, sessions, resets and MFA, and add your own code only for the product-specific parts.

If you are planning a web product and want a team to design the login and permission model with you, talk to Hicaso about [SaaS development](/services/saas-development).
