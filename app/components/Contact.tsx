"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { EMAIL } from "../lib/site";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      /* Clipboard unavailable: the email address remains a mailto link. */
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-band">
      <div className="page-gutter">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow-label">Contact</p>
            <h2 id="contact-heading" className="mt-2 balance">
              Start a conversation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] pretty">
              Send a short note with what you&apos;re working on and your general
              timeline. I typically reply within one business day.
            </p>
          </div>

          <div className="mt-8">
            <a
              href={`mailto:${EMAIL}`}
              className="contact-email inline-block"
              data-copied={copied || undefined}
            >
              {EMAIL}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                Open email
              </a>
              <button type="button" onClick={copy} className="btn btn-secondary">
                {copied ? "Copied" : "Copy address"}
              </button>
              <span role="status" className="sr-only">
                {copied ? "Email address copied" : ""}
              </span>
            </div>

            <p className="mt-8 max-w-xl border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--text-muted)]">
              Writing to me doesn&apos;t make me your lawyer. If it&apos;s about a
              legal matter, please leave out confidential details until
              we&apos;ve spoken.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
