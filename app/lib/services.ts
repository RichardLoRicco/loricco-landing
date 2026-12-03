/*
  The three service lanes: one source for the homepage Services router,
  the dedicated /services/* subpages, StructuredData JSON-LD, sitemap, and /llms.txt.

  Compliance boundaries (CT Rule 7.1 / 7.2 / PB § 2-28A):
  - LoRicco & Co. is a consulting and software business, not a law firm.
  - Through LoRicco & Co., technical and legal consulting for counsel is offered to law firms only.
  - Startup and product work explicitly states it is business and technical work, not legal advice;
    separate legal representation for Connecticut business/contract matters routes through
    The LoRicco Law Firm (kept out of JSON-LD Offer descriptions via `referral`).
*/

export type ServiceSlug =
  | "websites-and-ai"
  | "startups"
  | "law-firm-consulting";

export type ServiceHighlight = {
  lead: string;
  detail: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: ServiceSlug;
  href: `/services/${ServiceSlug}`;
  /** Buyer-lane eyebrow shown above the title. */
  audience: string;
  title: string;
  /** Compact link label for footer navigation. */
  navLabel: string;
  /** Homepage router CTA text. */
  exploreLabel: string;
  /** Direct email CTA label on the subpage. */
  ctaLabel: string;
  /** Two-sentence summary for the homepage router card. */
  summary: string;
  /** Compact one-line ownership/compliance note for the homepage card. */
  homeNote: string;
  /** Subpage metadata (no dash punctuation, advertising-compliant). */
  metaTitle: string;
  metaDescription: string;
  /** Subpage hero copy written strictly for this buyer. */
  heroHeadline: string;
  heroSubhead: string;
  /** Structured deliverables shown on the subpage. */
  highlights: ServiceHighlight[];
  /** Self-qualification scenarios shown on the subpage. */
  fitPoints: string[];
  /** Ownership or compliance heading and full note on the subpage. */
  boundaryHeading: string;
  note: string;
  /** Optional closing sentence with a link (rendered visibly, omitted from LoRicco & Co. JSON-LD Offers). */
  referral?: { before: string; linkText: string; href: string; after: string };
  /** Buyer-specific FAQs rendered visibly and as FAQPage JSON-LD. */
  faqs: ServiceFaq[];
  /** Full plain-text description for JSON-LD OfferCatalog and /llms.txt. */
  description: string;
  /** Which curated proof block to render on the subpage. */
  proofKind: "websites" | "startups" | "counsel";
};

export const services: Service[] = [
  {
    slug: "websites-and-ai",
    href: "/services/websites-and-ai",
    audience: "For law firms and local businesses",
    title: "Websites, search, and AI",
    navLabel: "Websites & AI",
    exploreLabel: "Explore websites and AI",
    ctaLabel: "Discuss websites and AI",
    summary:
      "SEO-safe website rebuilds, ongoing local SEO and AI-search visibility, legal content drafted by a Connecticut attorney and approved by your firm, and practical AI training and workflow automations. Built by one principal who understands both the engineering and the rules.",
    homeNote:
      "Domain, code, content, and analytics remain in your name from day one.",
    metaTitle:
      "Websites, Search Visibility, and AI Systems for Law Firms and Businesses | LoRicco & Co.",
    metaDescription:
      "SEO-safe website rebuilds, local SEO, AI-search visibility, legal content drafted by a Connecticut attorney and approved by your firm, and practical AI training and workflow automation for law firms and local businesses in Connecticut and beyond.",
    heroHeadline:
      "Websites, search visibility, and practical AI for law firms and local businesses",
    heroSubhead:
      "Outdated websites quietly cost established practices calls, and ad-hoc AI use creates unnecessary risk. I rebuild sites from scratch without losing search standing, keep them compounding after launch, and set up practical AI training and workflows built around how your team actually operates.",
    highlights: [
      {
        lead: "SEO-safe website rebuilds",
        detail:
          "Full URL inventories, 301 redirect mapping, structured data, and fast Next.js builds so existing search equity carries over at launch.",
      },
      {
        lead: "Ongoing hosting, local SEO, and AI search",
        detail:
          "Managed hosting, technical maintenance, Google Business Profile upkeep, and answer-first page structure so search engines and AI tools accurately cite your business.",
      },
      {
        lead: "Attorney-written legal content",
        detail:
          "For law firms: researched articles cited to primary statutes and cases, drafted with attorney-advertising rules in mind and staged for firm review before publishing.",
      },
      {
        lead: "AI training and operational workflows",
        detail:
          "Hands-on sessions with written guides, confidentiality and ethics guardrails for law firms, and human-in-the-loop automations for intake, scheduling, and routine admin.",
      },
    ],
    fitPoints: [
      "Your current WordPress or Squarespace site looks dated, loads slowly on mobile, or fails to convert local searches into phone calls.",
      "You run a law firm and want consistent legal publishing without handing compliance-sensitive copy to a generic marketing agency.",
      "Your team is experimenting with AI tools informally and needs clear confidentiality guardrails, training, or reliable automations with human sign-off.",
    ],
    boundaryHeading: "Ownership and control",
    note: "Domain, source code, content, analytics, and accounts stay in your name from day one. You are never locked into a proprietary platform or agency account.",
    faqs: [
      {
        question: "Will rebuilding our website hurt our existing Google rankings?",
        answer:
          "Preserving existing search standing is the first step of every rebuild. Before writing new code, I inventory every live URL, map 301 redirects for any changed paths, carry over structured data and metadata, and verify indexing in Google Search Console at launch.",
      },
      {
        question: "Who owns the website, code, and domain?",
        answer:
          "You own everything from day one, including the domain, source code repository, written content, analytics, and hosting accounts. If you ever decide to move the site elsewhere, you take the entire codebase with you.",
      },
      {
        question: "How do you handle attorney-advertising rules for law firm blogs?",
        answer:
          "Every legal article is written and reviewed with Connecticut attorney-advertising rules in mind, grounded in primary statutes and court decisions, and staged for your firm's review and approval before anything goes live.",
      },
      {
        question: "What does AI training or workflow automation look like in practice?",
        answer:
          "Training sessions are hands-on and tailored to your staff, covering real daily tasks, where current models fail, and confidentiality boundaries for client data, followed by a written guide. Workflow automations keep a human approval step before anything reaches a client, vendor, or filing portal.",
      },
    ],
    description:
      "Search-ready website rebuilds, ongoing local SEO and AI-search visibility, and practical AI training and workflow automation for law firms and local businesses. Every rebuild inventories existing URLs and rankings to preserve search equity. For law firms, ongoing plans include attorney-written legal articles cited to primary sources and drafted with attorney-advertising rules in mind, ready for firm review before publishing, plus confidentiality guardrails for AI adoption. Domain, code, content, and analytics remain in the client's name.",
    proofKind: "websites",
  },
  {
    slug: "startups",
    href: "/services/startups",
    audience: "For startups and product teams",
    title: "Software, product, and execution",
    navLabel: "Startups",
    exploreLabel: "Explore startup work",
    ctaLabel: "Discuss software and startup work",
    summary:
      "Zero-to-one web, iPhone, and AI product builds, hands-on product management, AI-assisted engineering workflows, and financial models, pitch decks, and go-to-market plans without handoffs across separate vendors.",
    homeNote:
      "Business and technical work, not legal advice. Separate Connecticut legal work available through The LoRicco Law Firm.",
    metaTitle:
      "Startup Software, Product, and AI Execution | LoRicco & Co.",
    metaDescription:
      "Zero-to-one web, iPhone, and AI software builds, hands-on product management, AI-assisted engineering workflows, financial models, and go-to-market execution for startups and product teams.",
    heroHeadline:
      "Zero-to-one software, product execution, and AI engineering for startups",
    heroSubhead:
      "Early-stage teams lose months handing work back and forth between product, finance, and engineering. Combining software engineering with an MBA and legal training, I scope and build v1 web, iPhone, and AI products, set up AI-assisted engineering workflows, and build the commercial foundations alongside the code.",
    highlights: [
      {
        lead: "Web, iPhone, and AI products",
        detail:
          "Scoping and shipping production TypeScript and Next.js applications, native SwiftUI iPhone apps through App Store review and subscriptions, and LLM-powered workflows.",
      },
      {
        lead: "Hands-on product management",
        detail:
          "Turning an early concept or crowded backlog into a clean technical architecture, tight v1 scope, and disciplined shipping cadence.",
      },
      {
        lead: "AI-assisted engineering workflows",
        detail:
          "Training engineering teams on practical AI development tooling, review standards, and where current models help versus where they introduce subtle bugs.",
      },
      {
        lead: "Business foundations",
        detail:
          "Financial models, unit economics, pitch decks, and go-to-market plans built alongside the product rather than in a separate silo.",
      },
    ],
    fitPoints: [
      "You are a founder who needs a technical partner to scope and ship a credible v1 web, iPhone, or AI product without assembling a three-vendor agency stack.",
      "Your product already exists, but roadmap decisions, engineering velocity, and commercial modeling are pulling in different directions.",
      "Your engineering team wants structured, production-safe adoption of AI coding and agent tools rather than ad-hoc prompting.",
    ],
    boundaryHeading: "Scope and legal boundary",
    note: "You own the source code, infrastructure, developer accounts, and business artifacts from day one. Through LoRicco & Co., this is business and technical work, not legal advice.",
    referral: {
      before:
        "If you also need a Connecticut attorney for business or contract matters, I can handle that through ",
      linkText: "The LoRicco Law Firm",
      href: "https://loriccolaw.com/",
      after:
        " in New Haven under its own engagement, or refer you to another lawyer.",
    },
    faqs: [
      {
        question: "Do you write production code yourself or only advise?",
        answer:
          "I write and ship the production code myself. My stack spans TypeScript, React, Next.js, Node.js, PostgreSQL, AWS, Swift and SwiftUI for native iOS, and modern LLM APIs, backed by prior work on AI infrastructure at Mastra, the open-source Nimbus NLP framework, and Mozilla Firefox WebExtensions.",
      },
      {
        question: "How are startup engagements structured?",
        answer:
          "Engagements start with a discovery call and a written scope before build work begins. Depending on what you need, work can be structured as a scoped fixed-fee build, an hourly product and engineering engagement, or a defined training workshop for an existing team.",
      },
      {
        question: "Do we own the code, repositories, and App Store accounts?",
        answer:
          "Yes. Code lives in your repositories and apps publish under your developer accounts from day one, with clean documentation so your team or future hires can take over smoothly.",
      },
      {
        question: "Can you also handle legal work for our startup?",
        answer:
          "LoRicco & Co. is a software and consulting business, not a law firm, so work done through LoRicco & Co. is strictly business and technical. If you need a Connecticut attorney for entity, contract, or business matters, I can handle that separately through The LoRicco Law Firm under its own engagement, or refer you to another firm.",
      },
    ],
    description:
      "Zero-to-one product execution for startups and product teams: scoping and shipping TypeScript/Next.js web apps, native SwiftUI iPhone apps (including App Store review and launch), and production LLM workflows; hands-on product management; AI-assisted engineering workflows and training; and financial models, pitch decks, and go-to-market plans. Through LoRicco & Co., this is business and technical work, not legal advice.",
    proofKind: "startups",
  },
  {
    slug: "law-firm-consulting",
    href: "/services/law-firm-consulting",
    audience: "For law firms",
    title: "Technical and legal consulting",
    navLabel: "Law-firm consulting",
    exploreLabel: "Explore law-firm consulting",
    ctaLabel: "Inquire about law-firm consulting",
    summary:
      "Behind-the-scenes technical consulting that translates software, AI, and digital evidence into plain English for non-technical attorneys, alongside contract legal research, memoranda, and contract drafting.",
    homeNote:
      "Work-product focused, non-testifying, Connecticut-admitted. Available to law firms only.",
    metaTitle:
      "Technical Consulting and Contract Legal Support for Law Firms | LoRicco & Co.",
    metaDescription:
      "Behind-the-scenes technical consulting, digital evidence and discovery review, and contract legal research and drafting for hiring attorneys. Available to law firms only.",
    heroHeadline:
      "Technical consulting and contract legal support for hiring attorneys",
    heroSubhead:
      "When a case or transaction turns on software, AI, internet infrastructure, or digital records, non-technical attorneys should not have to guess at what the technology actually does. I work behind the scenes for hiring counsel to translate technical concepts into clear written analysis, review technical discovery, and handle legal research and drafting.",
    highlights: [
      {
        lead: "Plain-English technical consulting",
        detail:
          "Explaining software architecture, AI systems, cloud services, and technical concepts as they apply to a matter so attorneys can evaluate the facts, spot weak technical claims, and make informed strategy decisions.",
      },
      {
        lead: "Digital evidence and discovery review",
        detail:
          "Examining technical discovery, interpreting carrier, platform, and application records, and documenting in plain language what the underlying data actually shows.",
      },
      {
        lead: "Contract legal research and drafting",
        detail:
          "Legal research, written research memoranda, and contract drafting delivered directly to the supervising hiring attorney.",
      },
    ],
    fitPoints: [
      "Your matter involves software, websites, mobile apps, AI tools, or electronic records and you want an attorney who can read the technical material and explain it clearly.",
      "You received bulky technical discovery or carrier/platform data and need a clear written breakdown of what the records support and what gaps remain.",
      "Your firm needs reliable, behind-the-scenes legal research, a research memorandum, or contract drafting on a defined issue without adding full-time headcount.",
    ],
    boundaryHeading: "Confidentiality and engagement boundaries",
    note: "I work strictly for the hiring attorney with work-product protection in mind, keep all consulting matters confidential, and never list counsel engagements in marketing or case studies. I do not appear in court or testify. Admitted in Connecticut; through LoRicco & Co., this work is available to law firms only.",
    faqs: [
      {
        question: "Do you appear in court or serve as a testifying expert witness?",
        answer:
          "No. My role is behind-the-scenes consulting and written work product delivered directly to the hiring attorney. I do not enter appearances, argue motions, or testify.",
      },
      {
        question: "What kinds of technical issues can you help translate for a case?",
        answer:
          "Broadly anything involving modern software, web and mobile applications, databases, cloud infrastructure, AI and LLM systems, electronic records, and carrier or platform data. The goal is to turn dense technical artifacts into clear, accurate analysis that a non-technical attorney can act on.",
      },
      {
        question: "Who supervises the work and owns the client relationship?",
        answer:
          "The hiring attorney stays responsible for the representation, supervises the work, and maintains the client relationship. Every deliverable is prepared for the hiring attorney's review, with conflict checks run before confidential facts are shared.",
      },
      {
        question: "Do you take legal consulting work directly from individuals or businesses?",
        answer:
          "No. Through LoRicco & Co., technical consulting for litigation and contract legal research and drafting are offered to law firms only. Please omit confidential matter details from an initial email until we have spoken and cleared conflicts.",
      },
    ],
    description:
      "Behind-the-scenes technical consulting and contract legal support for hiring attorneys: translating software architecture, AI systems, and technical concepts into plain-English analysis for non-technical attorneys; reviewing technical discovery and interpreting carrier and platform records; and handling legal research, research memoranda, and contract drafting. Delivered to the hiring attorney with work-product protection in mind, with no court appearances or testimony. Admitted in Connecticut; through LoRicco & Co., available to law firms only.",
    proofKind: "counsel",
  },
];

export function getServiceBySlug(slug: ServiceSlug): Service {
  const found = services.find((s) => s.slug === slug);
  if (!found) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return found;
}

export const engagementSteps = [
  {
    step: "01",
    title: "Discovery call",
    body: "We review what needs to be built, fixed, or analyzed, your timeline, and whether the scope is a fit.",
  },
  {
    step: "02",
    title: "Written assessment and scope",
    body: "Before build work begins, you receive a concrete document with clear pricing: a website findings report, a product or MVP scope, a training plan, or a research scope.",
  },
  {
    step: "03",
    title: "Execution and ongoing support",
    body: "Once approved, I build and deliver the work. Websites and ongoing teams can add monthly hosting, publishing, and search upkeep afterward.",
  },
] as const;
