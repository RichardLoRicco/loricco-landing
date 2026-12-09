import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageChrome from "./PageChrome";
import Footer from "./Footer";
import Reveal from "./Reveal";
import SiteFrame from "./SiteFrame";
import { liveApps, apps, counts, spell } from "../lib/apps";
import { formatShortDate, readingTime } from "../lib/dates";
import { projects } from "../lib/projects";
import { engagementSteps, services, type Service } from "../lib/services";
import { getPostsForService, type Post } from "@/content/posts";
import {
  BUSINESS_ID,
  DEFAULT_OG_IMAGE,
  EMAIL,
  SITE_NAME,
  absoluteUrl,
} from "../lib/site";

const spellCap = (n: number) => {
  const w = spell(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
};

export function buildServiceMetadata(service: Service): Metadata {
  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: service.href },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: service.href,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

function WebsitesProof() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="section-band"
    >
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Selected work</p>
          <h2 id="proof-heading" className="mt-2 balance">
            Recent client websites and AI workflows
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
            Production sites rebuilt from scratch with ongoing hosting,
            publishing, and search upkeep, alongside a real operational AI
            workflow.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-16 lg:gap-20">
          {projects.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <article
                key={project.host}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <Reveal className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
                  <SiteFrame project={project} />
                </Reveal>

                <Reveal
                  delay={60}
                  className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
                >
                  <h3 className="text-2xl md:text-[1.75rem]">{project.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                    {project.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[var(--rule-color)] py-4 sm:grid-cols-3">
                    {project.details.map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-xs text-[var(--text-muted)]">{label}</dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--text-primary)] tabular">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {project.lighthouseNote && (
                    <p className="meta mt-4">{project.lighthouseNote}</p>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>

        <Reveal>
          <article className="card-surface mt-16 grid gap-6 p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
            <div>
              <p className="eyebrow-label">AI workflow example</p>
              <h3 className="mt-2 text-xl">
                Human-in-the-loop bookkeeping, invoicing, and sales-tax automation
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                A detailed look at how I run scheduled AI agents against Mercury
                and QuickBooks to reconcile deposits, draft invoices, and
                prepare monthly Connecticut sales-tax worksheets while keeping
                human sign-off before anything is filed or sent.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/blog/how-i-automated-my-bookkeeping-invoicing-and-reporting"
                className="btn btn-secondary"
              >
                Read the walkthrough &rarr;
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function StartupsProof() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="section-band"
    >
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Engineering &amp; product track record</p>
          <h2 id="proof-heading" className="mt-2 balance">
            Hands-on shipping across web, iOS, and AI
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
            Built for founders who want one operator who can design the system,
            write production code, and model the business without agency
            handoffs.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <article className="card-surface flex h-full flex-col p-6">
              <p className="eyebrow-label">AI infrastructure &amp; open source</p>
              <h3 className="mt-2 text-xl">Mastra, Nimbus, and Mozilla Firefox</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                Shipped AI infrastructure and observability work at Mastra,
                co-created the open-source Nimbus NLP deployment framework on
                AWS (CDK, Docker, Lambda, API Gateway), and contributed to
                Mozilla Firefox WebExtensions APIs and test infrastructure.
              </p>
            </article>
          </Reveal>

          <Reveal delay={50}>
            <article className="card-surface flex h-full flex-col p-6">
              <p className="eyebrow-label">Production AI systems</p>
              <h3 className="mt-2 text-xl">Agent workflows with human guardrails</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                Built full-stack RAG applications, automated publishing
                pipelines, and scheduled financial-reconciliation agents
                connecting banking, accounting, and browser workflows with
                explicit approval gates.
              </p>
              <div className="mt-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                <Link
                  href="/blog/how-i-automated-my-bookkeeping-invoicing-and-reporting"
                  className="link-accent"
                >
                  Read the automation walkthrough &rarr;
                </Link>
              </div>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="card-surface flex h-full flex-col p-6">
              <p className="eyebrow-label">Technical &amp; commercial stack</p>
              <h3 className="mt-2 text-xl">Engineering paired with MBA &amp; finance</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                Daily production stack across TypeScript, React, Next.js,
                Node.js, PostgreSQL, AWS, Swift/SwiftUI, and LLM APIs, paired
                with a UConn MBA, Lehigh finance degree, and Connecticut bar
                admission for pricing, unit economics, and investor materials.
              </p>
            </article>
          </Reveal>
        </div>

        {/* Shipped iPhone apps strip */}
        <Reveal>
          <div className="mt-14 border-t border-[var(--rule-color)] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3>Shipped iPhone apps</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {spellCap(counts.live)} native apps live on the App Store, built and maintained
                  in-house end-to-end from SwiftUI architecture and
                  subscriptions through App Store review.
                </p>
              </div>
              <Link href="/apps" className="link-accent text-sm font-medium">
                View all {apps.length} apps &rarr;
              </Link>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {liveApps.map((app) => (
                <li key={app.slug}>
                  <a
                    href={app.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-2.5 transition-colors hover:border-[var(--border-strong)]"
                    aria-label={`${app.name} on the App Store (opens in a new tab)`}
                  >
                    <span className="block h-10 w-10 shrink-0 overflow-hidden rounded-[9px] border border-[var(--border)]">
                      <Image
                        src={app.icon}
                        alt=""
                        width={40}
                        height={40}
                        sizes="40px"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="truncate text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {app.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CounselProof() {
  const topics = [
    {
      label: "Software & web systems",
      detail:
        "Explaining how web applications, mobile apps, APIs, databases, and cloud platforms actually operate, and evaluating whether a technical claim holds up against the architecture.",
    },
    {
      label: "AI tools & outputs",
      detail:
        "Breaking down how large language models, automated tools, and AI pipelines work in plain English, including failure modes, verification limits, and vendor claims.",
    },
    {
      label: "Digital records & discovery",
      detail:
        "Reviewing technical discovery, carrier and platform records, timestamps, metadata, and logs, and summarizing in writing what the records establish and where gaps remain.",
    },
    {
      label: "Legal research & drafting",
      detail:
        "Focused statutory and case-law research, written research memoranda, and contract drafting delivered directly to the supervising attorney.",
    },
  ];

  return (
    <section
      aria-labelledby="proof-heading"
      className="section-band"
    >
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Technical &amp; legal surface area</p>
          <h2 id="proof-heading" className="mt-2 balance">
            Where engineering fluency meets legal analysis
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
            Consulting matters for counsel remain strictly confidential and are
            never listed as case studies. Here is the technical and legal ground
            I cover behind the scenes.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {topics.map((topic, i) => (
            <Reveal key={topic.label} delay={i * 40}>
              <article className="card-surface flex h-full flex-col p-6">
                <h3 className="text-xl">{topic.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                  {topic.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <dl className="mt-12 grid gap-6 border-y border-[var(--rule-color)] py-6 md:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--text-muted)]">Credentials</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                Connecticut-admitted attorney (J.D., magna cum laude; LL.M.),
                MBA, and full-stack software engineer.
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--text-muted)]">Posture</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                Behind-the-scenes work product for the hiring attorney. No court
                appearances, no testimony.
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--text-muted)]">Confidentiality</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                Conflict check before confidential details are shared; client
                matters stay private.
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceStructuredData({ service }: { service: Service }) {
  const url = absoluteUrl(service.href);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/#services") },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        description: service.description,
        url,
        audience: {
          "@type": "Audience",
          audienceType: service.audience,
        },
        provider: { "@id": BUSINESS_ID },
        areaServed: [
          { "@type": "State", name: "Connecticut" },
          { "@type": "Country", name: "United States" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: service.metaTitle,
        description: service.metaDescription,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: [{ "@id": `${url}#service` }, { "@id": `${url}#faq` }],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

function RelatedWriting({ posts }: { posts: readonly Post[] }) {
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="related-writing-heading"
      className="section-band"
    >
      <div className="page-gutter">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Related writing</p>
            <h2 id="related-writing-heading" className="mt-2 balance">
              Working notes on this work
            </h2>
          </div>
          <Link href="/blog" className="link-accent text-sm font-medium">
            All working notes &rarr;
          </Link>
        </div>

        <ol className="post-ledger mt-10" aria-label="Related working notes">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 40}>
                <article className="post-row">
                  <div className="post-row-when">
                    <time className="meta" dateTime={post.publishedAt}>
                      {formatShortDate(post.publishedAt)}
                    </time>
                    <span className="meta">{readingTime(post.wordCount)}</span>
                  </div>
                  <div>
                    {post.series && (
                      <p className="eyebrow-label mb-2">{post.series}</p>
                    )}
                    <h3 className="post-row-title">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="post-row-link"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                      {post.description}
                    </p>
                  </div>
                  <div className="post-row-tags">
                    <p className="post-row-tags-label text-xs text-[var(--text-muted)]">
                      Topics
                    </p>
                    <ul className="tag-list" aria-label="Tags">
                      {post.tags.map((tag) => (
                        <li key={tag} className="tag-item">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function ServicePage({ service }: { service: Service }) {
  const otherServices = services.filter((s) => s.slug !== service.slug);
  const relatedPosts = getPostsForService(service.slug);

  return (
    <>
      <PageChrome />
      <main id="main-content" className="relative overflow-x-clip">
        {/* Hero */}
        <section aria-labelledby="service-title" className="py-16 md:py-24">
          <div className="page-gutter">
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--text-muted)]">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href="/" className="hover:text-[var(--text-primary)]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#services" className="hover:text-[var(--text-primary)]">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[var(--text-secondary)]">
                  {service.title}
                </li>
              </ol>
            </nav>

            <div className="mt-8 max-w-3xl">
              <p className="eyebrow-label animate-enter">{service.audience}</p>
              <h1
                id="service-title"
                className="mt-3 balance animate-enter enter-delay-1"
              >
                {service.heroHeadline}
              </h1>
              <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-[var(--text-secondary)] pretty">
                {service.heroSubhead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3 animate-enter enter-delay-2">
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary"
                >
                  {service.ctaLabel}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a href="#scope" className="btn btn-secondary">
                  Review scope
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Scope & Fit */}
        <section
          id="scope"
          aria-labelledby="scope-heading"
          className="section-band"
        >
          <div className="page-gutter">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Scope</p>
              <h2 id="scope-heading" className="mt-2 balance">
                What this covers
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {service.highlights.map((item, i) => (
                <Reveal key={item.lead} delay={i * 40}>
                  <article className="card-surface flex h-full flex-col p-6">
                    <h3 className="text-xl">{item.lead}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                      {item.detail}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* When this is a good fit + Boundary/Ownership */}
            <div className="mt-14 grid gap-10 border-t border-[var(--rule-color)] pt-10 lg:grid-cols-2 lg:gap-12">
              <Reveal>
                <div>
                  <h3 className="text-xl">When this is a strong fit</h3>
                  <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.fitPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span className="pretty">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={50}>
                <div className="card-surface p-6">
                  <h3 className="text-xl">{service.boundaryHeading}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                    {service.note}
                    {service.referral && (
                      <>
                        {" "}
                        {service.referral.before}
                        <a
                          href={service.referral.href}
                          className="link-ink"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {service.referral.linkText}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                        {service.referral.after}
                      </>
                    )}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Curated proof for this buyer only */}
        {service.proofKind === "websites" && <WebsitesProof />}
        {service.proofKind === "startups" && <StartupsProof />}
        {service.proofKind === "counsel" && <CounselProof />}

        {/* Related writing (hidden when no posts match this service) */}
        <RelatedWriting posts={relatedPosts} />

        {/* How an engagement starts */}
        <section
          aria-labelledby="process-heading"
          className="section-band"
        >
          <div className="page-gutter">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Process</p>
              <h2 id="process-heading" className="mt-2 balance">
                How an engagement starts
              </h2>
            </div>

            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {engagementSteps.map((item) => (
                <li key={item.step}>
                  <div className="flex items-baseline gap-2.5">
                    <span className="meta text-[var(--accent)]">{item.step}</span>
                    <h3 className="text-lg">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQs & Direct Contact */}
        <section aria-labelledby="faq-heading" className="section-band">
          <div className="page-gutter">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
              <div>
                <p className="eyebrow-label">Questions</p>
                <h2 id="faq-heading" className="mt-2 balance">
                  Common questions
                </h2>
                <dl className="mt-8 flex flex-col gap-7">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border-t border-[var(--border)] pt-5 first:border-t-0 first:pt-0"
                    >
                      <dt
                        className="text-lg font-medium text-[var(--text-primary)]"
                        style={{ fontFamily: "var(--ff-display)" }}
                      >
                        {faq.question}
                      </dt>
                      <dd className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col gap-8">
                <div className="card-surface p-6 md:p-8">
                  <p className="eyebrow-label">Start a conversation</p>
                  <h3 className="mt-2 text-2xl">{service.ctaLabel}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                    Write with what you&apos;re working on and your general
                    timeline. I typically reply within one business day.
                  </p>
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.title)}`}
                    className="btn btn-primary mt-6"
                  >
                    {EMAIL}
                  </a>
                  <p className="mt-6 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    Writing to me doesn&apos;t make me your lawyer. If it&apos;s
                    about a legal matter, please leave out confidential details
                    until we&apos;ve spoken.
                  </p>
                </div>

                <div className="border-t border-[var(--rule-color)] pt-6">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Other services
                  </p>
                  <ul className="mt-3 flex flex-col gap-3">
                    {otherServices.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={other.href}
                          className="group block rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
                        >
                          <p className="text-xs text-[var(--accent)]">
                            {other.audience}
                          </p>
                          <p className="mt-1 text-base font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                            {other.title} &rarr;
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ServiceStructuredData service={service} />
    </>
  );
}
