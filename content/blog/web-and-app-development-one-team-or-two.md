---
headline: Web and app development: one team or two, shared backend and shared code
seoTitle: Web and App Development: One Team or Two? — Hicaso
description: Building a web app and a mobile app? Compare one team versus two, how to share a backend and which code you can reuse across both products.
category: web
date: 2028-02-21
keyword: web and app development
---

For web and app development, the best setup for most early products is one backend, one API and one product owner, with web and mobile built by people who talk daily. Whether that is one team or two matters less than whether they share the same API, the same design language and the same priorities. Two teams that never meet will build two different products.

This post walks through the team options, what to share and what not to, and how to decide based on your stage and budget.

## Start by asking whether you need both

Many products do not need a web app and a native mobile app on day one. Ask first:

- **Where do your users work?** A field-service tool lives on phones. A back-office tool lives on a desktop browser.
- **Do you need device features?** Push notifications, camera, Bluetooth, background location and offline use often point to a mobile app. Our post on [PWA vs native app](/blog/pwa-vs-native-app) covers what a web app can and cannot do.
- **Can a responsive web app serve version one?** If it can, you validate the product at lower cost, then add a mobile app when the evidence is there.

If you do need both, the rest of this post applies.

## The shared backend comes first

The most important decision is not who writes the screens. It is that both clients talk to the same backend through the same API.

A single backend means:

- One source of truth for users, permissions and data.
- Business rules, such as pricing, validation and eligibility, written once.
- One place to fix a bug, add a feature or secure an endpoint.
- Consistent behavior: a user changes their email on the web, and it is changed on their phone.

Design the API for more than one client from the start. Practical points:

1. **Pick an API style and stay consistent.** REST with JSON is common. GraphQL suits clients that need flexible queries. Either works if you document it, ideally with an OpenAPI or GraphQL schema that both teams read.
2. **Version the API.** Mobile apps stay installed on phones for months. You cannot assume every user updates, so an old app version must keep working or be told clearly to update.
3. **Use token-based authentication** that both clients support, and read our post on [mobile app authentication options](/blog/mobile-app-authentication-options) for the mobile-specific points such as secure token storage.
4. **Return what clients need, in stable shapes.** Avoid leaking database structure through the API.
5. **Plan push notifications and real-time updates** as backend features, not client features.

## One team or two

There are three common structures.

### One cross-functional team

A single team owns the product, the backend, the web client and the mobile client. Developers may specialize, but they plan together, review each other's work and share one backlog.

Good for: early-stage products, small budgets, products where web and mobile do the same job. Risk: a small team has limited depth in each area, so check that someone truly knows mobile release processes and someone truly knows web performance.

### Two teams on a shared platform

A web team and a mobile team work from the same backend and the same design system. Each ships on its own schedule.

Good for: larger products, platforms where web and mobile differ a lot, and organizations with separate specialists. Risk: the apps drift apart in features and wording, and API changes get blocked while teams wait on each other. Counter this with a shared roadmap, a shared API contract and regular joint planning.

### Backend team plus client teams

A third group owns the backend and API, and the client teams consume it. This suits bigger companies, but for a small product it adds handoffs without adding speed.

| Factor | One team | Two teams |
|---|---|---|
| Consistency across platforms | Easier | Needs active effort |
| Specialist depth | Limited | Higher |
| Communication overhead | Low | Higher |
| Parallel delivery | Limited by team size | Easier to scale |
| Fit | Early products | Larger, mature products |

Whichever you choose, give the product one owner who sets the priorities for both clients, and use one backlog or at least one roadmap.

## What code can you share

Sharing code saves time, but only some code is worth sharing.

### Business logic and types

If your web and mobile apps are both written in TypeScript, you can share types, validation schemas, API client code and pure logic such as price calculations in a common package, often in a monorepo. This is the easiest and safest sharing. See our post on [why use TypeScript](/blog/why-use-typescript) for what the type system gives you here.

### UI components

Sharing screens is harder. The web and native platforms have different layout systems, navigation and interaction patterns. Options:

- **React for web and React Native for mobile.** You can share logic, hooks and data fetching. The UI components differ, because React Native renders native views, not HTML. Libraries that unify them exist, but check how mature they are for your needs. Our pages on [React](/technologies/react) and [React Native](/technologies/react-native) describe each side.
- **Flutter,** which can target mobile, web and desktop from one Dart codebase. It gives the most code sharing across screens. Flutter web is best suited to app-like experiences, such as dashboards and tools, and less suited to content sites that depend on search engine indexing. See [Flutter](/technologies/flutter) and our post on [Flutter vs React Native](/blog/flutter-vs-react-native).
- **Separate native or per-platform UIs** with shared backend only. More code, but each platform feels right.

### Design

Share a design system even when you cannot share code: the same colors, type scale, spacing, icons and component behavior. Users move between your web and mobile products, and they should feel like one product. Our [UI/UX design service](/services/ui-ux-design) is built around this idea.

## What not to share

- **Navigation and layout** that fight the platform. A hamburger menu that suits the web can feel wrong on iOS.
- **Release processes.** Web ships when you deploy. Mobile goes through App Store and Google Play review and staged rollouts, so plan for a slower, more careful cycle.
- **Everything, for its own sake.** Forcing one codebase to serve two very different experiences often produces a mediocre version of each. Share what is genuinely the same.

## How to decide

Work through these questions:

1. Do web and mobile do the same job for the same user, or different jobs for different users?
2. How much of the screen logic is the same?
3. What is your team's existing skill? A team strong in React may reach both platforms faster than learning Dart, and the reverse can also hold.
4. How quickly must you ship, and what budget do you have? One team and one backend is almost always cheaper to start.
5. What does the mobile app need from the device, and does it need to work offline?

If the answers are "same job, same logic, small team, fast start", use one team and share as much as the stack allows. If the experiences are different or large, use two teams with a firm API contract. Before you commit, a short [MVP development](/services/mvp-development) phase on one platform often answers the question with evidence.

## Questions people ask

### Should I build the web app or the mobile app first?

Build the one where your users already are and where you can learn fastest. The web is quicker to ship and update. The mobile app comes first when the core value needs the camera, location, offline use or push notifications.

### Can one developer build both?

For a small product, a developer with experience in both can. Treat it as a way to reach a first version, not a long-term staffing plan, and expect a mobile release process to take real time.

### Does a shared backend mean a monolith?

No. A shared backend can be a single application or several services. What matters is that all clients use the same API and rules. For most new products, a single well-organized backend is simpler and enough.

### How do we keep web and mobile consistent?

Use one design system, one API contract and one roadmap. Review new features on both platforms before they ship, and agree on shared copy and terms.

If you want one team to plan and build both your web and mobile products against a shared backend, see [our mobile app development service](/services/mobile-app-development) and tell Hicaso what each product needs to do.
