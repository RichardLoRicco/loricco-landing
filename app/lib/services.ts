/*
  The three service lanes: one source for the visible Services section,
  StructuredData JSON-LD offer catalog, and /llms.txt.

  Compliance boundaries (CT Rule 7.1 / 7.2 / PB § 2-28A):
  - LoRicco & Co. is a consulting and software business, not a law firm.
  - Through LoRicco & Co., technical and legal consulting for counsel is offered to law firms only.
  - Startup and product work explicitly states it is business and technical work, not legal advice;
    separate legal representation for Connecticut business/contract matters routes through
    The LoRicco Law Firm (kept out of JSON-LD Offer descriptions via `referral`).
*/

export type ServiceHighlight = {
  lead: string;
  detail: string;
};

export type Service = {
  id: string;
  /** Buyer-lane eyebrow shown above the title. */
  audience: string;
  title: string;
  /** Primary email CTA label. */
  ctaLabel: string;
  /** Concise one-sentence summary rendered visibly. */
  summary: string;
  /** Scannable structured deliverables. */
  highlights: ServiceHighlight[];
  /** Ownership or compliance boundary note shown below the highlights. */
  note: string;
  /** Optional closing sentence with a link (rendered visibly, omitted from LoRicco & Co. JSON-LD Offers). */
  referral?: { before: string; linkText: string; href: string; after: string };
  /** Full plain-text description for JSON-LD and /llms.txt. */
  description: string;
  /** Optional secondary link beside the email CTA. */
  seeAlso?: { href: string; label: string };
};

export const services: Service[] = [
  {
    id: "websites-search-and-ai",
    audience: "For law firms and local businesses",
    title: "Websites, search, and AI",
    ctaLabel: "Discuss websites and AI",
    summary:
      "Search-ready websites, ongoing visibility, and practical AI adoption, handled by one principal who understands both the code and the rules.",
    highlights: [
      {
        lead: "SEO-safe website rebuilds",
        detail:
          "Full URL inventories and redirect mapping so existing search equity carries over at launch.",
      },
      {
        lead: "Hosting, local SEO, and AI search",
        detail:
          "Ongoing technical maintenance and search upkeep so the site compounds instead of going stale.",
      },
      {
        lead: "Attorney-written legal content",
        detail:
          "Primary-source articles for law firms, drafted with attorney-advertising rules in mind and ready for firm review before publishing.",
      },
      {
        lead: "AI training and operational workflows",
        detail:
          "Hands-on sessions with written guides, confidentiality guardrails for law firms, and human-in-the-loop automations for intake, scheduling, and admin.",
      },
    ],
    note: "Domain, code, content, and analytics remain in your name from day one.",
    description:
      "Search-ready website rebuilds, ongoing local SEO and AI-search visibility, and practical AI training and workflow automation for law firms and local businesses. Every rebuild inventories existing URLs and rankings to preserve search equity. For law firms, ongoing plans include attorney-written legal articles cited to primary sources and drafted with attorney-advertising rules in mind, ready for firm review before publishing, plus confidentiality guardrails for AI adoption. Domain, code, content, and analytics remain in the client's name.",
    seeAlso: { href: "#work", label: "See client websites" },
  },
  {
    id: "software-product-and-execution",
    audience: "For startups and product teams",
    title: "Software, product, and execution",
    ctaLabel: "Discuss software and startup work",
    summary:
      "Zero-to-one product builds, AI engineering, and commercial foundations without handoffs between product, finance, and code.",
    highlights: [
      {
        lead: "Web, iPhone, and AI products",
        detail:
          "Scoping and shipping production TypeScript and Next.js apps, native SwiftUI iPhone apps through App Store review, and LLM workflows.",
      },
      {
        lead: "Hands-on product management",
        detail:
          "Turning an early concept or backlog into clear architecture, priorities, and a shipping cadence.",
      },
      {
        lead: "AI-assisted engineering workflows",
        detail:
          "Team training and tooling standards grounded in where current models accelerate delivery and where they break down.",
      },
      {
        lead: "Business foundations",
        detail:
          "Financial models, pitch decks, and go-to-market plans built alongside the product instead of in a separate silo.",
      },
    ],
    note: "Through LoRicco & Co., this is business and technical work, not legal advice.",
    referral: {
      before:
        "If you also need a Connecticut attorney for business or contract matters, I can handle that through ",
      linkText: "The LoRicco Law Firm",
      href: "https://loriccolaw.com/",
      after:
        " in New Haven under its own engagement, or refer you to another lawyer.",
    },
    description:
      "Zero-to-one product execution for startups and product teams: scoping and shipping TypeScript/Next.js web apps, native SwiftUI iPhone apps (including App Store review and launch), and production LLM workflows; hands-on product management; AI-assisted engineering workflows and training; and financial models, pitch decks, and go-to-market plans. Through LoRicco & Co., this is business and technical work, not legal advice.",
    seeAlso: { href: "/apps", label: "View shipped apps" },
  },
  {
    id: "technical-and-legal-consulting",
    audience: "For law firms",
    title: "Technical and legal consulting",
    ctaLabel: "Inquire about law-firm consulting",
    summary:
      "Behind-the-scenes technical translation and contract legal support for hiring attorneys on matters where technology is part of the case.",
    highlights: [
      {
        lead: "Plain-English technical consulting",
        detail:
          "Translating software architecture, AI systems, internet infrastructure, and technical concepts into clear written analysis so non-technical attorneys can evaluate facts and spot weak technical claims.",
      },
      {
        lead: "Digital evidence and discovery review",
        detail:
          "Examining technical discovery, interpreting carrier and platform records, and documenting what the records show.",
      },
      {
        lead: "Contract legal research and drafting",
        detail:
          "Legal research, research memoranda, and contract drafting delivered directly to the hiring attorney.",
      },
    ],
    note: "I work for the hiring attorney with work-product protection in mind and do not appear in court or testify. Admitted in Connecticut; through LoRicco & Co., this work is available to law firms only.",
    description:
      "Behind-the-scenes technical consulting and contract legal support for hiring attorneys: translating software architecture, AI systems, and technical concepts into plain-English analysis for non-technical attorneys; reviewing technical discovery and interpreting carrier and platform records; and handling legal research, research memoranda, and contract drafting. Delivered to the hiring attorney with work-product protection in mind, with no court appearances or testimony. Admitted in Connecticut; through LoRicco & Co., available to law firms only.",
  },
];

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
