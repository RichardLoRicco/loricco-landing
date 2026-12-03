import Link from "next/link";
import { services } from "../lib/services";
import { EMAIL } from "../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--rule-color)]">
      <div className="page-gutter flex flex-col gap-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="nav-mark text-base">LoRicco &amp; Co.</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            &copy; {year} LoRicco &amp; Co. LLC &middot; Richard T. LoRicco &middot; New Haven, CT
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-col gap-3 text-sm text-[var(--text-secondary)] md:items-end"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {service.navLabel}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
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
          </div>
        </nav>
      </div>
    </footer>
  );
}
