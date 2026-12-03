import Reveal from "./Reveal";

const credentials = [
  {
    label: "Education",
    detail:
      "LL.M., Real Property Development (University of Miami) · J.D., magna cum laude (Quinnipiac University) · MBA, Real Estate (University of Connecticut) · B.S., Finance (Lehigh University)",
  },
  {
    label: "Engineering",
    detail:
      "Launch School software engineering curriculum · TypeScript, React, Next.js, Swift, Node.js, PostgreSQL, AWS, and LLM tooling · Past work at Mastra, Nimbus (open source), and Mozilla Firefox",
  },
  {
    label: "Confidentiality",
    detail:
      "Consulting work for counsel stays private and is never used in marketing or case studies",
  },
  {
    label: "Ownership",
    detail:
      "Clients own their domain, source code, content, analytics, and developer accounts from day one",
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-band">
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">About</p>
          <h2 id="about-heading" className="mt-2 balance">
            Richard T. LoRicco
          </h2>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <div className="body-serif flex flex-col gap-5 pretty">
              <p>
                Most projects lose momentum in the gaps between specialties: a
                developer who ships without understanding the business model, a
                marketing agency writing legal copy without knowing advertising
                rules, or a consultant handing off a deck nobody can build.
                Working across law, finance, real estate, and software
                engineering lets me read the rules, model the economics, and
                write the production code myself.
              </p>
              <p>
                Based in New Haven, I work locally with Connecticut law firms
                and businesses and remotely with founders and product teams
                nationwide. I am admitted to practice law in Connecticut and
                also practice at The LoRicco Law Firm in New Haven, a separate
                business.
              </p>
              <p>
                On the engineering side, I build full-stack web applications,
                native iPhone apps, and production AI workflows, with past work
                spanning AI infrastructure at Mastra, the open-source Nimbus NLP
                deployment framework, and Mozilla Firefox WebExtensions.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <dl className="divide-y divide-[var(--rule-color)] border-y border-[var(--rule-color)]">
              {credentials.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-1.5 py-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-sm font-medium text-[var(--text-primary)]">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-[var(--text-secondary)] pretty">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
