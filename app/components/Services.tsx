import Link from "next/link";
import Reveal from "./Reveal";
import { engagementSteps, services } from "../lib/services";
import { EMAIL } from "../lib/site";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-band">
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Services</p>
          <h2 id="services-heading" className="mt-2 balance">
            How I work with clients
          </h2>
        </div>

        {/* Three equal buyer-lane cards */}
        <div className="mt-10 flex flex-col gap-6">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 50}>
              <article className="card-surface grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.15fr)] lg:gap-12">
                <div className="flex flex-col">
                  <p className="eyebrow-label">{service.audience}</p>
                  <h3 className="mt-2">{service.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                    {service.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 text-sm font-medium lg:mt-auto">
                    <a
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent(service.title)}`}
                      className="link-ink"
                    >
                      {service.ctaLabel}
                    </a>
                    {service.seeAlso && (
                      service.seeAlso.href.startsWith("#") ? (
                        <a href={service.seeAlso.href} className="link-accent">
                          {service.seeAlso.label}
                        </a>
                      ) : (
                        <Link href={service.seeAlso.href} className="link-accent">
                          {service.seeAlso.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>

                <div className="flex flex-col border-t border-[var(--border)] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <ul className="flex flex-1 flex-col gap-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.highlights.map((item) => (
                      <li key={item.lead} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>
                          <strong className="font-medium text-[var(--text-primary)]">
                            {item.lead}:
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-muted)] pretty">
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
              </article>
            </Reveal>
          ))}
        </div>

        {/* How engagements start */}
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
