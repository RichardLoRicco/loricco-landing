"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/* public/theme-init.js sets data-theme on <html> before first paint; this
   component reads it from there and writes it back on toggle. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
const getServerTheme = (): Theme | null => null;

/** The current theme, or null during server render and hydration. */
export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, getServerTheme);
}

const CHROME = { dark: "#141311", light: "#f5f1e8" } as const;

export function ThemeColorSync() {
  const theme = useTheme();
  useEffect(() => {
    if (!theme) return;
    const apply = () => {
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
        if (m.getAttribute("content") !== CHROME[theme]) m.setAttribute("content", CHROME[theme]);
      });
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ["content"] });
    return () => observer.disconnect();
  }, [theme]);
  return null;
}

export default function ThemeToggle() {
  const theme = useTheme();

  if (!theme) {
    return (
      <span aria-hidden="true" className="theme-toggle" style={{ visibility: "hidden" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" />
        <span>Dark</span>
      </span>
    );
  }

  const isDark = theme === "dark";
  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={isDark ? "Light mode" : "Dark mode"}
      className="theme-toggle"
    >
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
