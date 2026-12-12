import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SiteFrame from "./SiteFrame";
import { apps, liveApps, counts, spell } from "../lib/apps";
import { projects } from "../lib/projects";

const spellCap = (n: number) => {
  const w = spell(n);
  return w.charAt(0).toUpperCase() + w.slice(1);
};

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

                  {project.host === "loriccolaw.com" && (
                    <Link href="/work/loricco-law" className="link-accent mt-4 inline-block text-sm font-medium">
                      Read the Google Search case study &rarr;
                    </Link>
                  )}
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
                  {spellCap(counts.live)} live on the App Store, designed, built, and maintained
                  end-to-end in-house, from architecture and subscriptions
                  through App Store review.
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
