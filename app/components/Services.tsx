import Link from "next/link";
import Reveal from "./Reveal";
import { engagementSteps, services } from "../lib/services";
import { EMAIL } from "../lib/site";

const coreServices = services.filter((s) => s.group === "core");
const specialistServices = services.filter((s) => s.group === "specialist");

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-band">
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Services</p>
          <h2 id="services-heading" className="mt-2 balance">
            What I build and advise on
          </h2>
        </div>

        {/* Core lines */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {coreServices.map((service, i) => (
            <Reveal key={service.id} delay={i * 50}>
              <article className="card-surface flex h-full flex-col p-6 md:p-8">
                <h3>{service.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                  {service.summary}
                </p>

                {service.highlights && (
                  <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 text-sm font-medium">
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.title)}`}
                    className="link-ink"
                  >
                    Email about {service.short}
                  </a>
                  {service.seeAlso && (
                    <Link href={service.seeAlso.href} className="link-accent">
                      {service.seeAlso.label}
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Specialist consulting lines */}
        <div className="mt-12 border-t border-[var(--rule-color)] pt-10">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            For law firms and founders
          </p>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-12">
            {specialistServices.map((service, i) => (
              <Reveal key={service.id} delay={i * 50}>
                <article className="flex h-full flex-col">
                  <h3>{service.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                    {service.summary}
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
                  <div className="mt-4 text-sm font-medium">
                    <a
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.title)}`}
                      className="link-ink"
                    >
                      Email about {service.short}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* How engagements start (folded into Services) */}
        <div
          id="how-work-starts"
          className="mt-14 border-t border-[var(--rule-color)] pt-10"
        >
          <p className="text-sm font-medium text-[var(--text-muted)]">
            How an engagement starts
          </p>
          <ol className="mt-6 grid gap-8 md:grid-cols-3 md:gap-10">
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
      </div>
    </section>
  );
}
