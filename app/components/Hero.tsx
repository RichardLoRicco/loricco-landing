import Image from "next/image";
import { EMAIL } from "../lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="py-16 md:py-24 lg:py-28"
    >
      <div className="page-gutter">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <p className="eyebrow-label animate-enter">
              Richard T. LoRicco &middot; New Haven, Connecticut
            </p>

            <h1 className="mt-4 max-w-[18ch] balance animate-enter enter-delay-1">
              Websites, software, and AI for law firms, businesses, and startups
            </h1>

            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-[var(--text-secondary)] pretty">
              I am the CEO and founder of LoRicco &amp; Co. AI made writing
              code, copy, and models fast; the harder part now is cross-domain
              judgment without vendor handoffs. I build websites and AI systems
              for law firms and local businesses, v1 software and strategy for
              startups, and technical and legal consulting for counsel.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 animate-enter enter-delay-2">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                Start a conversation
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
              <a href="#work" className="btn btn-secondary">
                See recent work
              </a>
            </div>
          </div>

          <figure className="hero-portrait lg:justify-self-end">
            <div className="hero-portrait-frame">
              <div className="hero-portrait-tile" aria-hidden="true" />
              <Image
                src="/portrait-cutout.webp"
                alt="Richard T. LoRicco, principal of LoRicco & Co."
                width={1000}
                height={1250}
                sizes="(min-width: 1024px) 280px, 240px"
                priority
                className="hero-portrait-img"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[var(--text-muted)] balance">
              Richard T. LoRicco &middot; Attorney, MBA, software engineer
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
