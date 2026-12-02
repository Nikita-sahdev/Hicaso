import type { Faq } from "./faqs.ts";

// One page per kind of developer the dedicated-team service already offers (src/data/services.ts, "Which developers
// can we hire?"). 32% of 854 competitor sites have such pages (audit 2026-12-02), and buyers search for them:
// monthly US / India searches beside each role (Serpstat via treg, 2026-12-02; difficulty 2-19).
// Every line restates services.ts or technologies.ts: no prices, no head counts, no years of experience.
// `service` lends the page its hero fragment and tools diagram; `tech` are technology page slugs it links to.
export type HireRole = {
  slug: string; // /hire/<slug>
  role: string; // "Flutter developers": the H1 after "Hire", link text and breadcrumb
  seoTitle: string;
  lead: string;
  service: string;
  tech: string[];
  does: { title: string; body: string }[];
  faqs: Faq[];
};

const picksUp = (what: string) => ({
  title: `Picks up your existing ${what}`,
  body: "They read the code you already have, then fix it and add the features you need.",
});
const stores = (who: string) => ({ q: `Do your ${who} developers publish to the stores?`, a: "Yes. They handle the App Store and Google Play release." });

export const hireRoles: HireRole[] = [
  {
    // hire mobile app developers: 1,600 / 1,300
    slug: "mobile-app-developers",
    role: "mobile app developers",
    seoTitle: "Hire Mobile App Developers in India — Hicaso",
    lead: "Hire mobile app developers in India for Android and iOS: Flutter, React Native, Kotlin or Swift. They work only on your product, billed monthly or hourly.",
    service: "mobile-app-development",
    tech: ["flutter", "react-native"],
    does: [
      { title: "Builds Android and iOS apps", body: "Native apps in Kotlin and Swift, or one Flutter or React Native codebase for both." },
      { title: "Releases to the stores", body: "Your developers handle the App Store and Google Play release." },
      picksUp("mobile app"),
    ],
    faqs: [
      { q: "Native or cross-platform developers?", a: "It depends on the product. We talk through the trade-offs with you before you choose who joins your team." },
      { q: "Can I add a tester or a designer?", a: "Yes. QA testers and designers join the team when you need them." },
    ],
  },
  {
    // hire flutter developers: 260 / 320
    slug: "flutter-developers",
    role: "Flutter developers",
    seoTitle: "Hire Flutter Developers in India — Hicaso",
    lead: "Hire Flutter developers in India who build Android and iOS apps from one Dart codebase. They work only on your product, billed monthly or by the hour.",
    service: "mobile-app-development",
    tech: ["flutter"],
    does: [
      { title: "Builds both apps from one codebase", body: "Android and iOS in one Dart codebase, so a feature reaches both stores together." },
      { title: "Connects the app to your backend", body: "Firebase, or the API your web app already uses." },
      picksUp("Flutter app"),
    ],
    faqs: [
      { q: "Can a Flutter developer join our own team?", a: "Yes. Dedicated developers work only on your product, in the tools your team already uses." },
      stores("Flutter"),
    ],
  },
  {
    // hire react native developers: 320 / 480
    slug: "react-native-developers",
    role: "React Native developers",
    seoTitle: "Hire React Native Developers in India — Hicaso",
    lead: "Hire React Native developers in India for Android and iOS apps from one codebase. They work only on your product, billed monthly or by the hour.",
    service: "mobile-app-development",
    tech: ["react-native"],
    does: [
      { title: "Builds both apps in React Native", body: "One codebase for Android and iOS, so a feature reaches both stores together." },
      { title: "Builds the API on the same team", body: "Firebase as the app's backend, or a Node.js API from a developer on the same team." },
      picksUp("React Native app"),
    ],
    faqs: [
      { q: "React Native or Flutter developers?", a: "It depends on the product and your team. We build with both and talk through the trade-offs with you first." },
      stores("React Native"),
    ],
  },
  {
    // hire android developers: 480 / 590
    slug: "android-developers",
    role: "Android developers",
    seoTitle: "Hire Android App Developers in India — Hicaso",
    lead: "Hire Android developers in India who build native apps in Kotlin, or in Flutter and React Native. They work only on your product, billed monthly or hourly.",
    service: "mobile-app-development",
    tech: [],
    does: [
      { title: "Builds native Android apps in Kotlin", body: "With Firebase or your own API behind them." },
      { title: "Or one codebase for Android and iOS", body: "Flutter or React Native, when the same app has to reach iPhones too." },
      { title: "Releases to Google Play", body: "Your developer handles the Google Play release." },
      picksUp("Android app"),
    ],
    faqs: [
      { q: "Kotlin or cross-platform for Android?", a: "It depends on the product. We talk through the trade-offs with you before choosing." },
      { q: "Can I add a tester or a designer?", a: "Yes. QA testers and designers join the team when you need them." },
    ],
  },
  {
    // hire ios developers: 390 / 140
    slug: "ios-developers",
    role: "iOS developers",
    seoTitle: "Hire iOS App Developers in India — Hicaso",
    lead: "Hire iOS developers in India who build iPhone and iPad apps in Swift and SwiftUI, or in Flutter and React Native. Billed monthly or by the hour.",
    service: "mobile-app-development",
    tech: [],
    does: [
      { title: "Builds native iPhone and iPad apps", body: "Swift and SwiftUI, with Firebase or your own API behind them." },
      { title: "Or one codebase for iOS and Android", body: "Flutter or React Native, when the same app has to reach Android phones too." },
      { title: "Releases to the App Store", body: "Your developer handles the App Store release." },
      picksUp("iOS app"),
    ],
    faqs: [
      { q: "Swift or cross-platform for iOS?", a: "It depends on the product. We talk through the trade-offs with you before choosing." },
      { q: "Can an iOS developer join our own team?", a: "Yes. Dedicated developers work only on your product, in the tools your team already uses." },
    ],
  },
  {
    // hire react developers: 720 / 720
    slug: "react-developers",
    role: "React developers",
    seoTitle: "Hire React Developers in India — Hicaso",
    lead: "Hire React developers in India for web app, SaaS and storefront front ends, with Next.js when it fits. They work only on your product, billed monthly or hourly.",
    service: "web-development",
    tech: ["react", "nextjs"],
    does: [
      { title: "Builds your web app's front end", body: "React, often with Next.js, in front of a Node.js or Laravel backend or the API you already run." },
      { title: "Adds AI features to the app", body: "Assistants and search over your own data, with the developers behind our generative AI work." },
      picksUp("React app"),
    ],
    faqs: [
      { q: "Can I hire a backend developer with the React developer?", a: "Yes. Node.js, Laravel and Python developers are available for the same team." },
      { q: "React on its own or with Next.js?", a: "Next.js is built on React and renders pages on the server. We pick with you, based on the app and where it runs." },
    ],
  },
  {
    // hire next js developers: 260 / -
    slug: "nextjs-developers",
    role: "Next.js developers",
    seoTitle: "Hire Next.js Developers in India — Hicaso",
    lead: "Hire Next.js developers in India for web apps, SaaS products and marketing sites rendered on the server. Billed monthly or hourly, only on your product.",
    service: "web-development",
    tech: ["nextjs", "react"],
    does: [
      { title: "Builds web apps and SaaS products", body: "React and Next.js front ends with a Node.js backend and PostgreSQL or MongoDB, or the API you already run." },
      { title: "Builds pages search engines can read", body: "Pages rendered on the server, so visitors and search engines get the content on first load." },
      picksUp("Next.js app"),
    ],
    faqs: [
      { q: "Which backend do your Next.js developers work with?", a: "Node.js with PostgreSQL or MongoDB, or the API you already run." },
      { q: "Can a Next.js developer add AI features?", a: "Yes. Assistants and search over your own data, built with the team that does our generative AI work." },
    ],
  },
  {
    // hire node js developers: 590 / 320
    slug: "nodejs-developers",
    role: "Node.js developers",
    seoTitle: "Hire Node.js Developers in India — Hicaso",
    lead: "Hire Node.js developers in India for APIs and backends behind web and mobile apps, and the services AI features run on. Billed monthly or by the hour.",
    service: "web-development",
    tech: ["nodejs"],
    does: [
      { title: "Builds APIs for web and mobile apps", body: "With PostgreSQL, MySQL or MongoDB behind them, for the apps your customers use." },
      { title: "Connects AI models to your tools", body: "Services that call OpenAI, Claude or Gemini and the tools your AI agents use." },
      picksUp("Node.js backend"),
    ],
    faqs: [
      { q: "Which databases do your Node.js developers use?", a: "PostgreSQL, MySQL or MongoDB, picked with you to fit the app." },
      { q: "Can I hire a front-end developer for the same team?", a: "Yes. React and Next.js developers, and mobile developers, are available for the same team." },
    ],
  },
  {
    // hire laravel developers: 260 / 320
    slug: "laravel-developers",
    role: "Laravel developers",
    seoTitle: "Hire Laravel Developers in India — Hicaso",
    lead: "Hire Laravel developers in India for web apps, APIs and online stores, and to upgrade older PHP apps. They work only on your product, billed monthly or hourly.",
    service: "web-development",
    tech: ["laravel"],
    does: [
      { title: "Builds web apps and APIs", body: "Laravel with MySQL or PostgreSQL, behind a React or Next.js front end or Laravel's own pages." },
      { title: "Builds and extends online stores", body: "Storefronts on Laravel and MySQL, from scratch or from the shop you run." },
      { title: "Upgrades older PHP and Laravel apps", body: "CodeIgniter and older Laravel codebases: read first, then fixed and moved forward." },
    ],
    faqs: [
      { q: "Can a Laravel developer upgrade our old version?", a: "Yes. We maintain and upgrade existing PHP and Laravel applications, reading what is there before we change it." },
      { q: "Which databases do your Laravel developers use?", a: "MySQL or PostgreSQL, picked with you to fit the app and your hosting." },
    ],
  },
  {
    // hire python developers: 480 / 480
    slug: "python-developers",
    role: "Python developers",
    seoTitle: "Hire Python Developers in India for AI — Hicaso",
    lead: "Hire Python developers in India for the code behind AI features: retrieval over your data, AI agents and automation. Billed monthly or by the hour.",
    service: "generative-ai",
    tech: ["python"],
    does: [
      { title: "Builds retrieval over your data", body: "Services that search your documents with LangChain or LlamaIndex and pgvector or Pinecone, then pass what they find to the model." },
      { title: "Builds AI agents", body: "On LangGraph, the OpenAI Agents SDK or the Claude Agent SDK, calling your APIs step by step, with tracing of what each agent did." },
      { title: "Automates routine work in code", body: "Python where n8n, Zapier or Make are not enough, with a person approving the steps you choose." },
    ],
    faqs: [
      { q: "Python or Node.js developers for an AI backend?", a: "Both work with the main AI models. We build in both and pick with you to fit your team and what you already run." },
      { q: "Which AI models do your Python developers work with?", a: "OpenAI, Claude, Gemini or an open-source model, picked to fit your task, data and constraints." },
    ],
  },
  {
    // hire ai developers: 590 / 720
    slug: "ai-developers",
    role: "AI developers",
    seoTitle: "Hire AI Developers in India — Hicaso",
    lead: "Hire AI developers in India who build assistants, chatbots and agents on OpenAI, Claude or Gemini over your own data. Billed monthly or by the hour.",
    service: "generative-ai",
    tech: ["openai", "python"],
    does: [
      { title: "Builds assistants over your data", body: "Retrieval over your documents and databases, with answers that show their sources." },
      { title: "Builds AI agents", body: "Agents that call your APIs and tools step by step, with approval steps where a person has to decide." },
      { title: "Adds AI steps to your automations", body: "In n8n, Zapier, Make or code, with a person approving what you choose." },
      { title: "Checks the outputs", body: "Evaluation and guardrails that keep answers useful." },
    ],
    faqs: [
      { q: "Which AI models do your developers work with?", a: "OpenAI, Claude, Gemini and open-source models. We pick the one that fits your task, data and constraints." },
      { q: "Can the AI work with our private data?", a: "Yes. Retrieval can run over your own documents and databases, and we agree on how that data is handled before we start." },
    ],
  },
];

// The terms every hire page states, from the dedicated-team service and PRODUCT.md (hours, billing, the client's tools).
export const hireTerms = [
  { title: "Only on your product", body: "Your developers work only on your product, in the tools your team already uses." },
  { title: "Billed monthly or by the hour", body: "Monthly per developer, or hourly. You choose." },
  { title: "Hours that overlap yours", body: "Monday to Friday, 9:00 AM to 6:00 PM IST, overlapping with Europe and the Middle East." },
  { title: "A demo every week", body: "Every week you see working software you can try." },
];

export const getHireRole = (slug: string): HireRole | undefined => hireRoles.find((r) => r.slug === slug);
export const hireLink = (r: HireRole) => ({ href: `/hire/${r.slug}`, name: `Hire ${r.role}` });
