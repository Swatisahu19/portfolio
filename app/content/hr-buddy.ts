import type { Check } from "./types";

/**
 * HR Buddy: case study (/work/hr-buddy), linked from the AI Lab.
 *
 * Source of truth: "HR Buddy features, AI and technology" (15 Nov 2026).
 * Rules for this file:
 *  - Every number restates that document. No adoption, accuracy, revenue or
 *    user figures exist for HR Buddy, so none are published.
 *  - HR Buddy is an independent product on synthetic data, separate from the
 *    in-house HRMS initiative listed under the HT Media role.
 *  - No build durations, build dates or development-tool credits (audit, 29 Nov 2026).
 *  - Built-but-not-connected (Anthropic adapter) and not-built items (Google
 *    Chat, SSO/MFA, sending notifications) are always labelled as such.
 */

export const HRB_SOURCE: Check = { status: "verified", source: "HR Buddy features, AI and technology (15 Nov 2026)" };

export const hrBuddy = {
  slug: "hr-buddy",
  kicker: "AI Lab · Independent product · AI-powered HRMS",
  title: "HR Buddy: Rethinking Enterprise HR Through AI",
  titleLines: ["HR Buddy: Rethinking", "Enterprise HR Through AI"],
  statement:
    "An end-to-end HRMS with an AI assistant that can answer, prepare and route HR requests, but never act beyond the permissions of the person asking.",
  context: "Independent product · live on synthetic data",
  role: "Product owner: vision, requirements, architecture decisions, AI design, evaluation and launch",
  productType: "Enterprise HRMS with an AI assistant",
  liveUrl: "/hr-buddy",
  liveUrlDisplay: "swati-sahu.com/hr-buddy",
  /** The repository is private: visitors request access through the contact form */
  accessHref: "/?topic=hr-buddy-access#contact",
  accessLabel: "Request code access",
  caseHref: "/work/hr-buddy",
  statusNote: "The live demo runs on synthetic data behind an access code. Code access is available on request.",
  /* Selected Work card (project 05). Product facts, not business outcomes: HR Buddy runs on synthetic data. */
  index: "05",
  cardKicker: "Independent AI product · 0→1",
  cardTitle: "Designing and Building an AI-Powered HRMS",
  cardContext:
    "HR Buddy is a working HRMS I took from product definition to a live product: employee self-service, manager workflows and HR administration across 16 modules, with an AI assistant that answers questions and prepares requests for employees to confirm.",
  cardRoles: [
    { k: "Product strategy", v: "Vision, hypothesis, PRDs and phased scope" },
    { k: "Product execution", v: "Architecture decisions, workflow design, testing and launch" },
    { k: "AI design", v: "What the assistant may see and do, safeguards, and an 87-question evaluation set" },
  ],
  cardFacts: [
    "41 permission-checked read tools; the assistant prepares requests but never submits them",
    "Sensitive HR data (salary, ratings, disciplinary) never reaches the model",
  ],
  summary:
    "HR Buddy: a 16-module HRMS with an AI assistant that answers from live HR data and acts only within the employee's own permissions. Product strategy, AI safeguards, architecture and evaluation.",
};

/* ------------------------------------------------------------------ */
/* Screenshots: captured from a local run of the app on synthetic data */
/* ------------------------------------------------------------------ */

export type Shot = { src: string; alt: string; caption: string; w: number; h: number };
const S = (file: string, alt: string, caption: string): Shot => ({ src: `/images/hr-buddy/${file}.jpg`, alt, caption, w: 2000, h: 1250 });

export const shots = {
  dashboard: S("employee-dashboard", "HR Buddy employee home: leave balance, today's shift, requests in progress, pending tasks, goals and upcoming holidays", "Employee home: balances, today's shift, requests in approval, tasks and goals in one view."),
  leave: S("leave", "HR Buddy leave balances: twelve leave types with available, accrued, used and pending days", "Leave: balances by type, with accrual, usage and pending days."),
  attendance: S("attendance", "HR Buddy attendance calendar for the month", "Attendance: geofenced check-in and a month calendar with hours, holidays, absences to regularise and WFH days."),
  goals: S("goals", "HR Buddy goals page: an OKR plan with weighted goals, plan check and manager check-ins", "Goals: a weighted OKR plan, plan check and manager check-ins."),
  approvals: S("manager-approvals", "HR Buddy manager approvals queue with leave, work-from-home, confirmation and exit clearance items", "Manager: one queue for leave, WFH, confirmations and exit clearances."),
  admin: S("admin-ai", "HR Buddy admin console: the HR Buddy AI switches, with every tool listed with what it reads and who it is offered to", "Admin console: a switch for the assistant and one for each tool, with what it reads and who may use it."),
  chat: S("ai-chat", "HR Buddy AI chat panel answering a leave balance question beside the employee home", "HR Buddy AI answering from live leave data, with a link to the matching screen."),
  confirm: S("ai-confirm", "HR Buddy AI confirmation card for a prepared casual leave request, with Confirm and submit and Cancel buttons", "A prepared leave request. Nothing is submitted until the employee presses Confirm."),
};

/** Shown under the AI screenshots: they come from a local run, not production */
export const localRunNote =
  "Captured from a local run on synthetic data, where a rule-based mock stands in for the model and labels its answers “Simulated”. Production runs Google Gemini Flash-Lite; the screens, tools and confirmation card are the same.";

/* ------------------------------------------------------------------ */
/* Case study                                                           */
/* ------------------------------------------------------------------ */

export const opportunity = {
  hypothesis:
    "Traditional HRMS platforms often make employees navigate multiple modules and approval workflows for everyday tasks. Checking a balance, applying for a day off or raising a payroll question can each mean a different screen, form and approver.",
  question: "What if one platform covered the whole employee journey, and an assistant could turn a plain question into the right answer or a ready-to-confirm request?",
  pillars: [
    { who: "Employees", what: "Manage their workplace journey in one place: time, leave, requests, goals, documents and help." },
    { who: "Managers", what: "See their team and act on approvals, reviews and check-ins without hunting across modules." },
    { who: "HR administrators", what: "Configure organisation, policies, workflows and forms without code changes." },
    { who: "AI", what: "Make HR interactions more accessible and actionable, inside the same permissions as the person asking." },
  ],
};

export const experiences = [
  {
    id: "employee",
    label: "Employee experience",
    shot: shots.leave,
    items: ["Home and profile", "Attendance", "Leave", "Work from home", "Helpdesk", "Policies", "Documents", "Performance", "Goals and KPIs", "Requests and approvals"],
  },
  {
    id: "manager",
    label: "Manager experience",
    shot: shots.approvals,
    items: ["Team visibility", "Attendance and leave approvals", "WFH approvals", "Performance reviews", "Goals and check-ins", "Team workflows"],
  },
  {
    id: "admin",
    label: "HR & admin experience",
    shot: shots.admin,
    items: [
      "Organisation structure",
      "Employee master",
      "Role and permission management",
      "Onboarding",
      "Lifecycle management",
      "Workflow and form builders",
      "Leave and attendance policies",
      "Salary slips",
      "Policy library",
      "Integrations and audit controls",
    ],
  },
] as const;

/** The 16 modules, as listed in the source document */
export const modules: { name: string; detail: string; phase: "Core HR" | "Added in Phase 2" }[] = [
  { phase: "Core HR", name: "Organisation", detail: "Companies, business units, 9-level departments, designations, locations and grades. CSV import, effective-dated history." },
  { phase: "Core HR", name: "Employee master", detail: "Profiles with local-language names, education, experience and custom fields with per-role view and edit." },
  { phase: "Core HR", name: "Access and roles", detail: "Standard and custom roles with scoped grants, restricted super admin and logged proxy-as-user." },
  { phase: "Core HR", name: "Platform", detail: "Rule-based scopes, versioned form builder, 5-step approval flow builder, delegation, SLA reminders and escalation." },
  { phase: "Core HR", name: "Onboarding", detail: "Candidate tracker, secure candidate portal, sign-offs, background verification via REST and signed webhook." },
  { phase: "Core HR", name: "Lifecycle", detail: "Probation and confirmation, notice period by level, resignation, exit clearance and full-and-final inputs." },
  { phase: "Core HR", name: "Attendance", detail: "Policies by scope, shifts, geofences, browser GPS check-in, regularisation, comp-off rules and roster." },
  { phase: "Core HR", name: "Leave", detail: "12 leave types, accrual, carry forward, encashment caps, blackout dates and a leave simulator." },
  { phase: "Core HR", name: "Performance", detail: "OKR plans with weighted goals, cascade, check-ins, six-step review cycles and calibration." },
  { phase: "Core HR", name: "Integrations", detail: "Monthly payroll file, master-data change feed, public read-only API with OAuth and daily scheduled jobs." },
  { phase: "Added in Phase 2", name: "HR helpdesk", detail: "Tickets to HR, payroll or IT, with queues, response targets, two-level escalation and reopen." },
  { phase: "Added in Phase 2", name: "Work from home", detail: "Policies by scope, rule checks with a preview, approval through the flow engine." },
  { phase: "Added in Phase 2", name: "Salary slips", detail: "One encrypted PDF per employee per month; every opening is audited." },
  { phase: "Added in Phase 2", name: "Policy library", detail: "Versioned policies, published only after a second person approves, with full-text search." },
  { phase: "Added in Phase 2", name: "Goals and KPIs", detail: "KPI goals with baseline, target and calculated achievement, evidence, alignment and a KPI library." },
  { phase: "Added in Phase 2", name: "HR Buddy AI", detail: "The assistant panel and its admin console." },
];

export const chatbotVsAssistant = {
  chatbot: [
    "Answers from a fixed FAQ or a document index",
    "Knows policy, not your balance, your requests or your team",
    "Hands you a link and leaves the form to you",
    "Often runs with its own service account and broad access",
  ],
  assistant: [
    "Answers from live application data through 41 read tools",
    "Context-aware: your leave, attendance, goals, tickets and approvals",
    "Prepares the leave, WFH or helpdesk request, checked by the module's own rules",
    "Acts only as you, with your permissions, and never submits on its own",
  ],
};

export const aiCapabilities = [
  { k: "41", label: "Read tools", detail: "Profile, directory, organisation, documents, leave, attendance, comp-offs, WFH, requests, approvals, goals, KPIs, reviews, lifecycle, onboarding, helpdesk and policies." },
  { k: "EN · हिं", label: "English and Hindi", detail: "Answers in the language the employee writes in." },
  { k: "3", label: "Prepared actions", detail: "Leave request, WFH request and helpdesk ticket, each checked by the module's own preview rules." },
  { k: "10 min", label: "Action expiry", detail: "A confirmation card expires after 10 minutes. The assistant can cancel its own open card when asked." },
  { k: "By role", label: "Suggested prompts", detail: "Prompts change with the user's role and permissions, for example approvals for managers and queues for helpdesk agents." },
  { k: "Admin", label: "AI administration", detail: "A global switch and one per tool, a daily token limit, conversation retention, usage by day and by tool, and an exportable action log." },
];

/** Interactive workflow: the example is the leave request shown in the screenshots */
export const aiFlow = [
  { title: "Employee asks", body: "“Apply for casual leave tomorrow.”", tag: "Chat panel" },
  { title: "AI identifies intent", body: "A leave application for one day of casual leave.", tag: "Model" },
  { title: "Retrieves permitted context", body: "Balance and policy, read through the same API routes as the Leave screen, as this employee.", tag: "Read tools" },
  { title: "Validates with business rules", body: "The Leave module's own preview rules: working days charged, balance after approval, blackout dates.", tag: "Module rules" },
  { title: "Prepares the action", body: "A card with type, dates, days charged and balance after approval. Not submitted.", tag: "Prepared, not sent" },
  { title: "Employee reviews", body: "The card shows exactly what will be sent and to whom, and expires in 10 minutes.", tag: "Human in the loop" },
  { title: "Confirms or cancels", body: "Only the employee's Confirm click submits it, after a check that nothing changed and a guard against double submission.", tag: "Employee decides" },
];

export const safeguards = [
  { title: "Existing user permissions are enforced", body: "Every tool calls the real HR Buddy route as the signed-in user, so permissions, scopes, validation and audit are the screens' own." },
  { title: "AI uses existing application routes", body: "There is no separate AI back door. Tools go through the same API every screen uses, each registered with a required permission." },
  { title: "No independent database access", body: "The assistant has no connection to the database of its own. It can never see more than the user could." },
  { title: "No direct AI writes", body: "Write tools can only prepare. Submission happens only on the Confirm button." },
  { title: "Human confirmation required", body: "The employee reviews every prepared request and confirms or cancels it." },
  { title: "Sensitive data excluded", body: "Salary, compensation, ratings and disciplinary data never reach the model. A second filter drops any such field from every tool result." },
  { title: "Least-data access", body: "Each tool returns only named fields. Personal details, document content and review answers are never returned." },
  { title: "Prompt-injection safeguards", body: "Tool results are treated as data, never as instructions." },
  { title: "Auditable AI actions", body: "Every tool call is logged with a reference to the audit entries it caused. Changes made through the assistant are marked as such." },
  { title: "Duplicate-submission protection", body: "Confirm checks the details were not changed and guards against submitting twice." },
  { title: "Rate and token limits", body: "6 tool calls and 45 seconds per turn, 30 messages a minute per user, and a daily token ceiling with an alert at 80%." },
];


export const validation = [
  { k: "87", label: "AI evaluation questions", detail: "67 used while tuning and 20 held out. Run against the real chat API with network access blocked, measuring intent, completion and logging." },
  { k: "15", label: "End-to-end demo workflows", detail: "Walked through on production. The walkthrough found three wording issues the automated suite had missed." },
  { k: "20", label: "Test files", detail: "Including a route × persona permission check across every API route." },
  { k: "CI", label: "Typecheck, tests and AI evaluation", detail: "GitHub Actions on every push and pull request." },
  { k: "Additive", label: "Production releases", detail: "Every release applies additive migrations only; a database with data is never dropped or reseeded." },
];

/** How the product was run: method, not dates */
export const method = [
  { title: "Requirements as a catalogue", body: "Every requirement has an ID by area, from organisation and access to leave and performance. The assistant has its own PRD and use-case catalogue, mapped to the tools it needs, with a gap analysis before build." },
  { title: "Scope written down, including what is out", body: "The build plan records what was removed from version 1 and every deviation, such as SSO, MFA and OCR being simulated or not built." },
  { title: "Evaluation before launch", body: "87 questions, 67 used while tuning and 20 held out, so phrasing the build never saw shows where answers stop generalising. They run against the real chat API in CI." },
  { title: "Production discipline", body: "An acceptance check per phase, a rehearsal against a copy of the production database with a restore point, and an end-to-end walkthrough before sign-off." },
];

export const lessons = [
  { title: "Requirements quality decides product quality", body: "When scope drifted, I revised the PRD and rebuilt from it rather than patching. The clearer the requirement, the fewer wrong turns." },
  { title: "Architecture decisions matter more, not less", body: "Choosing early that every route declares a permission, and that the assistant uses those same routes, is what made a safe assistant possible later without a rewrite." },
  { title: "Enterprise AI needs permission boundaries", body: "An assistant that answers HR questions is easy. One that cannot see or do more than the person using it has to be designed in from the start." },
  { title: "Each layer of testing catches something different", body: "Type checks, a permission matrix, an evaluation set and a production walkthrough each found issues the others missed." },
];

/** The 16 modules grouped by what they do for the organisation */
export const moduleGroups = [
  { group: "Organisation & access", names: ["Organisation", "Employee master", "Access and roles"] },
  { group: "Employee lifecycle", names: ["Onboarding", "Lifecycle"] },
  { group: "Time & attendance", names: ["Attendance", "Leave", "Work from home"] },
  { group: "Performance", names: ["Performance", "Goals and KPIs"] },
  { group: "Employee services", names: ["HR helpdesk", "Salary slips", "Policy library"] },
  { group: "Platform, integrations & AI", names: ["Platform", "Integrations", "HR Buddy AI"] },
];

/** Product decisions: what the assistant may do, what it may see, and how production is treated */
export const productDecisions = [
  { title: "What the assistant may do", body: "Read through the user's own routes, prepare three kinds of request, and never submit. That boundary was a product decision, not a technical default." },
  { title: "What the model may never see", body: "Salary, compensation, ratings and disciplinary data are excluded, with a second filter on every tool result." },
  { title: "Which model, where", body: "Gemini's free tier is acceptable only because the data is synthetic. Before real employee data, it must move to a paid tier with a data-processing agreement or be switched off." },
  { title: "How production is treated", body: "Migrations are additive, and a database with data is never dropped or reseeded. Production refuses resets." },
  { title: "Decisions left open on purpose", body: "Whether non-managers may list teammates through the assistant is still an open permission question, so the assistant does not do it." },
];

export const tradeoffs = [
  { title: "Breadth vs hardening", body: "I prioritised a complete employee journey over enterprise hardening. SSO, live notifications, load testing and an accessibility audit are scheduled, not built." },
  { title: "Free model vs data protection", body: "A free-tier model keeps running costs at zero, and is the reason only synthetic data is allowed." },
  { title: "Provider choice vs lock-in", body: "An Anthropic adapter was built and tested behind the same interface but left unconnected, so switching needs a key and a setting, not code." },
  { title: "Breadth vs depth", body: "16 modules show the shape of a full HRMS. Some Phase 2 items from the PRD, such as a report builder and dashboards, were deliberately left out." },
];

/** What is real today, what stands in for something, and what is still ahead */
export const status = {
  live: [
    "16 HRMS modules with screens, APIs and tests",
    "HR Buddy AI on Google Gemini Flash-Lite",
    "Neon Postgres in production, with daily scheduled jobs",
    "CI: typecheck, tests and AI evaluation on every push",
  ],
  simulated: [
    "All people, policies and numbers are synthetic",
    "Demo personas, behind an access code, stand in for SSO and MFA",
    "Email and push are captured in an outbox, not sent",
    "A rule-based mock replaces the model in local development and tests",
    "The Anthropic Claude adapter is built and tested, not connected",
  ],
};

export const maturityNote = "Not yet tested with real users or customer research, so no adoption or AI accuracy figure is claimed.";

export const nextSteps = [
  "Real SSO and MFA",
  "Live email and push notifications",
  "Google Chat integration",
  "Mobile applications",
  "OCR in onboarding",
  "Reporting and dashboards",
  "Load and penetration testing",
  "Accessibility audit",
];
