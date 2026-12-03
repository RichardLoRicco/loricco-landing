export type Project = {
  name: string;
  url: string;
  host: string;
  fullPage: string;
  /** Pixel height of the capture (all captures are 1000px wide). */
  fullPageHeight: number;
  fullPageAlt: string;
  description: string;
  /** Verified mobile Lighthouse summary where measured. */
  lighthouseNote?: string;
  details: [string, string][];
};

/*
  Shipped client websites. Consulting matters for counsel stay confidential
  and are never listed here.
*/
export const projects: Project[] = [
  {
    name: "Omni Physical & Aquatic Therapy",
    url: "https://www.omnicanhelp.com/",
    host: "omnicanhelp.com",
    fullPage: "/work/omni-full.jpg",
    fullPageHeight: 3281,
    fullPageAlt:
      "Homepage of omnicanhelp.com, headed Physical therapy, aquatic therapy and chiropractic care, with its services, warm-water pool, and five Connecticut offices",
    description:
      "Physical therapy, aquatic therapy, and chiropractic practice with five Connecticut offices. Replaced an aging Squarespace site with a bilingual English and Spanish Next.js build designed so patients can find the nearest clinic and call directly. I continue to handle hosting, weekly articles, and local search.",
    lighthouseNote:
      "Mobile Lighthouse (Oct 2026): 97 Performance · 100 Accessibility · 100 Best Practices · 100 SEO",
    details: [
      ["Launched", "Aug 2026"],
      ["Languages", "English, Spanish"],
      ["Ongoing", "Hosting, content, SEO"],
    ],
  },
  {
    name: "The LoRicco Law Firm",
    url: "https://loriccolaw.com/",
    host: "loriccolaw.com",
    fullPage: "/work/loriccolaw-full.jpg",
    // Stops above the firm's verdicts block so those results do not read as LoRicco & Co.'s.
    fullPageHeight: 1330,
    fullPageAlt:
      "Top of the loriccolaw.com homepage, headed Three generations of New Haven attorneys, above a photo of the firm's attorneys",
    description:
      "General practice law firm in New Haven since 1956, where I'm an attorney (a separate business from LoRicco & Co.). Rebuilt the legacy site in English and Spanish while preserving existing URLs, added local town pages, and launched a legal blog of statute- and case-cited articles that I write and review as an attorney at the firm, built to answer the questions Connecticut clients actually search.",
    lighthouseNote:
      "Mobile Lighthouse (Oct 2026): 99 Performance · 100 Accessibility · 100 Best Practices · 100 SEO",
    details: [
      ["Launched", "May 2026"],
      ["Languages", "English, Spanish"],
      ["Ongoing", "Hosting, content, SEO"],
    ],
  },
  {
    name: "Chaz Esposito / Mack Is Back",
    url: "https://chazesposito.com/",
    host: "chazesposito.com",
    fullPage: "/work/chazesposito-full.jpg",
    fullPageHeight: 2281,
    fullPageAlt:
      "Homepage of chazesposito.com featuring performer and producer Chaz Esposito at the piano and his four live productions including Mack Is Back and Legends of the '60s",
    description:
      "Performer and producer Chaz Esposito's umbrella site for his live-band productions, including Mack Is Back (the music of Bobby Darin), Legends of the '60s, and The Feud. Replaced an older WordPress site at themackisback.com with a booking-focused site for theatres, casinos, and performing arts centers, with full redirects across 92 legacy URLs and dedicated pages for each show.",
    details: [
      ["Launched", "Oct 2026"],
      ["Migration", "92 legacy URLs redirected"],
      ["Ongoing", "Managed hosting"],
    ],
  },
];
