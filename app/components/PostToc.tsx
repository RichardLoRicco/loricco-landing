"use client";

import { useEffect, useState } from "react";
import type { PostHeading } from "@/content/posts";

type Props = {
  headings: readonly PostHeading[];
  variant?: "desktop" | "mobile";
};

export default function PostToc({ headings, variant = "desktop" }: Props) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (variant !== "desktop" || headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const firstVisible = headings.find((h) => visible.has(h.id));
        if (firstVisible) {
          setActiveId(firstVisible.id);
          return;
        }
        // Fall back to the last heading above the viewport reading line.
        const scrollTop = window.scrollY + 140;
        let current = headings[0].id;
        for (const el of elements) {
          if (el.offsetTop <= scrollTop) current = el.id;
          else break;
        }
        setActiveId(current);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [headings, variant]);

  if (headings.length < 2) return null;

  if (variant === "mobile") {
    return (
      <details className="post-toc-mobile">
        <summary className="post-toc-mobile-summary">
          <span>On this page</span>
          <span className="meta">{headings.length} sections</span>
        </summary>
        <nav aria-label="Table of contents" className="mt-3">
          <ol className="post-toc-list">
            {headings.map((h) => (
              <li key={h.id} className={h.depth === 3 ? "post-toc-sub" : undefined}>
                <a href={`#${h.id}`} className="post-toc-link">
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents" className="post-aside-block post-toc-desktop">
      <p className="text-xs font-medium text-[var(--text-muted)]">On this page</p>
      <ol className="post-toc-list mt-3">
        {headings.map((h) => {
          const active = activeId === h.id;
          return (
            <li key={h.id} className={h.depth === 3 ? "post-toc-sub" : undefined}>
              <a
                href={`#${h.id}`}
                data-active={active ? "true" : undefined}
                aria-current={active ? "location" : undefined}
                className="post-toc-link"
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
