import { liveApps } from "../lib/apps";
import { services } from "../lib/services";

const SITE = "https://loriccoandco.com";

/*
  One graph: the site, the business, and its principal, linked by @id.
  - Organization, not ProfessionalService or LegalService: LoRicco & Co. is
    not a law firm, and the markup must not suggest one.
*/
export default function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "LoRicco & Co.",
        alternateName: ["LoRicco and Co", "loriccoandco"],
        publisher: { "@id": `${SITE}/#business` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#business`,
        name: "LoRicco & Co.",
        legalName: "LoRicco & Co. LLC",
        url: SITE,
        description:
          "LoRicco & Co. is the New Haven, Connecticut company founded by Richard T. LoRicco, an attorney, MBA, and software engineer. Services span websites, SEO, and AI systems for law firms and local businesses; v1 web, iPhone, and AI software and business execution for startups; and behind-the-scenes technical and legal consulting for law firms.",
        email: "admin@loriccoandco.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Haven",
          addressRegion: "CT",
          addressCountry: "US",
        },
        areaServed: [
          { "@type": "State", name: "Connecticut" },
          { "@type": "Country", name: "United States" },
        ],
        founder: { "@id": `${SITE}/#richard` },
        sameAs: [
          "https://x.com/richard_loricco",
          "https://www.instagram.com/loriccoandco/",
          "https://www.tiktok.com/@loriccoandco",
          "https://www.youtube.com/@richardloricco",
          "https://linktr.ee/richardloricco",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              url: `${SITE}${service.href}`,
              description: service.description,
              provider: { "@id": `${SITE}/#business` },
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE}/#richard`,
        name: "Richard T. LoRicco",
        jobTitle: "CEO and Founder; Attorney, MBA, and software engineer",
        image: `${SITE}/portrait-bw.jpg`,
        url: "https://www.richardloricco.com",
        worksFor: { "@id": `${SITE}/#business` },
        sameAs: [
          "https://www.linkedin.com/in/richard-loricco-esq",
          "https://github.com/RichardLoRicco",
          "https://x.com/richard_loricco",
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "University of Miami School of Law" },
          { "@type": "CollegeOrUniversity", name: "Quinnipiac University School of Law" },
          { "@type": "CollegeOrUniversity", name: "University of Connecticut School of Business" },
          { "@type": "CollegeOrUniversity", name: "Lehigh University" },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function AppsStructuredData() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "LoRicco & Co. Apps",
    itemListElement: liveApps.map((app, i) => ({
      "@type": "SoftwareApplication",
      position: i + 1,
      name: app.name,
      applicationCategory: app.schemaCategory,
      operatingSystem: "iOS",
      url: app.siteUrl,
      installUrl: app.appStoreUrl,
      description: `${app.tagline} ${app.description}`,
      publisher: { "@id": `${SITE}/#business` },
      offers: {
        "@type": "Offer",
        price: app.price && app.price !== "Free" ? app.price.replace("$", "") : "0",
        priceCurrency: "USD",
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }}
    />
  );
}
