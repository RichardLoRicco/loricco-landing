"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SECTIONS, useActiveSection } from "./ActiveSection";
import ThemeToggle from "./ThemeToggle";
import { services } from "../lib/services";

function topLinks(onHome: boolean) {
  const sections = SECTIONS.filter((s) => s.nav && s.id !== "services").map((s) => ({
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
  const links = topLinks(onHome);
  const contactHref = onHome ? "#contact" : "/#contact";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  // True while the menu is open only because a mouse is hovering it, so the
  // first click on "Services" keeps it open instead of closing it.
  const openedByHover = useRef(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 840) setMenuOpen(false);
      else setServicesOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesBtnRef.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, servicesOpen]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  const servicesActive = active === "services" || onServices;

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
            {/* Services dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse" || servicesOpen) return;
                openedByHover.current = true;
                setServicesOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse") return;
                openedByHover.current = false;
                setServicesOpen(false);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  openedByHover.current = false;
                  setServicesOpen(false);
                }
              }}
            >
              <button
                ref={servicesBtnRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                data-active={servicesActive ? "true" : undefined}
                onClick={() => {
                  if (openedByHover.current) {
                    openedByHover.current = false;
                    setServicesOpen(true);
                    return;
                  }
                  setServicesOpen((v) => !v);
                }}
                className="nav-link gap-1.5"
              >
                <span>Services</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="M3 4.5L6 7.5L9 4.5" />
                </svg>
              </button>

              <div
                id="services-menu"
                className="nav-dropdown-wrap"
                hidden={!servicesOpen}
              >
                  <div className="nav-dropdown">
                    <ul className="flex flex-col gap-1">
                      {services.map((service) => {
                        const isCurrent = pathname === service.href;
                        return (
                          <li key={service.slug}>
                            <Link
                              href={service.href}
                              aria-current={isCurrent ? "page" : undefined}
                              onClick={() => setServicesOpen(false)}
                              className="nav-dropdown-item"
                            >
                              <span className="block text-xs text-[var(--accent)]">
                                {service.audience}
                              </span>
                              <span className="mt-0.5 block text-sm font-medium text-[var(--text-primary)]">
                                {service.title}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-2 border-t border-[var(--border)] pt-2">
                      <Link
                        href={onHome ? "#services" : "/#services"}
                        onClick={() => setServicesOpen(false)}
                        className="nav-dropdown-footer"
                      >
                        All services overview &rarr;
                      </Link>
                    </div>
                  </div>
              </div>
            </div>

            {links.map(({ href, id, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={active === id || pathname === href ? "page" : undefined}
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
          <p className="px-3 pt-1 text-xs font-medium text-[var(--text-muted)]">
            Services
          </p>
          {services.map((service) => (
            <Link
              key={service.slug}
              href={service.href}
              aria-current={pathname === service.href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className="nav-link pl-5"
            >
              {service.navLabel}
            </Link>
          ))}
          <div className="my-1 border-t border-[var(--border)]" />
          {links.map(({ href, id, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={active === id || pathname === href ? "page" : undefined}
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
