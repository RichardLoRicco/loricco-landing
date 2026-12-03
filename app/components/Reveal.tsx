import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "div" | "section" | "article" | "li";
  delay?: number;
  className?: string;
};

/*
  Kept as a semantic container without scroll-hiding: unslop motion keeps at
  most one subtle entrance on initial load so scrolled, deep-linked, and
  printed sections are never stuck invisible.
*/
export default function Reveal({
  children,
  as = "div",
  className = "",
}: Props) {
  const Tag = as as React.ElementType;
  return <Tag className={className || undefined}>{children}</Tag>;
}
