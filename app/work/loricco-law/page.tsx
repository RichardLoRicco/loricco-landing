import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";
import PageChrome from "../../components/PageChrome";
import { DEFAULT_OG_IMAGE, SITE_NAME } from "../../lib/site";

const path = "/work/loricco-law";
const title = "The LoRicco Law Firm | Google Search case study | LoRicco & Co.";
const description =
  "Google Search clicks to The LoRicco Law Firm more than doubled over a three-month comparison. The top page was an older article I kept at its original address.";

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

const results = [
  ["Google Search clicks", "2.41×"],
  ["Search impressions", "2.22×"],
  ["Click-through rate", "+8.4%"],
] as const;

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
                <p className="eyebrow-label">Case study · New Haven, Connecticut</p>
                <h1 className="mt-3 balance">The LoRicco Law Firm</h1>
                <p className="mt-5 max-w-[46ch] text-xl leading-relaxed pretty">
                  Google clicks to the firm’s website more than doubled.
                  The page that earned the most clicks was already on the old site.
                </p>
                <p className="mt-4 max-w-[56ch] leading-relaxed text-[var(--text-secondary)] pretty">
                  I’m Richard LoRicco. I practice law at the firm and run
                  LoRicco &amp; Co. as a separate business. In May 2026, I
                  rebuilt the firm’s WordPress site in English and Spanish.
                  I kept the existing web addresses for the firm’s articles
                  and practice pages.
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
            <h2 id="results" className="text-2xl">Three months in Google Search</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              September 11 – December 10, 2026, compared with the previous three months.
              Both periods followed the rebuild.
            </p>
            <dl className="mt-5 grid gap-y-3 sm:grid-cols-3 sm:gap-x-6">
              {results.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-2 sm:flex-col-reverse sm:items-start">
                  <dt className="text-[var(--text-secondary)]">{label}</dt>
                  <dd className="font-display text-3xl leading-none tracking-tight text-[var(--accent)] tabular sm:text-5xl lg:text-6xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-[81ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Google showed the firm’s pages more than twice as often.
              People also clicked a little more often when they saw a result.
              The change in click-through rate is relative.
            </p>
          </section>

          <div className="grid items-start gap-10 py-12 lg:grid-cols-[1fr_19rem] lg:gap-20 lg:py-16">
            <div className="blog-prose">
              <h2>Why I kept the old article addresses</h2>
              <p>
                In April 2026, a month before the rebuild, the firm published{" "}
                <a href="https://loriccolaw.com/parking-lot-right-of-way-myths/">
                  Parking Lot “Right of Way” Myths
                </a>. Moving it into a new blog directory would have changed its
                address. I built the archive around the old links so someone
                opening a saved copy of that URL would go straight to the article.
              </p>
              <p>
                In the three months ending December 10, that article led
                the entire site in Google clicks. It drew <strong>4.33× as many clicks</strong> as
                in the previous three months. An older article about{" "}
                <a href="https://loriccolaw.com/who-pays-dealing-with-medical-bills-after-a-dog-bite-incident/">
                  medical bills after a dog bite
                </a>{" "}
                drew <strong>32% more clicks</strong> over the same period.
              </p>

              <h2>What I fixed in the search results</h2>
              <p>
                Google sometimes showed a description of the wrong article.
                The text came from the reading suggestions at the bottom of
                the page. A new post could appear in that spot across hundreds
                of older articles.
              </p>
              <p>
                I kept the suggestions for readers and marked that section
                so Google would leave it out of search previews. I also gave
                new articles their own search titles and descriptions and
                linked them to the relevant practice area.
              </p>

              <h2>What I wrote next</h2>
              <p>
                The April article covered right of way in general. In November,
                I wrote about a situation a driver could picture immediately.{" "}
                <a href="https://loriccolaw.com/parking-lot-crash-fault-connecticut/">
                  What happens when two cars back out at the same time?
                </a>{" "}
                A reader who remembers the first piece can still find it.
                A driver looking for that specific scenario has a page of their own.
              </p>

              <h2>Making the firm easier to reach</h2>
              <p>
                I put a call button within thumb’s reach as readers scroll on
                a phone. I also fixed the labels so someone using voice
                controls can say the words printed on the button. Even a
                visitor who follows a broken link now gets the firm’s menu
                and a way to call.
              </p>
              <p>
                I shortened the trip from older links, too. The
                www version of the firm’s About page used to send a browser
                through two redirects. Now it takes one.
              </p>
            </div>

            <aside aria-labelledby="device" className="border-t border-[var(--border-strong)] pt-5">
              <h2 id="device" className="text-2xl">Where clicks grew</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">Same three-month comparison</p>
              <dl className="my-5 divide-y divide-[var(--rule-color)] border-y border-[var(--rule-color)]">
                {[
                  ["Mobile", "2.38×"],
                  ["Desktop", "2.53×"],
                ].map(([device, value]) => (
                  <div key={device} className="flex items-center justify-between py-3">
                    <dt>{device}</dt>
                    <dd className="font-display text-2xl tabular">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                In the final 28 days, November 13 through December 10,
                clicks rose <strong>69%</strong> and impressions rose{" "}
                <strong>84%</strong> over the preceding 28 days.
              </p>
              <h3 className="mt-8 border-t border-[var(--rule-color)] pt-5 text-xl">Mobile performance</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                On December 10, Google rated <strong>100% of the mobile URLs it assessed</strong>{" "}
                as good in its Core Web Vitals report. That reflects the
                experience of real visitors on the pages Google could measure.
              </p>
              <a className="link-accent mt-6 inline-block text-sm font-medium" href="https://loriccolaw.com/">
                Visit the firm’s website ↗
              </a>
            </aside>
          </div>

          <footer className="border-t border-[var(--rule-color)] py-9">
            <h2 className="text-xl">How I measured the change</h2>
            <p className="mt-3 max-w-[82ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              I used Google Search Console’s web results for loriccolaw.com
              across all countries and devices. I calculated click-through rate
              by dividing clicks by impressions in each period. The articles are
              selected examples. These figures measure search activity. They can’t
              establish how many readers became clients or how much any single
              change contributed.
            </p>
            <Link href="/services/websites-and-ai" className="link-accent mt-6 inline-block font-medium">
              How I rebuild websites and manage search →
            </Link>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}
