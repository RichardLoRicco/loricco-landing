import Link from "next/link";
import PageChrome from "./components/PageChrome";
import Footer from "./components/Footer";

export const metadata = {
  title: "Page not found | LoRicco & Co.",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <PageChrome />
      <main
        id="main-content"
        className="page-gutter flex min-h-[70vh] flex-col items-start justify-center py-20"
      >
        <p className="eyebrow-label">404</p>
        <h1 className="mt-3">Page not found</h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] pretty">
          This page doesn&apos;t exist. The link may be mistyped, or the page
          may have moved.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          &larr; Back to homepage
        </Link>
      </main>
      <Footer />
    </>
  );
}
