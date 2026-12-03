import type { Metadata } from "next";
import PageChrome from "../components/PageChrome";
import Studio from "../components/Studio";
import Footer from "../components/Footer";
import { AppsStructuredData } from "../components/StructuredData";
import { counts, spell } from "../lib/apps";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "../lib/site";

const description = `iPhone and web apps built by Richard T. LoRicco at LoRicco & Co. ${
  spell(counts.live)[0].toUpperCase() + spell(counts.live).slice(1)
} are live on the App Store.`;

const title = `iPhone and Web App Development | ${SITE_NAME}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/apps" },
  openGraph: {
    title,
    description,
    url: "/apps",
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function AppsPage() {
  return (
    <>
      <AppsStructuredData />
      <PageChrome />
      <main id="main-content" className="relative overflow-x-clip">
        <Studio />
      </main>
      <Footer />
    </>
  );
}
