"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SECTIONS, useActiveSection } from "./ActiveSection";
import ThemeToggle from "./ThemeToggle";

function navLinks(onHome: boolean) {
  const sections = SECTIONS.filter((s) => s.nav).map((s) => ({
    href: onHome ? `#${s.id}` : `/#${s.id}`,
    id: s.id as string,
    label: s.label as string,
  }));
  return [...sections, { href: "/apps", id: "apps", label: "Apps" }];
}

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onServices = pathname.startsWith("/services/");
  const onBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const links = navLinks(onHome);
  const contactHref = onHome ? "#contact" : "/#contact";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 840 && setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
        <nav aria-label="Main navigation" className="nav-inner">
          <Link
            href={onHome ? "#top" : "/"}
            className="nav-mark"
            aria-label={onHome ? "LoRicco & Co., back to top" : "LoRicco & Co., home"}
          >
            LoRicco &amp; Co.
          </Link>

          <div className="nav-links">
            {links.map(({ href, id, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  active === id || pathname === href || (id === "services" && onServices)
                    ? "page"
                    : undefined
                }
                className="nav-link"
              >
                {label}
              </Link>
            ))}
            <Link href="/blog" aria-current={onBlog ? "page" : undefined} className="nav-link">
              Blog
            </Link>
            <div className="ml-3 flex items-center gap-2 border-l border-[var(--border)] pl-3">
              <ThemeToggle />
              <Link href={contactHref} className="btn btn-primary btn-sm">
                Contact
              </Link>
            </div>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="nav-mobile-btn"
          >
            <span className="sr-only">Toggle menu</span>
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <line x1="18" x2="6" y1="6" y2="18" />
                <line x1="6" x2="18" y1="6" y2="18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <line x1="4" x2="20" y1="8" y2="8" />
                <line x1="4" x2="20" y1="16" y2="16" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`nav-drawer ${menuOpen ? "is-open" : ""}`}
        style={{ zIndex: 99 }}
      >
        <div className="nav-drawer-inner">
          {links.map(({ href, id, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                active === id || pathname === href || (id === "services" && onServices)
                  ? "page"
                  : undefined
              }
              onClick={() => setMenuOpen(false)}
              className="nav-link"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/blog"
            aria-current={onBlog ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            className="nav-link"
          >
            Blog
          </Link>
          <div className="mt-3 flex items-center justify-between pt-2">
            <span className="text-sm text-[var(--text-muted)]">Appearance</span>
            <ThemeToggle />
          </div>
          <Link
            href={contactHref}
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            Contact
          </Link>
        </div>
      </nav>
    </>
  );
}
