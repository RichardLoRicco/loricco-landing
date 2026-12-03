import Navbar from "./Navbar";

export default function PageChrome() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] rounded bg-[var(--text-primary)] px-3 py-2 text-[var(--background)]"
      >
        Skip to main content
      </a>
      <Navbar />
    </>
  );
}
