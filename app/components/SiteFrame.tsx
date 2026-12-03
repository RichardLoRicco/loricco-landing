"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { Project } from "../lib/projects";

export default function SiteFrame({ project }: { project: Project }) {
  const [scrolling, setScrolling] = useState(false);
  const [touched, setTouched] = useState(false);
  const pointer = useRef<string>("");

  const onPointerDown = (e: PointerEvent) => {
    pointer.current = e.pointerType;
    setTouched(e.pointerType === "touch");
  };

  const onPointerCancel = () => {
    pointer.current = "";
  };

  const onClick = (e: MouseEvent) => {
    const onPreview = (e.target as HTMLElement).closest(".site-preview");
    if (pointer.current === "touch" && onPreview) {
      e.preventDefault();
      setScrolling((v) => !v);
    }
    pointer.current = "";
  };

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.host}, ${project.name} (opens in a new tab)`}
      className="site-preview-trigger card-surface card-surface-interactive group block overflow-hidden"
      data-scrolling={scrolling || undefined}
      data-touch={touched || undefined}
      onPointerDown={onPointerDown}
      onPointerCancel={onPointerCancel}
      onClick={onClick}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-3">
        <span className="meta text-[var(--text-secondary)]">{project.host}</span>
        <span className="text-xs text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]">
          <span className="hint-hover">Hover to preview &middot; </span>
          <span className="hint-touch">
            {scrolling ? "Tap to reset" : "Tap to preview"} &middot;{" "}
          </span>
          <span className="font-medium text-[var(--accent)]">Visit site &rarr;</span>
        </span>
      </div>

      <div className="site-preview aspect-[16/10]">
        <Image
          src={project.fullPage}
          alt={project.fullPageAlt}
          width={1000}
          height={project.fullPageHeight}
          sizes="(min-width: 1024px) 660px, calc(100vw - 48px)"
        />
      </div>
    </a>
  );
}
