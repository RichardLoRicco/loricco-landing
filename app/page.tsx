import { ActiveSectionProvider } from "./components/ActiveSection";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Work from "./components/Work";
import About from "./components/About";
import LatestNotes from "./components/LatestNotes";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <ActiveSectionProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] rounded bg-[var(--text-primary)] px-3 py-2 text-[var(--background)]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <Services />
        <Work />
        <About />
        <LatestNotes />
        <Contact />
      </main>
      <Footer />
    </ActiveSectionProvider>
  );
}
