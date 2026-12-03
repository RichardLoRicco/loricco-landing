"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const SECTIONS = [
  { id: "services", label: "Services", nav: true },
  { id: "work", label: "Work", nav: true },
  { id: "about", label: "About", nav: true },
  { id: "contact", label: "Contact", nav: false },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

const Ctx = createContext<SectionId | null>(null);

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const crossing = new Set<SectionId>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) crossing.add(id);
          else crossing.delete(id);
        }
        const next = SECTIONS.find((s) => crossing.has(s.id))?.id ?? null;
        setActive(next);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );

    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return <Ctx.Provider value={active}>{children}</Ctx.Provider>;
}

export function useActiveSection() {
  return useContext(Ctx);
}
