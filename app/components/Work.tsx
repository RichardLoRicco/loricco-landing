import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SiteFrame from "./SiteFrame";
import { apps, liveApps } from "../lib/apps";

export type Project = {
  name: string;
  url: string;
  host: string;
  fullPage: string;
  /** Pixel height of the capture (all captures are 1000px wide). */
  fullPageHeight: number;
  fullPageAlt: string;
  description: string;
  /** Verified mobile Lighthouse summary where measured. */
  lighthouseNote?: string;
  details: [string, string][];
};

/*
  Shipped client websites. Consulting matters for counsel stay confidential
  and are never listed here.
*/
const projects: Project[] = [
  {
    name: "Omni Physical & Aquatic Therapy",
    url: "https://www.omnicanhelp.com/",
    host: "omnicanhelp.com",
    fullPage: "/work/omni-full.jpg",
    fullPageHeight: 3281,
    fullPageAlt:
      "Homepage of omnicanhelp.com, headed Physical therapy, aquatic therapy and chiropractic care, with its services, warm-water pool, and five Connecticut offices",
    description:
      "Physical therapy, aquatic therapy, and chiropractic practice with five Connecticut offices. Replaced an aging Squarespace site with a bilingual English and Spanish Next.js build designed so patients can find the nearest clinic and call directly. I continue to handle hosting, weekly articles, and local search.",
    lighthouseNote:
      "Mobile Lighthouse (Oct 2026): 97 Performance · 100 Accessibility · 100 Best Practices · 100 SEO",
    details: [
      ["Launched", "Aug 2026"],
      ["Languages", "English, Spanish"],
      ["Ongoing", "Hosting, content, SEO"],
    ],
  },
  {
    name: "The LoRicco Law Firm",
    url: "https://loriccolaw.com/",
    host: "loriccolaw.com",
    fullPage: "/work/loriccolaw-full.jpg",
    // Stops above the firm's verdicts block so those results do not read as LoRicco & Co.'s.
    fullPageHeight: 1330,
    fullPageAlt:
      "Top of the loriccolaw.com homepage, headed Three generations of New Haven attorneys, above a photo of the firm's attorneys",
    description:
      "General practice law firm in New Haven since 1956, where I'm an attorney (a separate business from LoRicco & Co.). Rebuilt the legacy site in English and Spanish while preserving existing URLs, added local town pages, and launched a legal blog of statute- and case-cited articles that I write and review as an attorney at the firm, built to answer the questions Connecticut clients actually search.",
    lighthouseNote:
      "Mobile Lighthouse (Oct 2026): 99 Performance · 100 Accessibility · 100 Best Practices · 100 SEO",
    details: [
      ["Launched", "May 2026"],
      ["Languages", "English, Spanish"],
      ["Ongoing", "Hosting, content, SEO"],
    ],
  },
  {
    name: "Chaz Esposito / Mack Is Back",
    url: "https://chazesposito.com/",
    host: "chazesposito.com",
    fullPage: "/work/chazesposito-full.jpg",
    fullPageHeight: 2281,
    fullPageAlt:
      "Homepage of chazesposito.com featuring performer and producer Chaz Esposito at the piano and his four live productions including Mack Is Back and Legends of the '60s",
    description:
      "Performer and producer Chaz Esposito's umbrella site for his live-band productions, including Mack Is Back (the music of Bobby Darin), Legends of the '60s, and The Feud. Replaced an older WordPress site at themackisback.com with a booking-focused site for theatres, casinos, and performing arts centers, with full redirects across 92 legacy URLs and dedicated pages for each show.",
    details: [
      ["Launched", "Oct 2026"],
      ["Migration", "92 legacy URLs redirected"],
      ["Ongoing", "Managed hosting"],
    ],
  },
];

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-band">
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Work</p>
          <h2 id="work-heading" className="mt-2 balance">
            Recent client websites
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
            Production sites rebuilt from scratch, with ongoing hosting,
            content, and search upkeep.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-16 lg:gap-24">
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

        {/* AI workflows & engineering background */}
        <Reveal>
          <div className="mt-20 border-t border-[var(--rule-color)] pt-10">
            <p className="text-sm font-medium text-[var(--text-muted)]">
              AI workflows and engineering track record
            </p>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <article className="card-surface flex flex-col p-6">
                <p className="eyebrow-label">Production AI workflows</p>
                <h3 className="mt-2 text-xl">
                  Human-in-the-loop bookkeeping, invoicing, and sales-tax automation
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                  Scheduled AI agents reconcile Mercury bank feeds against
                  QuickBooks, prepare client invoices, and draft monthly
                  Connecticut sales-tax worksheets while keeping a human
                  approval gate before anything is filed or sent.
                </p>
                <div className="mt-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                  <Link
                    href="/blog/how-i-automated-my-bookkeeping-invoicing-and-reporting"
                    className="link-accent"
                  >
                    Read the walkthrough &rarr;
                  </Link>
                </div>
              </article>

              <article className="card-surface flex flex-col p-6">
                <p className="eyebrow-label">Software &amp; AI infrastructure</p>
                <h3 className="mt-2 text-xl">
                  Full-stack systems, developer tooling, and open-source work
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                  Prior engineering work spans AI infrastructure and
                  observability at Mastra, co-creating the open-source Nimbus
                  NLP deployment framework, and contributing to Mozilla Firefox
                  WebExtensions, alongside TypeScript, Next.js, PostgreSQL, AWS,
                  and SwiftUI systems.
                </p>
                <div className="mt-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                  <a href="#about" className="link-ink">
                    See full background &rarr;
                  </a>
                </div>
              </article>
            </div>
          </div>
        </Reveal>

        {/* Shipped iPhone apps strip */}
        <Reveal>
          <div className="mt-14 border-t border-[var(--rule-color)] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3>Shipped iPhone apps</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Six live on the App Store, designed, built, and maintained
                  end-to-end in-house, from architecture and subscriptions
                  through App Store review.
                </p>
              </div>
              <Link href="/apps" className="link-accent text-sm font-medium">
                View all {apps.length} apps &rarr;
              </Link>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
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
