// Social proof: client names, headline numbers, case studies, testimonials.
// The clients, stats, testimonials and every case study marked `sample: true` are DEMO content (fictional
// companies and quotes) so the layout can be reviewed; they render only in development, never in a
// production build. A case study without `sample` is real and permissioned, and shows everywhere.
// `own: true` marks Hicaso's own products (AppKavo, BillMinute): real work, labelled as ours, never as a client's.
// Their facts restate src/data/products.ts; the stacks are read from the products themselves (2026-12-02).

export type Stat = { value: string; label: string };
export type CaseStudy = {
  slug: string; // its page: /case-studies/<slug>
  client: string;
  title: string; // the page's h1 after the client name
  seoTitle?: string; // <title>, at most 60 characters; defaults to "<client>: <title> — Hicaso"
  challenge: string;
  built: string[];
  results: Stat[];
  duration?: string; // left out when the owner has no figure
  industry: string;
  summary: string;
  service: string; // slug from services.ts
  platforms: string[];
  stack: string[];
  sample?: true; // made-up demo case: development only
  own?: true; // Hicaso's own product: `client` is the product's name in products.ts
  screens?: { src: string; alt: string }[]; // .jpg or .png under public/, each with a .webp copy beside it
  screenSize?: [number, number]; // width, height of every screen; phone screenshots (800 x 1731) when unset
  links?: { label: string; href: string }[]; // the live product: store listings, its site, its page here
};
export type Testimonial = { quote: string; name: string; role: string; company: string };

export const proof = {
  demo: true,
  clients: ["Northwind Traders", "Contoso Health", "Fabrikam Logistics", "Tailspin Travel", "Adventure Works", "Wingtip Retail"],
  stats: [
    { value: "40+", label: "Projects delivered" },
    { value: "12", label: "Countries served" },
    { value: "2", label: "Products we run ourselves" },
    { value: "95%", label: "Clients who come back" },
  ] as Stat[],
  caseStudies: [
    {
      slug: "prephacker-nursing-exam-prep-app",
      client: "PrepHacker",
      title: "a nursing exam prep app for iPhone, iPad and Android",
      seoTitle: "PrepHacker: NCLEX Exam Prep App Built in Flutter — Hicaso",
      challenge: "PrepHacker needed one product for nurses preparing for NCLEX-RN and the Gulf licensing exams (DHA, MOH, HAAD, Prometric): thousands of exam-style questions with an explanation for each answer, on phones and tablets, paid for by subscription.",
      built: [
        "iPhone, iPad and Android apps from one Flutter codebase: pick an exam and its topics, set the test length, and answer timed exam-style questions",
        "A rationale under every answer, and results with score, accuracy and speed, plus a progress graph over time",
        "Premium plans sold in the app (1, 3, 6 and 12 months)",
        "A backend and admin panel where the PrepHacker team manages the question bank by exam and topic",
      ],
      results: [
        { value: "5,000+", label: "exam-style questions in the app" },
        { value: "5", label: "nursing licensing exams covered" },
        { value: "1", label: "Flutter codebase for iPhone, iPad and Android" },
      ],
      industry: "Education",
      summary: "A nursing exam prep app for NCLEX-RN, DHA, MOH, HAAD and Prometric: timed tests, a rationale for each answer and progress analytics on iPhone, iPad and Android.",
      service: "mobile-app-development",
      platforms: ["iOS", "iPadOS", "Android"],
      stack: ["Flutter"],
      screens: [
        { src: "/images/case-studies/prephacker/1-topics-nclex.jpg", alt: "Choosing NCLEX-RN topics and a 15-minute test length" },
        { src: "/images/case-studies/prephacker/2-exam-question.jpg", alt: "A timed exam question with four answer options" },
        { src: "/images/case-studies/prephacker/3-answer-rationale.jpg", alt: "The correct answer, the user's answer and the rationale" },
        { src: "/images/case-studies/prephacker/4-results.jpg", alt: "Test results with score, accuracy and speed" },
        { src: "/images/case-studies/prephacker/5-progress-graph.jpg", alt: "A graph of accuracy across past tests" },
      ],
      links: [
        { label: "App Store", href: "https://apps.apple.com/us/app/prephacker-rn/id6755436979" },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.touchuniversal.prephacker_rn" },
      ],
    },
    {
      own: true,
      slug: "appkavo-mobile-app-security-testing-platform",
      client: "AppKavo",
      title: "a mobile app security testing platform",
      seoTitle: "AppKavo: Building an App Security Testing SaaS — Hicaso",
      challenge: "Mobile teams need to know about security holes and store-review blockers before they submit, not after a rejection. We set out to build one check that runs before release, needs no security specialist and works without the source code.",
      built: [
        "An audit that runs on the compiled build (APK, AAB or IPA), the source code or a live URL, and returns a 0–100 security score with ranked findings",
        "A fix to paste for every finding",
        "Store Readiness: the blockers and risks Google Play and the App Store may raise, before you submit",
        "Drafts of the privacy paperwork the stores ask for: Data Safety and App Privacy mappings, a privacy policy and terms",
        "A nightly re-check of the app's dependencies against new CVEs, without a new upload",
      ],
      results: [
        { value: "3", label: "ways to start an audit: a build, the source code or a live URL" },
        { value: "0–100", label: "security score, with ranked findings and a fix for each" },
        { value: "Nightly", label: "re-checks against new CVEs" },
      ],
      industry: "Developer tools",
      summary: "How Hicaso built AppKavo, its own SaaS that audits mobile apps for security holes and store-review blockers from a build, the source code or a live URL.",
      service: "saas-development",
      platforms: ["Web"],
      stack: ["Node.js", "React", "PostgreSQL", "Claude"],
      screenSize: [1000, 700],
      screens: [
        { src: "/images/case-studies/appkavo/1-example-audit.png", alt: "An example audit of an Android build: a security score of 73 out of 100 and three ranked findings" },
        { src: "/images/case-studies/appkavo/2-sample-report.png", alt: "A sample report: an overall score of 45 out of 100 from 16 findings, with a score for each category" },
        { src: "/images/case-studies/appkavo/3-store-readiness.png", alt: "Store Readiness for a build: one blocker, one risk and one check before store review" },
        { src: "/images/case-studies/appkavo/4-live-url-scan.png", alt: "A live URL scan: an open database table, published source maps and a missing HSTS header" },
      ],
      links: [
        { label: "appkavo.com", href: "https://appkavo.com" },
        { label: "AppKavo on this site", href: "/products/appkavo" },
      ],
    },
    {
      own: true,
      slug: "billminute-invoicing-software-for-freelancers",
      client: "BillMinute",
      title: "invoicing software for freelancers, on the web and Android",
      seoTitle: "BillMinute: Building an Invoicing SaaS in Next.js — Hicaso",
      challenge: "Freelancers with clients abroad need an invoice the client can read at a glance: in the client's currency, date format and wording. We set out to make that take a minute, without accounting software and without holding anyone's money.",
      built: [
        "An invoice editor with line items, taxes and discounts, starting from a template or the last invoice",
        "Invoices shown in the client's currency, date format and wording",
        "Direct payment by bank transfer or the sender's own pay links: BillMinute never holds payments",
        "A view of what is outstanding, overdue and paid",
        "CSV export of invoices, customers and payments, at any time",
        "A web app and an Android app on one account",
      ],
      results: [
        { value: "1 minute", label: "to send an invoice" },
        { value: "Any currency", label: "in the client's own date format and wording" },
        { value: "2", label: "platforms on one account: web and Android" },
      ],
      industry: "Invoicing",
      summary: "How Hicaso built BillMinute, its own invoicing SaaS for freelancers: an invoice in a minute, in the client's currency and format, on the web and Android.",
      service: "saas-development",
      platforms: ["Web", "Android"],
      stack: ["Next.js"],
      screenSize: [1200, 800],
      screens: [
        { src: "/images/case-studies/billminute/1-home.png", alt: "BillMinute's home page: simple invoicing for freelancers and small businesses" },
        { src: "/images/case-studies/billminute/2-invoice-editor.png", alt: "The invoice editor: a US dollar invoice with a live preview of the tax invoice beside it" },
        { src: "/images/case-studies/billminute/3-features.png", alt: "Three features: create in a minute, clients anywhere and no payment lock-in" },
        { src: "/images/case-studies/billminute/4-clients-abroad.png", alt: "A world map of invoice routes, such as India to the United States and Germany to the United Kingdom" },
      ],
      links: [
        { label: "billminute.com", href: "https://billminute.com" },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.billminute.app" },
        { label: "BillMinute on this site", href: "/products/billminute" },
      ],
    },
    {
      sample: true,
      slug: "patient-intake-assistant",
      client: "Contoso Health",
      title: "a patient intake assistant for a clinic group",
      challenge: "Front-desk staff retyped every referral letter into the intake form, and new patients waited days for a first appointment.",
      built: [
        "An assistant that reads each referral letter and drafts the intake form, with the source line beside every field",
        "A review screen where staff approve, correct or reject each draft before it is saved",
        "Retrieval over the clinic's own forms and policies, with an audit log of every change",
      ],
      results: [
        { value: "3 min", label: "per intake, down from 15" },
        { value: "70%", label: "of drafts approved without edits" },
      ],
      duration: "12 weeks",
      industry: "Healthcare",
      summary: "A patient intake assistant that reads referral letters and drafts the clinic's intake form for staff to approve.",
      service: "generative-ai",
      platforms: ["Web"],
      stack: ["Claude", "pgvector", "Next.js", "Python"],
    },
    {
      sample: true,
      slug: "driver-and-dispatcher-apps",
      client: "Fabrikam Logistics",
      title: "driver and dispatcher apps for live deliveries",
      challenge: "Dispatchers phoned drivers for every update, and proof of delivery lived on paper slips that went missing.",
      built: [
        "Android and iOS driver apps from one Flutter codebase, with offline proof of delivery (photo and signature)",
        "A dispatcher web view with live positions, route changes pushed to the driver's phone",
        "Notifications to customers when a parcel is out for delivery and when it arrives",
      ],
      results: [
        { value: "40%", label: "fewer calls between dispatch and drivers" },
        { value: "0", label: "lost delivery slips since launch" },
      ],
      duration: "16 weeks",
      industry: "Logistics",
      summary: "Driver and dispatcher apps for live delivery tracking, proof of delivery and route changes on the road.",
      service: "mobile-app-development",
      platforms: ["Android", "iOS"],
      stack: ["Flutter", "Firebase", "Node.js"],
    },
    {
      sample: true,
      slug: "storefront-rebuild-with-support-agent",
      client: "Wingtip Retail",
      title: "a rebuilt storefront with an order support agent",
      challenge: "An ageing PHP shop was slow at checkout, and the support team spent most of the day answering \"where is my order?\"",
      built: [
        "A Laravel storefront and admin rebuilt inside the old app, page by page, without a shutdown",
        "A React checkout with saved addresses and card payments",
        "A support agent that answers order questions from the shop's own data and hands over to a person",
      ],
      results: [
        { value: "2x", label: "faster checkout" },
        { value: "55%", label: "of order questions answered without staff" },
      ],
      duration: "20 weeks",
      industry: "E-commerce",
      summary: "A rebuilt Laravel storefront and admin with a support agent that answers order questions from the shop's own data.",
      service: "web-development",
      platforms: ["Web"],
      stack: ["Laravel", "MySQL", "React", "OpenAI"],
    },
  ] as CaseStudy[],
  testimonials: [
    {
      quote: "They took a messy idea and shipped a working app in weeks, with a demo every Friday so we always knew where things stood.",
      name: "Jordan Ellis",
      role: "Head of Operations",
      company: "Fabrikam Logistics",
    },
    {
      quote: "The agent they built handles the routine questions, and our team approves anything unusual. It fits how we already work.",
      name: "Priya Raman",
      role: "Product Lead",
      company: "Contoso Health",
    },
    {
      quote: "Clear estimates, clean code, and they were happy to work inside our old Laravel app instead of starting over.",
      name: "Marco Bianchi",
      role: "CTO",
      company: "Wingtip Retail",
    },
  ] as Testimonial[],
};

export const getCaseStudy = (slug: string) => proof.caseStudies.find((c) => c.slug === slug);

// Demo proof never reaches a production build; real proof (demo: false) always shows.
export const showProof = (demo: boolean, env: string | undefined = process.env.NODE_ENV) =>
  !demo || env !== "production";

// The case studies this environment may show: real ones always, samples only outside production.
export const visibleCases = (env: string | undefined = process.env.NODE_ENV) =>
  proof.caseStudies.filter((c) => showProof(!!c.sample, env));

// Case study links for a service, technology or industry page's related-links row.
export const caseLinks = (pick: (c: CaseStudy) => boolean) =>
  visibleCases().filter(pick).map((c) => ({ href: `/case-studies/${c.slug}`, name: `${c.client} (${c.industry.toLowerCase()})` }));
