import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import PageChrome from "../../components/PageChrome";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "../../lib/site";

const path = "/work/loricco-law";
const title = "The LoRicco Law Firm | Google Search case study | LoRicco & Co.";
const description =
  "I kept The LoRicco Law Firm’s article links working through a rebuild. In a later three-month comparison, Google impressions and clicks more than doubled.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "article",
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
};

// Both charts share the same scale. Each row is relative to its own prior period.
const scale = 2.6;
const search = [
  ["Search impressions", 2.22],
  ["Google Search clicks", 2.41],
] as const;
const devices = [
  ["Mobile", 2.38],
  ["Desktop", 2.53],
] as const;

function GrowthChart({ rows, compact = false }: {
  rows: ReadonlyArray<readonly [string, number]>;
  compact?: boolean;
}) {
  return (
    <div>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 bg-[var(--text-muted)]" />
          Previous period (1×)
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 bg-[var(--accent)]" />
          Increase
        </span>
      </p>
      <dl className="mt-4 space-y-4">
        {rows.map(([label, multiple]) => (
          <div key={label} className={compact
            ? "grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1"
            : "grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 md:grid-cols-[12rem_1fr_7rem]"}>
            <dt>{label}</dt>
            <dd className={compact
              ? "font-display text-right text-2xl leading-tight tabular text-[var(--accent)]"
              : "font-display text-right text-3xl leading-tight tabular text-[var(--accent)] md:col-start-3 md:text-4xl"}>
              {multiple.toFixed(2)}×
              <span className="sr-only"> the previous period</span>
            </dd>
            <dd aria-hidden="true" className={compact
              ? "col-span-2 flex h-3 overflow-hidden rounded-sm bg-[var(--surface-subtle)]"
              : "col-span-2 flex h-5 overflow-hidden rounded-sm bg-[var(--surface-subtle)] md:col-span-1 md:col-start-2 md:row-start-1 md:h-6"}>
              <span className="border-r-2 border-[var(--background)] bg-[var(--text-muted)]" style={{ width: (100 / scale) + "%" }} />
              <span className="bg-[var(--accent)]" style={{ width: ((multiple - 1) * 100 / scale) + "%" }} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function LawFirmCaseStudy() {
  return (
    <>
      <PageChrome />
      <main id="main-content" className="page-gutter">
        <article>
          <header className="pt-8 md:pt-12">
            <Link className="link-ink text-sm" href="/#work">← All work</Link>
            <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1fr_19rem] lg:gap-20">
              <div>
                <p className="eyebrow-label">Google Search case study · New Haven, Connecticut</p>
                <h1 className="mt-3 balance">The LoRicco Law Firm</h1>
                <p className="mt-5 max-w-[46ch] text-xl leading-relaxed pretty">
                  I kept the firm’s old links working through a rebuild.
                  In the months that followed, its visibility in Google Search
                  more than doubled.
                </p>
                <p className="mt-4 max-w-[56ch] leading-relaxed text-[var(--text-secondary)] pretty">
                  I’m Richard LoRicco. I practice at the firm and run LoRicco &amp; Co.
                  as a separate business. When I rebuilt the firm’s website in
                  May 2026, I kept the original addresses for its articles and
                  practice pages. Then I worked on how those pages appeared in
                  search and wrote new articles around questions drivers ask.
                </p>
                <p className="mt-3 max-w-[56ch] leading-relaxed text-[var(--text-secondary)] pretty">
                  The page that earned the most Google clicks in the three months
                  ending December 10 was already on the old site.
                </p>
              </div>
              <figure className="hidden lg:block">
                <Image
                  src="/work/loriccolaw-full.jpg"
                  alt="The rebuilt homepage with the firm’s attorneys and a prominent call button"
                  width={1000}
                  height={1330}
                  sizes="304px"
                  className="w-full rounded-[var(--radius-control)] border border-[var(--border)] shadow-[var(--shadow-card)]"
                />
              </figure>
            </div>
          </header>

          <section aria-labelledby="results" className="mt-9 border-y border-[var(--border-strong)] py-7">
            <h2 id="results" className="text-2xl">More appearances in Google. More clicks to the firm.</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              September 11 through December 10, 2026, compared with the previous three months.
              Both periods followed the May rebuild.
            </p>
            <GrowthChart rows={search} />
            <p className="mt-5 max-w-[80ch] leading-relaxed text-[var(--text-secondary)]">
              A larger share of those appearances also led to a click.
              The firm’s click-through rate rose <strong>8.4%</strong> relative to the previous period.
            </p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Google Search Console · Web results · All countries and devices
            </p>
          </section>

          <div className="grid items-start gap-10 py-12 lg:grid-cols-[1fr_19rem] lg:gap-20 lg:py-16">
            <div className="blog-prose">
              <h2>An article worth keeping</h2>
              <p>
                If a client opens an email their lawyer sent six months ago,
                the link in it should still take them to the right article.
                One example is{" "}
                <a href="https://loriccolaw.com/parking-lot-right-of-way-myths/">
                  Parking Lot “Right of Way” Myths
                </a>, which the firm published in April, a month before the rebuild.
              </p>
              <p>
                That article led the site in Google Search clicks during the
                three months ending December 10. It drew{" "}
                <strong>4.33× as many clicks</strong> as in the preceding three months.
                Another article from the old site, about{" "}
                <a href="https://loriccolaw.com/who-pays-dealing-with-medical-bills-after-a-dog-bite-incident/">
                  medical bills after a dog bite
                </a>, earned <strong>32% more clicks</strong>.
              </p>

              <h2>Giving readers a more specific answer</h2>
              <p>
                The April article covered right of way in general. A driver
                looking for help after a crash might have a narrower question.
                In November, I wrote a separate piece about{" "}
                <a href="https://loriccolaw.com/parking-lot-crash-fault-connecticut/">
                  what happens when two cars back out at the same time
                </a>. Readers can now find either article and follow a link
                to the firm’s car accident practice.
              </p>

              <h2>When Google quoted the wrong article</h2>
              <p>
                Sometimes the title in Google’s results described one article
                and the text underneath described another. I traced the mismatch
                to the reading suggestions at the bottom of the page.
              </p>
              <p>
                I marked that section so Google would leave it out of search
                previews. Readers could still use the links. I also gave new
                articles individual search titles and descriptions.
              </p>

              <h2>Making the firm easier to call</h2>
              <p>
                On a phone, the call button stays within reach as someone scrolls
                through an article. I fixed the labels so people using voice
                controls can say the words they see. Even if a visitor follows
                a broken link, the page now gives them the firm’s menu and a way to call.
              </p>
            </div>

            <aside aria-labelledby="device" className="border-t border-[var(--border-strong)] pt-5">
              <h2 id="device" className="text-2xl">Search clicks by device</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">Same three-month comparison</p>
              <GrowthChart rows={devices} compact />
              <h3 className="mt-8 border-t border-[var(--rule-color)] pt-5 text-xl">Mobile performance</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                On December 10, Google rated <strong>100% of the mobile pages it assessed</strong>{" "}
                as good in its Core Web Vitals report.
              </p>
              <a className="link-accent mt-6 inline-block text-sm font-medium" href="https://loriccolaw.com/">
                Visit the firm’s website ↗
              </a>
            </aside>
          </div>

          <footer className="border-t border-[var(--rule-color)] py-9">
            <h2 className="text-xl">How I measured the change</h2>
            <p className="mt-3 max-w-[82ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              I compared Google Search results for the entire site and chose
              two articles to show how individual pages performed. I calculated
              click-through rate by dividing clicks by impressions in each period.
              Search Console shows which pages people clicked. It can’t tell me
              how many readers became clients or how much any one fix contributed.
            </p>
            <p className="mt-7 max-w-[66ch] leading-relaxed">
              <strong>Planning a rebuild?</strong> Pick an article you’ve sent to clients.
              Ask your developer where that exact link will take them on launch day
              and how they’ll measure whether more people find your firm after launch.
            </p>
            <Link href="/services/websites-and-ai" className="link-accent mt-4 inline-block font-medium">
              How I rebuild websites and manage search →
            </Link>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
