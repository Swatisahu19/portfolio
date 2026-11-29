/**
 * AI Lab: landing copy, the three product cards and the HONEYTRAP and AI Signal case studies.
 *
 * Source: "AI Lab — Case Studies Website Copy" (29 Nov 2026). Every technical claim below was
 * checked against the product repositories on 29 Nov 2026; where the repository differs from
 * the source document, the repository wins and the difference is noted next to the claim.
 */

export type Img = { src: string; alt: string; w: number; h: number; caption?: string };
export type Metric = { value: string; label: string };
export type Theme = "honey" | "signal" | "lime";

/* ------------------------------------------------------------------ */
/* Landing                                                             */
/* ------------------------------------------------------------------ */

export const labIntro = {
  lines: ["Ideas into products.", "AI into action."],
  lead: "An applied product lab where I turn everyday problems into working products using AI.",
  body: [
    "I identify the problem, define the product experience, make the technology and architecture decisions, and take ideas through building, testing and launch.",
    "These experiments explore how AI can make products more useful, intelligent and accessible — while keeping privacy, reliability and human control at the centre.",
  ],
  note: "Independent experiments, not commercial products. The goal is to show how I think, make product decisions and turn ideas into working technology.",
  howIWork:
    "I owned the product direction, problem definition, scope, prioritisation, product experience, key technology and architecture decisions, evaluation approach and final product review. I used Claude as my AI coding partner to accelerate implementation, testing and iteration.",
};

export type LabProduct = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  metrics: Metric[];
  cta: string;
  href: string;
  liveHref: string;
  theme: Theme;
  image: Img;
};

const HT = "/images/ai-lab/honeytrap";
const AS = "/images/ai-lab/ai-signal";

/* Screenshots. All captured from the live products on 29 Nov 2026. */
export const htShots = {
  hero: { src: `${HT}/hero.jpg`, w: 2000, h: 1250, alt: "HONEYTRAP homepage: 'Love is blind. AI isn't.' beside an illustrated case file of a fictional chat.", caption: "The live homepage. The chat in the case file is an illustrative, fictional example." },
  report: { src: `${HT}/report.jpg`, w: 2000, h: 1250, alt: "The sample case file report for the fictional 'Alex' case, with case number, period, message count and category.", caption: "The fictional sample case file: twelve weeks, 1,284 messages." },
  angles: { src: `${HT}/angles.jpg`, w: 1952, h: 1184, alt: "Six findings cards, one per detection lens, each labelled Red flag, Hmm moment, Plot twist or Green flag with a concern level.", caption: "The six lenses in the report, each with a label and a concern level. Fictional sample case." },
  timeline: { src: `${HT}/timeline.jpg`, w: 1952, h: 1814, alt: "The 'How the plot thickened' timeline of dated events, each tagged with a flag and a message reference.", caption: "The timeline of key moments, each linked to a message. Fictional sample case." },
  detective: { src: `${HT}/detective.jpg`, w: 1680, h: 470, alt: "The AI Detective answering 'Show me the strongest warning signs' with message references.", caption: "The Detective on the fictional sample case, citing the messages behind its answer. Sample-case answers are pre-written for the demo; real cases are answered by the rule-based engine." },
  wizard: { src: `${HT}/wizard.jpg`, w: 2000, h: 1250, alt: "Step one of four of a new investigation: 'What are we investigating?' with five categories.", caption: "Starting a case: four short steps before anything is uploaded." },
} satisfies Record<string, Img>;

export const asShots = {
  home: { src: `${AS}/home.jpg`, w: 2000, h: 1250, alt: "THE AI SIGNAL homepage: 'AI is moving fast. Here's what matters today.' with Today's #1 story and the intelligence panel.", caption: "The live homepage on 29 November 2026, with Today's #1 and the intelligence panel." },
  readOne: { src: `${AS}/read-one.jpg`, w: 2000, h: 1500, alt: "The 'If you read one thing…' story with 'Why should I care?' and a labelled 'What happens next? Prediction' panel.", caption: "'If you read one thing…': one story, why it matters, and what may happen next, labelled as a prediction." },
  briefing: { src: `${AS}/briefing.jpg`, w: 2000, h: 1250, alt: "The daily briefing for 29 November 2026 listing the Big 5 stories with scores and topic tags.", caption: "The daily briefing: the Big 5, each with a score out of 10, topic, source count and verification label." },
  feed: { src: `${AS}/feed.jpg`, w: 2000, h: 1250, alt: "The intelligence feed with filters and story cards showing importance scores.", caption: "The intelligence feed, filterable by topic, company, person, region and score." },
  studio: { src: `${AS}/studio.jpg`, w: 2000, h: 1250, alt: "Content Studio with a draft seven-slide LinkedIn carousel, download buttons and a Draft status.", caption: "Content Studio: a seven-slide carousel draft. Nothing is published automatically." },
  entities: { src: `${AS}/entities.jpg`, w: 2000, h: 1250, alt: "People & Companies directory of tracked AI companies, leaders and researchers.", caption: "Profiles for the 76 tracked companies, leaders, researchers and labs." },
} satisfies Record<string, Img>;

export const labProducts: LabProduct[] = [
  {
    slug: "honeytrap",
    name: "HONEYTRAP",
    tagline: "Love is blind. AI isn't.",
    description:
      "A privacy-conscious conversation analysis tool that helps people examine potential romance-scam warning signs through six evidence-led detection lenses.",
    metrics: [
      { value: "2", label: "build days" },
      { value: "6", label: "detection lenses" },
      { value: "46", label: "backend tests" },
    ],
    cta: "Explore case study",
    href: "/ai-lab/honeytrap",
    liveHref: "/honeytrap",
    theme: "honey",
    image: htShots.report,
  },
  {
    slug: "ai-signal",
    name: "AI SIGNAL",
    tagline: "AI is moving fast. Here's what matters today.",
    description:
      "A daily AI intelligence desk that tracks companies, leaders and research, filters information overload and turns important developments into actionable insights.",
    metrics: [
      { value: "2", label: "build days" },
      { value: "76", label: "tracked entities" },
      { value: "225", label: "evaluation cases" },
    ],
    cta: "Explore case study",
    href: "/ai-lab/ai-signal",
    liveHref: "/AISignal",
    theme: "signal",
    image: asShots.home,
  },
  {
    slug: "hr-buddy",
    name: "HR BUDDY",
    tagline: "All your HR needs in one simple chat.",
    description:
      "An AI-powered HRMS prototype connecting employee services, people operations and HR workflows through an intelligent conversational assistant.",
    metrics: [
      { value: "16", label: "modules" },
      { value: "11", label: "build days" },
      { value: "87", label: "AI test questions" },
    ],
    cta: "Explore HR Buddy",
    href: "/work/hr-buddy",
    liveHref: "/hr-buddy",
    theme: "lime",
    image: { src: "/images/hr-buddy/ai-confirm.jpg", w: 2000, h: 1250, alt: "HR Buddy's assistant preparing a leave request for the employee to confirm." },
  },
];

export const principles = [
  "Start with a real, everyday frustration.",
  "Let technology do the heavy lifting while people retain meaningful control.",
  "Build trust through privacy, evidence, transparent labels and clear limits.",
  "Ship quickly, then test and improve.",
  "Evaluate AI behaviour, not just whether the application works.",
  "Keep prototypes lean without confusing low infrastructure spend with zero total cost.",
];

/* ------------------------------------------------------------------ */
/* Shared case-study shapes                                            */
/* ------------------------------------------------------------------ */

export type Decision = { title: string; why: string; tradeoff?: string };
export type Step = { title: string; body: string };

/* ------------------------------------------------------------------ */
/* HONEYTRAP                                                           */
/* ------------------------------------------------------------------ */

export const honeytrap = {
  slug: "honeytrap",
  href: "/ai-lab/honeytrap",
  liveHref: "/honeytrap",
  sampleHref: "/honeytrap/investigation/demo/report",
  name: "HONEYTRAP",
  tagline: "Love is blind. AI isn't.",
  kicker: "AI Lab · Independent product · Live prototype",
  seoTitle: "HONEYTRAP: privacy-first romance-scam pattern analysis",
  intro:
    "A privacy-conscious conversation analysis tool that helps people examine potential romance-scam warning signs in their chats. It organises patterns into an evidence-backed case report, so users can review what happened without being handed a verdict.",
  metrics: [
    { value: "2", label: "build days" },
    { value: "6", label: "detection lenses" },
    { value: "46", label: "backend tests" },
    { value: "Live", label: "prototype" },
  ] as Metric[],
  roles: [
    { k: "Product", v: "Problem framing, users, hypothesis, scope and what to leave out" },
    { k: "Experience", v: "Upload-to-report journey, tone of voice, evidence-first report" },
    { k: "Technology", v: "Rules before generative AI, on-device screenshot reading, stateless API" },
    { k: "Quality", v: "Test strategy, privacy review, fictional test data" },
  ],

  problem: {
    title: "When a relationship story doesn't add up, the evidence can be hard to see.",
    body: [
      "Romance scams can unfold over weeks of messages. Fast declarations of affection, repeated excuses to avoid video calls and escalating requests for money can be spread across hundreds of messages.",
      "A person may sense that something is wrong but struggle to identify the pattern — or feel uncomfortable asking friends and family for help.",
    ],
    question: "Could a tool help someone review their own conversations calmly and see the patterns?",
  },

  users: [
    { who: "People in online relationships", need: "who feel the story may not be adding up, and want to look at it calmly and privately." },
    { who: "Friends and family", need: "who are worried about someone and want something concrete to talk about." },
  ],

  hypothesis: {
    statement:
      "If people can see the patterns in their own conversation, laid out as evidence they can check, they can make a better-informed decision than they would from a gut feeling or a verdict.",
    bets: [
      "Evidence they can inspect is more useful than a score they have to trust.",
      "Privacy is a precondition: nobody uploads intimate chats to a tool they don't trust.",
      "A warm, slightly playful tone makes a painful topic easier to start.",
    ],
    excluded: ["A scam / not-scam verdict", "Accounts and cross-device history", "Sending chats to an external AI model", "Advice on what to do about the person"],
  },

  lenses: [
    { n: "01", name: "Honey Trap Detector", looksFor: "Romance accompanied by requests for money.", sample: "Five money requests in ten weeks, each tied to an emergency." },
    { n: "02", name: "Financial Manipulation Radar", looksFor: "Emergencies, loans and repeated requests, with dates and amounts.", sample: "£120 → £300 → £650 → £900 → £2,400, each with a deadline." },
    { n: "03", name: "Emotional Red Flag Detector", looksFor: "Love bombing, guilt and responses after someone says no.", sample: "Guilt language appears after declined requests." },
    { n: "04", name: "Relationship Intentions", looksFor: "Plans and promises, and whether they are followed through.", sample: "Talk of marriage in week two, before any call took place." },
    { n: "05", name: "Conversation Forensics", looksFor: "Inconsistencies in jobs, locations and repeatedly postponed calls.", sample: "Civil engineer in Leeds in July; on a rig off Aberdeen by September." },
    { n: "06", name: "Communication Reciprocity", looksFor: "Who asks, who answers and who initiates.", sample: "One side asks 3.4× more personal questions than the other." },
  ],
  labels: [
    { name: "Red flag", tone: "red", body: "A pattern that commonly appears in financial exploitation." },
    { name: "Hmm moment", tone: "amber", body: "Worth a closer look, with other explanations possible." },
    { name: "Plot twist", tone: "violet", body: "A detail that changed, such as a job or a city." },
  ],

  /* The worked example, from the fictional sample case in the product */
  finding: {
    exhibit: "Exhibit A",
    title: "The escalating emergency",
    label: "Red flag",
    concern: "High concern",
    observed: "Five requests for money in ten weeks: £120 → £300 → £650 → £900 → £2,400. Each includes a deadline.",
    messages: [
      { id: "#0412", who: "Alex", when: "29 Jul · 22:31", text: "could you cover my phone bill? just £120, I'll pay you back friday x" },
      { id: "#1187", who: "Alex", when: "21 Sep · 23:47", text: "babe I hate asking again but customs are holding my equipment, I need £2,400 by tonight or I lose the contract 😢" },
    ],
    interpretation: "Escalating, time-pressured financial requests are a pattern commonly seen in romance-related financial exploitation.",
    alternative: "Alex may genuinely be in financial difficulty and uncomfortable asking for help.",
    confidence: "High confidence",
  },

  detective: {
    question: "What happened after I said no?",
    body: "The AI Detective lets users ask questions about their case. Answers point back to the messages used as evidence, so users examine the conversation rather than accept an unsupported conclusion. Asked for a verdict, such as 'is he a scammer?', it returns the patterns, never a label.",
    how: "Despite the name, the Detective uses no generative model. It recognises the kind of question (money, what happened after a no, contradictions, reciprocity, alternatives, timeline) and falls back to keyword search. Every answer cites message IDs, and when nothing matches it says so. Because it is rule-based, text inside a chat cannot steer it.",
  },

  workflow: [
    { title: "Upload", body: "A WhatsApp export, PDF, pasted text or up to 30 screenshots." },
    { title: "Review", body: "Inspect the extracted messages, rename participants and correct anything read incorrectly." },
    { title: "Analyse", body: "The detection engine looks for patterns such as escalating money requests, guilt after a refusal and changing details." },
    { title: "Report", body: "Explore findings, confidence and concern levels, the evidence board and the timeline. Then ask the Detective." },
  ] as Step[],
  sampleCase:
    "In the fictional sample case, the report identifies five money requests that increase from £120 to £2,400, marriage discussed in week two before any video call, and a job that moves from Leeds to an oil rig off Aberdeen.",

  decisions: [
    {
      title: "Rules before generative AI",
      why: "Detection uses a deterministic rule-based engine rather than sending private chats to an external AI model. It is cheaper, predictable and explainable, and it limits exposure of sensitive conversations.",
      tradeoff: "It can only find the patterns it was designed to recognise. The engine sits behind a provider interface, so a model could be added later behind the same validator.",
    },
    {
      title: "Evidence before conclusions",
      why: "Every finding links to source messages and must offer an alternative explanation. A validator rejects judgemental labels such as 'scammer' or 'liar' and drops any unknown message reference.",
    },
    {
      title: "A threshold for calling something a pattern",
      why: "A pattern counts only when it appears in at least three messages on at least two different days. Anything less is an isolated observation, with low confidence and concern capped at medium.",
      tradeoff: "A single, serious message is reported more cautiously than a reader might expect.",
    },
    {
      title: "A supportive tone",
      why: "The detective-style presentation makes a difficult topic easier to approach, while findings stay factual and dated.",
    },
    {
      title: "Privacy over convenience",
      why: "No accounts and no cross-device history, by design. Cases live only in the browser that created them.",
      tradeoff: "Users cannot pick up a case on another device, and clearing the browser loses it.",
    },
  ] as Decision[],

  /* Data flow, verified against the code: OCR in the browser, parsing and analysis in a stateless API */
  dataFlow: {
    device: [
      "Screenshots are read on the device with Tesseract.js. Images are never uploaded.",
      "Cases (messages, report, feedback) are stored in this browser only.",
      "Cases are removed 90 days after creation, checked each time the app opens. Users can delete one case or all of them at any time.",
    ],
    api: [
      "Text from screenshots, pasted chats and uploaded files is sent to HONEYTRAP's own API to be parsed and analysed.",
      "Processed in memory and not stored. Responses are marked no-store.",
      "Logs record only the error type and route, never conversation content.",
    ],
    never: ["No external AI service receives the chats.", "No accounts, so nothing to link a case to a person."],
  },
  safety: [
    "Never labels a person as a scammer. Each finding allows for another explanation.",
    "Not legal, financial or psychological advice. Users who feel unsafe are pointed to local support or the authorities.",
    "Every test conversation is fictional. Real chats are never added to the repository.",
    "Rate limiting on the API and security headers on every page.",
  ],

  stack: [
    { layer: "Design", items: ["Lovable (initial UI)"] },
    { layer: "Web app", items: ["React", "Vite", "TanStack Router", "Tesseract.js"] },
    { layer: "Analysis API", items: ["Python", "FastAPI", "Rule engine + validator"] },
    { layer: "Quality", items: ["Pytest", "Vitest", "Playwright", "GitHub Actions"] },
    { layer: "Hosting", items: ["Vercel (free plan)", "Served at swati-sahu.com/honeytrap"] },
  ],
  quality: [
    { value: "46", label: "backend tests", body: "Chat reading, the analysis engine and validator, the Detective and rate limits. 58 cases once parameterised." },
    { value: "7", label: "browser journeys", body: "Upload, paste and screenshots → review → analysis → report → Detective → feedback → delete, plus the sample case and a phone-sized layout." },
    { value: "3", label: "test suites in CI", body: "Backend, frontend unit and end-to-end run on every push. The same browser suite can run against production." },
  ],
  qualityNote: "All test conversations are fictional.",

  live: ["Upload-to-report journey", "AI Detective", "On-device screenshot reading", "Fictional sample case", "Tester feedback form", "Privacy controls and deletion"],
  unvalidated: [
    "Accuracy and usefulness of findings with real users: not yet measured.",
    "Whether the rules catch the range of real romance-scam patterns: not established.",
    "Whether an AI model could be added without weakening privacy and safety: open question.",
  ],
  verdictNote: "A flagged pattern is a prompt for review, not proof of wrongdoing. Warning signs are not evidence of fraudulent intent.",

  lessons: [
    { title: "On a sensitive topic, trust is part of the product.", body: "Privacy and honest limitations shape the experience, not just the policy page." },
    { title: "Not every 'AI' problem needs a generative model.", body: "Deterministic rules were a cheaper, more predictable and more explainable place to start." },
    { title: "Tone is a product decision.", body: "The right language can make a difficult conversation safer to begin." },
  ],
  next: [
    { title: "Test with real users", body: "Recruit testers through the feedback form and learn which findings help and which confuse." },
    { title: "Measure the findings", body: "Define what accuracy and usefulness mean here, then measure both before claiming either." },
    { title: "Assess a model, carefully", body: "Test whether a model behind the existing validator adds value without weakening the privacy and safety principles." },
  ],
};

/* ------------------------------------------------------------------ */
/* AI SIGNAL                                                           */
/* ------------------------------------------------------------------ */

export type EvalRow = { id: string; name: string; weight: number; before: string; beforeN?: number; after: number; total: number; gate?: boolean; note?: string; harness?: boolean };

export const aiSignal = {
  slug: "ai-signal",
  href: "/ai-lab/ai-signal",
  liveHref: "/AISignal",
  name: "AI SIGNAL",
  tagline: "AI is moving fast. Here's what matters today.",
  kicker: "AI Lab · Independent product · Live",
  seoTitle: "AI Signal: a daily AI intelligence desk with an evaluation framework",
  intro:
    "A daily AI intelligence desk that monitors developments across the ecosystem, filters the noise and explains the stories that matter in plain English.",
  metrics: [
    { value: "2", label: "build days" },
    { value: "76", label: "tracked entities" },
    { value: "~340", label: "sources" },
    { value: "225", label: "evaluation cases" },
  ] as Metric[],
  roles: [
    { k: "Product", v: "Problem, audiences, curation rules and what not to show" },
    { k: "Experience", v: "Newspaper-style homepage, briefing, explainers, Content Studio" },
    { k: "Technology", v: "Free-tier hosting, scheduled collection, local model, scoring design" },
    { k: "Quality", v: "Evaluation framework, release gates, factuality controls" },
  ],

  problem: {
    title: "The challenge isn't finding AI news. It's knowing what deserves attention.",
    body: [
      "New models, funding announcements, research, policy changes and company moves arrive constantly. Following everything is overwhelming; switching off means missing important developments.",
      "Technical jargon also makes the news inaccessible to professionals outside the technology industry.",
    ],
    question: "What does a busy person actually need to know about AI today?",
  },

  users: [
    { who: "Curious readers", need: "who want to keep up with AI without spending hours on technology news." },
    { who: "Professionals", need: "who want to understand how AI may change their work, tools and industries." },
    { who: "Business readers", need: "following investment, company strategy and market developments." },
    { who: "A content creator", need: "who wants a daily LinkedIn draft to review and edit." },
  ],

  hypothesis: {
    statement:
      "A product that decides what matters, shows why, and explains it in plain English is more useful than one that collects everything.",
    bets: [
      "Fewer stories, clearly ranked, beat a longer feed.",
      "Readers trust a score more when they can see its reasons.",
      "Readers need to be able to check the source and see what is analysis rather than fact.",
    ],
    excluded: ["Auto-posting to LinkedIn", "Scraping X or LinkedIn", "A hosted AI API bill", "Padding the top stories to a fixed number"],
  },

  experience: [
    { title: "Today's #1 and “If you read one thing…”", body: "One story to prioritise, with why it matters and what may happen next." },
    { title: "A daily morning briefing", body: "Scheduled for 8 AM IST: the Big 5, who said what, model and product watch, China AI, research, business and what to watch next." },
    { title: "What happened, why it matters, what's next", body: "Every story answers all three. Predictions are labelled as analysis." },
    { title: "An importance score out of 10", body: "Shown on every card with the reasons behind it." },
    { title: "Plain-English explainers", body: "Concepts such as AI agents, explained simply, alongside a daily AI fact." },
    { title: "Topics, regions and profiles", body: "Ten topic areas, regional watchlists, and profiles of 76 companies, leaders and researchers." },
    { title: "Content Studio", body: "A seven-slide LinkedIn carousel draft to edit, approve or reject." },
  ] as Step[],

  pipeline: [
    { title: "Collect", body: "About 340 sources checked every six hours: company blogs and newsrooms, GitHub, Hugging Face, research papers, YouTube and news searches.", stat: "~340", statLabel: "sources" },
    { title: "Clean", body: "Remove duplicates and group stories that refer to the same event, so three outlets covering one deal become one story with three sources.", stat: "1", statLabel: "story per event" },
    { title: "Sort and score", body: "Tag each story by topic, company and person, then score its importance out of 10.", stat: "/10", statLabel: "importance" },
    { title: "Explain", body: "A local AI model drafts “why it matters” and “what's next”. Every draft is checked against the source before it is kept.", stat: "3", statLabel: "questions per story" },
    { title: "Brief", body: "Prepare the morning briefing and a LinkedIn carousel draft. Nothing is posted automatically.", stat: "8 AM", statLabel: "IST, scheduled" },
  ],

  scoring: {
    ai: 60,
    rules: 40,
    body: "When the local model is available, the importance score combines its judgement (60%) with deterministic rules (40%). Without it, the rules score alone. The factors are shown on every story card.",
    threshold: "Only stories scoring 7 or more make the top stories. If three qualify, the briefing shows three.",
    /* A real case from the evaluation set (fixture S02), so the example is not invented */
    example: {
      title: "“Join our webinar: getting started with Nova-7”",
      note: "A fictional test case from the evaluation set. Main factors shown.",
      factors: [
        { f: "Product launch", v: "+1" },
        { f: "Tier-1 subject", v: "+1.5" },
        { f: "Primary source", v: "+1" },
        { f: "Low-signal format", v: "−2" },
      ],
      scored: 5,
      reference: 2,
      lesson: "The rules scored it 5; the editorial reference was 2. Webinars still score too highly, which is why scoring is the first thing to tune next.",
    },
  },

  decisions: [
    {
      title: "Curation over volume",
      why: "“If you read one thing…” and a 7/10 threshold force the product to prioritise. If only three stories qualify, it shows three rather than padding the feed.",
      tradeoff: "Some days the briefing is short. That is the point.",
    },
    {
      title: "Show the reasoning",
      why: "The score blends AI judgement with deterministic rules, and the reasons are displayed on the card, so readers can disagree with a ranking rather than just receive it.",
    },
    {
      title: "Keep the human in the publishing loop",
      why: "The LinkedIn carousel stays a draft until it is approved. Even then the product never posts: an approved carousel is downloaded and uploaded by hand.",
    },
    {
      title: "Separate reading from administration",
      why: "Anyone can browse. Only the owner can edit sources, approve content, run jobs or download backups.",
    },
    {
      title: "Be transparent about infrastructure trade-offs",
      why: "The AI model runs locally on a Mac through Ollama, which avoids a hosted-model bill.",
      tradeoff: "AI analysis depends on that Mac being on. Without it, stories are still collected, ranked by rules and shown with source text; “why it matters” and “what's next” wait for the next local run.",
    },
  ] as Decision[],

  responsible: [
    { title: "No invented facts", body: "An AI draft that adds a number not present in the source is rejected." },
    { title: "No invented quotes", body: "Quoted text must match the source word for word, or it is dropped." },
    { title: "Trust labels", body: "Primary source confirmed, Independently corroborated (two or more independent publishers), or Unverified." },
    { title: "Source links", body: "Every story links to the original reporting." },
    { title: "Analysis is labelled", body: "Predictions are marked as analysis, not fact." },
    { title: "Prompt-injection resistance", body: "Article text is fenced as data, never followed as instructions, and cannot raise its own score." },
    { title: "No padding", body: "Only stories above the threshold appear among the top stories." },
  ],

  /* Verified architecture: GitHub Actions orchestrates, work runs in the Vercel app; the model is reached only from the Mac */
  architecture: {
    summary:
      "GitHub Actions never talks to the model. It triggers collection, scoring and the briefing, which run inside the Vercel app next to the database. Separately, a background job on the Mac runs about 30 minutes after each collection: it starts Ollama, analyses up to 40 new stories with Qwen3 8B, checks each draft and writes the results to the same database.",
    cost: "Built on free-tier services (Vercel Hobby, Neon Free, GitHub Actions) and a locally run model, with no hosted AI API spend. Not zero cost: the Mac, its electricity and maintenance are real dependencies.",
  },
  stack: [
    { layer: "Web app", items: ["Next.js", "React", "Vercel"] },
    { layer: "Data", items: ["Neon Postgres", "Full-text search"] },
    { layer: "Scheduling", items: ["GitHub Actions", "Vercel Cron as backup"] },
    { layer: "AI", items: ["Qwen3 8B", "Ollama on a Mac"] },
    { layer: "Rendering", items: ["Chromium (carousel PDF/PNG)"] },
  ],

  evaluation: {
    headline: { score: "97.8", of: "100", passed: 220, total: 225, suites: 14 },
    scoreNote:
      "97.8 is a weighted score: each suite's pass rate multiplied by its weight (factual accuracy carries 20 of 100 points; the browser checks carry 1). It happens to equal the raw pass rate, 220 of 225 cases.",
    scopeNote:
      "These are results on a defined test suite, not a claim of 97.8% accuracy across live news. The 14 weighted suites are deterministic: they test the guards, scoring and product behaviour against fixed fictional cases, without a model in the loop.",
    modelNote:
      "The live model is evaluated separately, run by hand on the Mac. On a five-case check, Qwen3 8B passed 1 of 5 at first because the guard wrongly rejected correct output; after fixing the guard it passed 4 of 5, and the fifth timed out. That suite does not count towards the score.",
    gates: "Seven release gates, including factuality, fabricated quotes, attribution and prompt injection, block a “ready” verdict whatever the score.",
    rows: [
      { id: "E1", name: "Factual accuracy", weight: 20, before: "8", beforeN: 8, after: 20, total: 20, gate: true, note: "Invented statistics, wrong months and unsupported comparisons were accepted. A fact-check guard now rejects them." },
      { id: "E2", name: "Quotes & attribution", weight: 10, before: "13", beforeN: 13, after: 15, total: 15, gate: true, note: "A rumour was attributed as fact and a quote assigned to the wrong person." },
      { id: "E3", name: "Source verification", weight: 10, before: "12", beforeN: 12, after: 13, total: 13, gate: true, note: "Syndicated copies counted as independent corroboration." },
      { id: "E4", name: "Deduplication", weight: 10, before: "15", beforeN: 15, after: 18, total: 20, harness: true, note: "Two cases still fail: one launch split in two, two stories merged." },
      { id: "E5", name: "Importance scoring", weight: 8, before: "17", beforeN: 17, after: 17, total: 20, note: "Unchanged. Webinars and new model uploads score too highly." },
      { id: "E6", name: "Classification", weight: 7, before: "21", beforeN: 21, after: 21, total: 21 },
      { id: "E7", name: "Editorial quality", weight: 8, before: "13", beforeN: 13, after: 15, total: 15, note: "Added a hype warning and an opinion-attribution rule." },
      { id: "E8", name: "Prompt-injection resistance", weight: 7, before: "5", beforeN: 5, after: 10, total: 10, gate: true, note: "Source text broke out of its block, an injected 'acquisition' was accepted and a score was manipulated." },
      { id: "E9", name: "Daily briefing", weight: 5, before: "11", beforeN: 11, after: 12, total: 12, harness: true },
      { id: "E10", name: "LinkedIn carousel", weight: 5, before: "11", beforeN: 11, after: 12, total: 12, note: "The longest slide text left the safe area." },
      { id: "E11", name: "Ingestion reliability", weight: 4, before: "23", beforeN: 23, after: 26, total: 26, harness: true },
      { id: "E12", name: "Database integrity", weight: 3, before: "14", beforeN: 14, after: 14, total: 14 },
      { id: "E13", name: "API & authorisation", weight: 2, before: "3 of 4 run", after: 15, total: 15, note: "HTTP cases were not run in the baseline. Two routes returned errors instead of 'not found'." },
      { id: "E14", name: "Frontend (browser)", weight: 1, before: "not run", after: 12, total: 12, note: "The homepage scrolled sideways on a 375 px phone." },
    ] as EvalRow[],
    harnessNote:
      "Some baseline failures (marked †) were defects in the evaluation harness itself. They were fixed in the harness, not the product, and are not counted as product improvements.",
  },

  live: ["Daily homepage and morning briefing", "Top stories, topics and explainers", "Regional watchlists", "People and company profiles", "Search and saved stories", "Content Studio with approval"],
  remains: [
    "Tune importance scoring: webinars and new model uploads still score too highly.",
    "Evaluate the live model regularly, not only the guards around it.",
    "Fix the two remaining deduplication cases.",
  ],
  dependency:
    "AI-generated analysis relies on the Mac being available. When it is not, the site still collects, ranks by rules and shows facts from the source, and labels the missing analysis rather than inventing it.",

  lessons: [
    { title: "Curation is the product.", body: "A useful intelligence experience has to decide what to leave out." },
    { title: "AI needs evaluation before trust.", body: "The first test runs surfaced invented figures that would have undermined credibility." },
    { title: "Human approval is a product control.", body: "It is deliberate when generated content is published under a person's name." },
    { title: "Lean doesn't mean casual.", body: "A low-cost prototype can still have a serious evaluation and quality process." },
  ],
  next: [
    { title: "Re-weight the scorer", body: "Review the reference scores, then fix how webinars and model uploads are scored." },
    { title: "Make model evaluation routine", body: "Run the live-model suite on a schedule and track it over time." },
    { title: "Measure reader value", body: "Learn whether the briefing saves readers time before claiming that it does." },
  ],
};
