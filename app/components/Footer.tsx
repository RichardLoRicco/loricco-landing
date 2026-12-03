import Link from "next/link";
import { EMAIL } from "../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--rule-color)]">
      <div className="page-gutter flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="nav-mark text-base">LoRicco &amp; Co.</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            &copy; {year} LoRicco &amp; Co. LLC &middot; Richard T. LoRicco &middot; New Haven, CT
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)]">
          <Link href="/#services" className="transition-colors hover:text-[var(--text-primary)]">
            Services
          </Link>
          <Link href="/#work" className="transition-colors hover:text-[var(--text-primary)]">
            Work
          </Link>
          <Link href="/#about" className="transition-colors hover:text-[var(--text-primary)]">
            About
          </Link>
          <Link href="/apps" className="transition-colors hover:text-[var(--text-primary)]">
            Apps
          </Link>
          <Link href="/blog" className="transition-colors hover:text-[var(--text-primary)]">
            Blog
          </Link>
          <a href={`mailto:${EMAIL}`} className="link-ink">
            {EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
