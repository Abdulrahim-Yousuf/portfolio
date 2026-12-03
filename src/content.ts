// All site copy lives here. Edit this file to update the portfolio — no component changes needed.

export const site = {
  url: "https://portfolio-sable-iota-62.vercel.app", // change when you move to your own domain
  name: "Abdulrahim Yousuf",
  fullName: "Abdulrahim Yousuf Al-Kiyumi", // matches the LinkedIn profile URL
  shortName: "Abdulrahim",
  wordmark: "ABDULRAHIM",
  title: "Abdulrahim Yousuf — Senior QA & Full-stack",
  description:
    "Abdulrahim Yousuf — Senior QA Engineer at Rihal and full-stack developer in Muscat, Oman. I build web and mobile software, and the Playwright and API test suites that keep it from breaking. Open to full-time and freelance work.",
  role: "Senior QA Engineer",
  employer: "Rihal",
  location: "Muscat, Oman",
  availability: "Open to work",
  cvPath: "/cv.pdf", // drop your CV at public/cv.pdf
};

export const links = {
  email: "me@obaydev1.com",
  whatsapp: { href: "https://wa.me/96894879389", label: "+968 9487 9389" },
  linkedin: { href: "https://www.linkedin.com/in/abdulrahim-al-kiyumi-227021181", label: "LinkedIn" },
  github: { href: "https://github.com/Abdulrahim-Yousuf", label: "GitHub" },
  x: { href: "https://x.com/obaydev1", label: "X", handle: "@obaydev1" },
};

export const hero = {
  eyebrow: "Senior QA Engineer · Full-stack developer",
  line1: "I build software products",
  line2: "then I try to break them.",
  meta: ["Muscat, Oman / Portfolio — 2026", "Now: Senior QA · Rihal", "Since 2022 / 5+ years"],
  left: { title: "Abdulrahim Yousuf // QA + Dev", sub: "Playwright · Postman · Node.js" },
  right: { title: "Status: Open to work", sub: "Full-time · Freelance" },
  body: "I've worked on both sides of the release: shipping front ends for government and fintech platforms, then writing the Playwright and API suites that decide whether they ship.",
  foot: ["Est. 2022", "Currently open to new roles and freelance projects.", "Scroll ↓"],
};

export type Assertion = { text: string; meta: string };
export const testRun: { command: string; assertions: Assertion[] } = {
  command: "npx playwright test abdulrahim.spec.ts",
  assertions: [
    { text: "ships national-scale front ends (MoH, Tamaluk, Intajee)", meta: "2022–25" },
    { text: "automates UI + API regression in CI/CD", meta: "2025→" },
    { text: "keeps 6 production sites online, incl. Visit Oman", meta: "since 2022" },
    { text: "delivers a bilingual store, payments included, in 5 days", meta: "5d" },
    { text: "leads quality: senior QA at Rihal, mentoring engineers", meta: "2026→" },
  ],
};

export const about = {
  label: "(01) — Who I am",
  sub: "About / Abdulrahim Yousuf",
  headStrong: "QA engineer, developer,",
  headSoft: "and professional skeptic.",
  ref: ["Muscat — 2026"],
  lead: "I started as a developer, led a WordPress team, then moved into quality, so I know where bugs come from.",
  body: [
    "Today I own test strategy at Rihal: functional, integration, regression, performance and UAT testing, backed by automated frameworks and clear quality metrics.",
    "Before that I built front ends for the Ministry of Health, Oman's first real-estate crowdfunding platform and national tourism sites, and I still maintain several of them.",
  ],
  stats: [
    { n: "5+", label: "Years building and testing" },
    { n: "10+", label: "Production sites shipped or maintained" },
    { n: "02", label: "Government platforms" },
    { n: "04", label: "Companies: Rihal, ProgressSoft, SQU, FoxCode" },
  ],
};

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  kind: string;
  period: string;
  client: string;
  desc: string; // one line for the card
  problem: string;
  role: string[];
  stack: string[];
  result: string;
  href?: string; // live site
  status?: string; // shown when there is no live link
  art: "checks" | "plus" | "bars" | "type" | "grid"; // drawn tile used when there is no screenshot
};

// Order = order on the site. The first four are the featured cards.
export const caseStudies: CaseStudy[] = [
  {
    slug: "regression-suites",
    index: "01",
    name: "Regression suites",
    kind: "QA automation · FoxCode & ProgressSoft",
    period: "2025 — 2026",
    client: "FoxCode, ProgressSoft",
    desc: "Playwright and Postman frameworks wired into CI/CD, with daily test reports and defects tracked in Jira and GitLab.",
    problem: "Client releases needed regression checks on every build without depending on slow, manual test passes.",
    role: [
      "At FoxCode, as QA & Automation Lead: built the Playwright framework and ran it inside the CI/CD pipeline",
      "Published daily test reports that stakeholders used for release decisions",
      "Mentored a small QA team on test design and automation",
      "At ProgressSoft: built and maintained Playwright (UI) and Postman (API) automation, integrated into CI/CD, with defects tracked in Jira and GitLab",
    ],
    stack: ["Playwright", "Postman", "TypeScript", "CI/CD", "Jira", "GitLab"],
    result: "Every release gated by automated UI and API tests, with less manual testing effort.",
    status: "Private client code · walkthrough on request",
    art: "checks",
  },
  {
    slug: "moh-hpsi",
    index: "02",
    name: "MoH HPSI",
    kind: "Government · Ministry of Health",
    period: "FoxCode · 2022 — 2025",
    client: "Ministry of Health, Oman",
    desc: "The responsive React front end for a public preventive-health platform under Oman Vision 2040.",
    problem: "The Ministry needed a public platform for health awareness and preventive care, supporting Oman Vision 2040.",
    role: ["Built the responsive front end in React and TypeScript", "Content driven by structured JSON"],
    stack: ["React", "TypeScript", "Tailwind CSS", "JSON"],
    result: "Delivered on a .gov.om domain for public use nationwide.",
    href: "https://hpsi.moh.gov.om",
    art: "plus",
  },
  {
    slug: "tamaluk",
    index: "03",
    name: "Tamaluk",
    kind: "Fintech · Real estate",
    period: "FoxCode · 2022 — 2025",
    client: "Tamaluk",
    desc: "The investor-facing front end of Oman's first real-estate crowdfunding platform, built for trust from small amounts up.",
    problem: "Oman's first real-estate crowdfunding platform had to make investing in property, starting from small amounts, feel clear and trustworthy.",
    role: ["Built the investor-facing front end", "Responsive interfaces in TypeScript and Tailwind CSS, with content structured as JSON"],
    stack: ["TypeScript", "Tailwind CSS", "JSON"],
    result: "Live today as the first platform of its kind in Oman.",
    href: "https://tamluk.om/en",
    art: "bars",
  },
  {
    slug: "afaf-couture",
    index: "04",
    name: "Afaf Couture",
    kind: "E-commerce · Nibras Tech client",
    period: "Nibras Tech · 1 — 5 Oct 2024",
    client: "Afaf Couture",
    desc: "A bilingual WooCommerce store with full RTL, Thawani payments and WhatsApp support. I ran the project end to end.",
    problem: "A fashion brand needed to start selling online in English and Arabic, with local payments, on a tight deadline.",
    role: ["Ran the project end to end at Nibras Tech, from scope to launch", "Built the WooCommerce store with English and Arabic (RTL)", "Integrated Thawani payments and WhatsApp customer support"],
    stack: ["WordPress", "WooCommerce", "PHP", "Thawani"],
    result: "Kickoff to launch in 5 days.",
    status: "Store no longer online",
    art: "type",
  },
];

export const work = {
  title: "A selection of work",
  label: "(02) — Selected work",
  sub: "Shipped, and still standing.",
  intro: "From test infrastructure to government platforms, these are the projects that show how I build and how I break things.",
  more: [] as { index: string; cat: string; name: string; meta: string; slug?: string; href?: string }[], // projects 05+ go here once they have details
};

export const building = {
  label: "(03) — Now building",
  status: "In development",
  title: "specovra: a stateful API sandbox.",
  name: "specovra",
  link: "", // waitlist / GitHub / landing page — adds a "Follow progress →" link under the roadmap once set
  body: "Realistic, stateful mock versions of third-party APIs like Stripe, Twilio and GitHub. Developers and QA engineers can test integrations, webhooks, retries and failure paths without touching real services.",
  aside: "It comes from testing problems I hit every week. I also run Nibras Tech, a studio that builds SaaS products and web platforms in Oman.",
  roadmap: [
    "Stateful mock engine, Stripe first",
    "OpenAPI importer",
    "Webhook simulator for retries and failures",
    "CLI and MCP server for AI coding tools",
    "Web dashboard",
  ],
};

export const skills = {
  label: "(04) — Capabilities",
  title: "What I work with",
  groups: [
    { group: "Testing & QA", what: "Test strategy, E2E and API automation, reporting", items: ["Playwright", "Postman", "Regression", "Performance", "UAT", "Root cause analysis"] },
    { group: "Backend & data", what: "APIs, relational and document databases", items: ["Node.js", "Python", "PostgreSQL", "Prisma", "MongoDB", "MySQL", "PHP"] },
    { group: "Frontend", what: "Typed, responsive, bilingual interfaces", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "WordPress"] },
    { group: "Tools & DevOps", what: "Shipping, hosting, keeping things running", items: ["Docker", "CI/CD", "GitLab", "Jira", "Linux", "Azure", "cPanel / Plesk"] },
  ],
};

export type Role = { period: string; role: string; company: string; type: string; points: string[]; current?: boolean };
export const experience = {
  label: "(05) — Experience",
  intro: "Five years across product teams, a fintech vendor and a university, moving from building features to owning their quality.",
  stats: [
    { n: "5", label: "Years" },
    { n: "04", label: "Companies" },
    { n: "02", label: "Teams led" },
  ],
  roles: [
    {
      period: "Jul 2026 — Now",
      role: "Senior QA Engineer I",
      company: "Rihal",
      type: "Full-time · Hybrid",
      current: true,
      points: [
        "Own test strategy across functional, integration, regression, performance and UAT testing",
        "Build automated frameworks and test backend services and APIs against staging",
        "Root cause analysis, quality metrics and mentoring QA engineers",
      ],
    },
    { period: "Jan — Jul 2026", role: "Senior Software Engineer", company: "Sultan Qaboos University", type: "Freelance · Remote", points: ["Node.js development in an Agile team"] },
    {
      period: "Aug 2025 — Feb 2026",
      role: "QA/QC Engineer",
      company: "ProgressSoft",
      type: "Full-time · On-site",
      points: ["Playwright and Postman automation frameworks", "Automated tests integrated into CI/CD pipelines", "Defect tracking in Jira and GitLab"],
    },
    {
      period: "Jan — Jul 2025",
      role: "QA & Automation Lead",
      company: "FoxCode",
      type: "Full-time · Hybrid",
      points: ["Led Playwright automation inside CI/CD", "Daily test reports guiding releases", "Mentored a small QA team"],
    },
    {
      period: "Jun 2022 — Jul 2025",
      role: "Software Engineer → WordPress Team Lead",
      company: "FoxCode",
      type: "Full-time",
      points: ["Front ends for MoH HPSI, Tamaluk and Intajee", "Led the WordPress team (Oct 2022 — Feb 2025)", "Maintenance of Visit Oman and Ras al-Jinz"],
    },
    { period: "2017 — 2022", role: "Diploma, Software Development", company: "UTAS", type: "Education", points: [] },
  ] as Role[],
};

export const availability = {
  label: "(06) — Availability",
  mid: "Available now",
  right: "Roles + freelance",
  title: "Open to new roles and projects.",
  body: "Full-stack and senior QA roles worldwide, including remote, on-site, and relocation opportunities, as well as freelance projects in software development, quality engineering, and test automation.",
  pills: ["Senior QA", "Test automation", "Full-stack", "Freelance"],
  cta: "Start a conversation",
  note: "Most recently freelanced as a senior software engineer for Sultan Qaboos University.",
};

export const closing = {
  kicker: "Have something worth building?",
  title: "Let's build something that doesn't break.",
  body: "Whether you're hiring, launching a product, or need someone to finally automate those regression tests, I'd like to hear about it.",
  blurb: "Senior QA engineer and full-stack developer building and testing web and mobile software in Muscat, Oman.",
};
