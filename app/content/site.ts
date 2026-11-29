import type { Check, LabProject, Metric } from "./types";

/** Turn off before launch once every "confirm" item has been resolved. */
export const SHOW_REVIEW_MARKERS = false;

/** Primary source: newest resume. Older sources are superseded where they disagree. */
const RESUME: Check = { status: "verified", source: "Resume, Oct 2026" };
/** Exact ₹ figures are on the resume; the public site rounds them down. */
const SOFTENED = (): Check => ({
  status: "verified",
  source: "Resume, Oct 2026",
  note: "Rounded down for the public site.",
});

export const site = {
  name: "Swati Sahu",
  url: "https://swati-sahu.com",
  title: "Swati Sahu — Principal Product Manager, Enterprise & Digital Platforms",
  description:
    "Principal Product Manager at HT Media with 11+ years in product. Case studies in Salesforce-native ad sales, a 0→1 circulation platform for 500,000+ subscribers, and applied AI on a 50M+ user platform.",
  role: "Principal Product Manager, Enterprise & Digital Products",
  location: "Noida, India",
  email: "swati.sahu0190@gmail.com",
  linkedin: "https://www.linkedin.com/in/swatisahu0190/",
  github: "https://github.com/Swatisahu19",
  /**
   * Set to a file in /public (e.g. "/Swati-Sahu-Resume.pdf") once chosen.
   * Until then the Resume link opens the printable /resume page.
   */
  resumePdf: null as string | null,
  /** Hero: boardroom. Also used for the social share preview. */
  portrait: { src: "/images/swati-boardroom.jpg", alt: "Swati Sahu standing in a boardroom", width: 600, height: 1069 },
  aboutPortrait: { src: "/images/swati-desk.jpg", alt: "Swati Sahu at her desk" },
  contactPortrait: { src: "/images/swati-lobby.jpg", alt: "Swati Sahu in an office lobby" },
  avatar: { src: "/images/swati-avatar.jpg", alt: "" },
  certifications: ["Certified Product Manager (CPM)", "Certified Scrum Product Owner (CSPO®)"],
};

export const nav = [
  { label: "Work", href: "/#work", id: "work" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "AI Lab", href: "/#lab", id: "lab" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Resume", href: "/resume", id: "resume" },
] as const;

export const hero = {
  eyebrow: "Product leadership · Enterprise & digital platforms",
  headline: ["I run product", "for the platforms", "a business"],
  /** Final highlighted word of the headline */
  headlineAccent: "earns on",
  statement:
    "Principal Product Manager with 11+ years in product. At HT Media I own the platforms that carry revenue and operations: ad sales on Salesforce and SAP, newspaper circulation and the digital content platform. I decide where ML and GenAI earn their place in them.",
  floatingLabels: [] as string[],
  /** Seniority and scope at a glance; outcomes live in Impact, so nothing repeats */
  credibility: [
    "Principal PM · HT Media",
    "Leads a 20-person product & engineering org",
    "50M+ user digital platform",
    "Enterprise estate: Salesforce, SAP, Zoho",
  ],
};

export const impact: Metric[] = [
  {
    value: "11+",
    countTo: 11,
    suffix: "+",
    label: "Years in product and adjacent roles",
    detail: "Seven of them owning enterprise and customer-facing portfolios.",
    check: RESUME,
  },
  {
    value: "₹100 Cr+",
    countTo: 100,
    prefix: "₹",
    suffix: " Cr+",
    label: "Annual ad bookings moved onto one Salesforce platform",
    detail: "5,000+ sales users across 58 locations.",
    check: SOFTENED(),
  },
  {
    value: "99%",
    countTo: 99,
    suffix: "%",
    label: "Delivery accuracy on a 0→1 circulation platform",
    detail: "500,000+ subscribers in 10+ cities; complaints down 80%.",
    check: RESUME,
  },
  {
    value: "900K",
    countTo: 900,
    suffix: "K",
    label: "Registrations on a product line I own end to end",
    detail: "A national student assessment programme: registration, payments and results.",
    check: RESUME,
  },
];

export const philosophy = {
  headline: "Good products don't happen by accident.",
  intro:
    "Each stage feeds the next. Strategy without execution is a slide deck. Growth without strategy is noise. Innovation only matters when it compounds back into the core.",
  pillars: [
    {
      n: "01",
      name: "Strategy",
      line: "I start from the commercial problem: who loses money or time today, and what would change it.",
      practice: ["North-star metrics and KPI trees", "Roadmaps tied to funding decisions", "Saying no, in writing"],
    },
    {
      n: "02",
      name: "Execution",
      line: "Sequence for foundations: digitise before you optimise, integrate before you launch.",
      practice: ["PRD and sprint standards", "MVP cut lines", "Integration-first delivery"],
    },
    {
      n: "03",
      name: "Adoption",
      line: "For thousands of users, enablement is part of the build, not a launch task.",
      practice: ["Experimentation at velocity", "Funnel and payment diagnostics", "Retention loops"],
    },
    {
      n: "04",
      name: "Applied AI",
      line: "Pilot with experts before customers, evaluate vendors before committing spend, and measure whether a model removes work or adds relevance.",
      practice: ["Applied AI and personalisation", "Prototype before PRD", "Replacing tools that no longer fit"],
    },
  ],
};

export type Role = {
  company: string;
  title: string;
  period: string;
  start: string;
  summary: string;
  scope: string[];
  outcomes: string[];
  tags: string[];
  check: Check;
};

export const experience: Role[] = [
  {
    company: "HT Media (Hindustan Times)",
    title: "Principal Product Manager, Enterprise & Digital Products",
    period: "May 2022 – Present",
    start: "2022",
    summary:
      "Run the product vertical across Print, Digital, Jobs and Radio, plus the enterprise application estate: Salesforce, SAP, Zoho and in-house systems. Lead a 20-person product and engineering organisation and report to the CIO.",
    scope: [
      "Lead a 20-person product and engineering organisation: PMs, engineering managers, engineers, QA, design and analytics",
      "Own build-vs-buy, consolidation and AI-adoption decisions across the enterprise stack",
      "Arbitrate competing requirements from Finance, Sales, Marketing, Strategy and Legal",
      "Own the 50M+ user digital content platform: roadmap, north-star metrics, personalisation, subscription conversion",
      "Ran GenAI pilots for summarisation and auto-tagging inside editorial workflows",
      "Defining requirements to replace a licensed HRMS with an in-house platform: parity first, then no-code forms, workflows and approvals for HR",
    ],
    outcomes: [
      "₹100 Cr+ annual ad bookings on one Salesforce-native platform, used by 5,000+ sellers",
      "0→1 route platform: 500K+ subscribers, 99% delivery accuracy, 80% fewer complaints",
      "Hired and mentor a Senior PM and two PMs; set the discovery, PRD and prioritisation standards used across the vertical",
      "Order-to-invoice 40% faster through the Salesforce–SAP integration",
      "10,000+ vendors and agents moved online; order cycle time halved",
      "Student assessment programme: 900K registrations, ₹10 Cr+ annual revenue",
      "Lead India DPDP readiness across every customer-facing system: consent capture, data-subject rights, retention and audit, with Legal and Engineering",
    ],
    tags: ["Enterprise platforms", "Salesforce & SAP", "0→1", "Applied AI", "Org leadership"],
    check: RESUME,
  },
  {
    company: "Max Life Insurance",
    title: "Product Manager, Digital",
    period: "Dec 2021 – May 2022",
    start: "2021",
    summary: "Shipped digital platform enhancements that connected distribution, sales and operations systems.",
    scope: [
      "Turned distribution, sales and operations requirements into specs for enterprise onboarding workflows",
      "Drove integration automation and API reliability work",
    ],
    outcomes: ["15% faster operational turnaround", "12% better delivery efficiency", "15% less API downtime, 10% faster rollouts"],
    tags: ["Integrations", "API reliability", "Insurance distribution"],
    check: RESUME,
  },
  {
    company: "The Smart Cube",
    title: "Assistant Product Manager",
    period: "Apr 2019 – Dec 2021",
    start: "2019",
    summary: "Owned the full lifecycle of B2B analytics and market-intelligence platforms used by enterprise clients.",
    scope: [
      "Prioritised with usage analytics and direct client feedback inside a B2B subscription model",
      "Tightened release planning and backlog discipline",
    ],
    outcomes: ["15% higher user retention", "25% shorter feature delivery cycle", "10% higher platform engagement"],
    tags: ["B2B SaaS", "Analytics products", "Retention"],
    check: RESUME,
  },
  {
    company: "Phronesis Partners",
    title: "Team Lead, Competitive Intelligence",
    period: "May 2015 – Mar 2019",
    start: "2015",
    summary:
      "Led competitive-intelligence engagements for enterprise clients. It's where I learned to take a market apart before deciding what to build.",
    scope: ["Restructured research delivery workflows", "Built benchmarking frameworks; mentored a delivery team"],
    outcomes: ["30% shorter turnaround on research engagements"],
    tags: ["Market intelligence", "Benchmarking", "Client leadership"],
    check: RESUME,
  },
];

export const education = [
  { name: "Product Management: Growth PM & Digital Transformation", org: "Duke Corporate Education", period: "2021–2022", check: RESUME },
  {
    name: "B.Tech, Information Technology",
    org: "Sharda University",
    period: "2011–2015",
    check: RESUME,
  },
];

export const toolkit = [
  { group: "Salesforce & enterprise", items: ["Sales Cloud", "Service Cloud", "Einstein", "SAP ERP", "Zoho", "REST APIs"] },
  { group: "Data & experimentation", items: ["SQL", "Amplitude", "Mixpanel", "Power BI", "A/B testing"] },
  { group: "Product", items: ["JIRA", "Aha!", "Confluence", "Figma", "Miro", "Whimsical"] },
  { group: "Applied AI", items: ["Salesforce Einstein", "ML personalisation", "LLM integration (Gemini)", "AI evaluation design"] },
];

export const lab: LabProject[] = [
  {
    name: "HR Buddy",
    subtitle: "Independent product · AI-powered HRMS",
    featured: true,
    stage: "LIVE PRODUCT",
    problem: "Enterprise HR workflows are distributed across modules, forms and approval chains.",
    concept: "One HRMS for the employee journey, with an assistant that answers from live HR data and acts only within the user's permissions.",
    contribution: "Product vision, requirements, architecture decisions, workflow design, AI interaction design, evaluation and launch.",
    approach: ["Google Gemini as the in-product AI provider", "Permission-aware AI tools", "Synthetic data", "Automated testing and evaluation"],
    outcome: "A working HRMS with 16 modules and an integrated AI assistant, live on synthetic data.",
    stageNote: "Live at swati-sahu.com/hr-buddy, on synthetic data.",
    links: [
      { label: "Read case study", href: "/work/hr-buddy" },
      { label: "Explore product", href: "/hr-buddy", external: true },
    ],
    check: { status: "verified", source: "HR Buddy features, AI and technology (15 Nov 2026)" },
  },
  {
    name: "PM Toolkit",
    subtitle: "Open source",
    stage: "LIVE PRODUCT",
    problem: "Product managers rebuild the same PRDs, prioritisation sheets and SQL from scratch on every project.",
    concept: "An open-source kit of PRD templates, prioritisation frameworks, SQL snippets and AI prompts for product managers.",
    contribution: "Designed the structure, wrote the templates and prompt library, published it under MIT.",
    approach: ["Markdown-only, zero build step"],
    stageNote: "Public repository, maintained.",
    href: "https://github.com/Swatisahu19/pm-toolkit",
    hrefLabel: "View on GitHub",
    check: { status: "verified", source: "github.com/Swatisahu19/pm-toolkit README" },
  },
];

export const about = {
  headline: "Commercial judgment, platform depth.",
  paragraphs: [
    "I started in competitive intelligence, taking markets apart for consulting clients. The habit stuck: before I decide what to build, I want to know who is winning, why, and what it would take to change that.",
    "My best work sits where revenue meets legacy operations: ad sales moved onto one Salesforce platform and wired to SAP, newspaper circulation taken from manual orders to subscriber-level tracking, and a standalone product line I run as a business. On the platforms I own, I decide where ML and GenAI earn their place. Outside work, I build small AI products to test product questions end to end.",
  ],
};

export const contact = {
  headline: "Hiring a product leader for enterprise or digital platforms?",
  copy:
    "I'm looking for Director, Head of Product and Principal roles in India, Europe or the Middle East. Write to me directly, or use the form.",
};
