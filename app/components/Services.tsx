import Link from "next/link";
import Reveal from "./Reveal";
import { engagementSteps, services } from "../lib/services";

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

        {/* Three equal buyer-lane router cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 50}>
              <article className="card-surface card-surface-interactive flex h-full flex-col p-6 md:p-7">
                <p className="eyebrow-label">{service.audience}</p>
                <h3 className="mt-2">
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                  {service.summary}
                </p>

                <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-muted)] pretty">
                  {service.homeNote}
                </p>

                <div className="mt-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                  <Link href={service.href} className="link-accent">
                    {service.exploreLabel} &rarr;
                  </Link>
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
