/*
  The four service lines: one source for the visible Services section,
  StructuredData JSON-LD offer catalog, and /llms.txt.

  Compliance boundaries (CT Rule 7.1 / 7.2 / PB § 2-28A):
  - LoRicco & Co. is a consulting and software business, not a law firm.
  - Through LoRicco & Co., legal research and contract drafting are offered to law firms only.
  - Business and startup work explicitly states it is not legal advice; separate legal
    representation for Connecticut business/contract matters routes through The LoRicco Law Firm
    (kept out of JSON-LD Offer descriptions via `referral`).
*/

export type Service = {
  id: string;
  group: "core" | "specialist";
  title: string;
  /** Short label for mailto links and subject lines. */
  short: string;
  /** Concise summary rendered visibly. */
  summary: string;
  /** Optional closing sentence with a link (rendered visibly, omitted from LoRicco & Co. JSON-LD Offers). */
  referral?: { before: string; linkText: string; href: string; after: string };
  /** Optional scannable deliverables for the core lines. */
  highlights?: string[];
  /** Full plain-text description for JSON-LD and /llms.txt. */
  description: string;
  /** Optional secondary link beside the email CTA. */
  seeAlso?: { href: string; label: string };
};

export const services: Service[] = [
  {
    id: "websites-and-apps",
    group: "core",
    title: "Websites and apps",
    short: "websites or apps",
    summary:
      "Website rebuilds for law firms and local businesses, plus custom web and iPhone apps. Domain, code, content, and developer accounts stay in your name.",
    highlights: [
      "SEO-safe rebuilds that inventory and preserve existing URLs and search rankings",
      "Ongoing hosting, local SEO, and AI-search visibility",
      "For law firms: attorney-written legal articles cited to primary sources and drafted with attorney-advertising rules in mind, built for search visibility and ready for your firm's review before publishing",
      "Custom web and iPhone apps, including App Store review and launch",
    ],
    description:
      "Website rebuilds for law firms and local businesses, plus custom web and iPhone apps. Every rebuild starts with an inventory of existing URLs and search rankings so equity is preserved, followed by optional ongoing maintenance, local SEO, AI-search visibility, and regular publishing. For law firms, that includes attorney-written legal articles cited to primary sources and drafted with attorney-advertising rules in mind, ready for your firm's review before publishing. For iPhone apps, I handle App Store review and launch. Domain, code, content, and developer accounts stay in your name.",
    seeAlso: { href: "/apps", label: "View shipped apps" },
  },
  {
    id: "ai-training-and-integration",
    group: "core",
    title: "AI training and integration",
    short: "AI work",
    summary:
      "Practical AI training and working automations built around how your team operates, including where current tools fall short.",
    highlights: [
      "Hands-on sessions for attorneys, small-business teams, and engineers, with a written guide",
      "Confidentiality and ethics guardrails for law firms adopting AI tools",
      "Workflow systems for intake, scheduling, routine admin, and AI-assisted engineering",
    ],
    description:
      "Practical AI training for lawyers, small-business teams, and engineers, including where the tools fail and, for law firms, what client confidentiality requires, with a written guide after each session. I also build AI systems for day-to-day intake, scheduling, and routine admin, and set up AI-assisted development workflows for engineering teams.",
  },
  {
    id: "legal-and-technical-work",
    group: "specialist",
    title: "Legal and technical work for law firms",
    short: "law-firm work",
    summary:
      "Law firms can bring me in for legal research, research memos, and contract drafting. When a case turns on digital evidence, I review discovery, interpret carrier and platform records, and explain in writing what the records show. I work for the hiring attorney with work-product protection in mind and don't appear in court or testify. I'm admitted in Connecticut, and through LoRicco & Co. I take this work only from law firms.",
    description:
      "Law firms can bring me in for legal research, research memos, and contract drafting. When a case turns on digital evidence, I review discovery, interpret carrier and platform records, and explain in writing what the records show. I work for the hiring attorney with work-product protection in mind and don't appear in court or testify. I'm admitted in Connecticut, and through LoRicco & Co. I take this work only from law firms.",
  },
  {
    id: "business-and-startup-work",
    group: "specialist",
    title: "Business and startup work",
    short: "business or startup work",
    summary:
      "Early-stage execution for founders and small businesses launching something new: scoping and building v1 web, iPhone, or AI products, acting as product manager, setting up AI-assisted engineering workflows, and building financial models, pitch decks, and go-to-market plans. Through LoRicco & Co., this is business and technical work, not legal advice.",
    referral: {
      before:
        "If you also need a Connecticut attorney for business or contract matters, I can handle that through ",
      linkText: "The LoRicco Law Firm",
      href: "https://loriccolaw.com/",
      after:
        " in New Haven, where I practice, under its own engagement. When a different firm is a better fit, I can refer you to another lawyer.",
    },
    description:
      "Early-stage execution for founders and small businesses launching something new: scoping and building v1 web, iPhone, or AI products, acting as product manager, setting up AI-assisted engineering workflows, and building financial models, pitch decks, and go-to-market plans. Through LoRicco & Co., this is business and technical work, not legal advice.",
  },
];

export const engagementSteps = [
  {
    step: "01",
    title: "Short call",
    body: "We talk through what you need fixed or built, your timeline, and whether the scope fits.",
  },
  {
    step: "02",
    title: "Written review",
    body: "You get a written assessment before any build starts: a website findings report, a product or MVP scope, or a technical memo.",
  },
  {
    step: "03",
    title: "Build and upkeep",
    body: "Once approved, I build and ship the work, with optional monthly hosting, publishing, and search upkeep afterward.",
  },
] as const;
