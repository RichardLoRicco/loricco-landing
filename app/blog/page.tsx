import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../components/Footer";
import PageChrome from "../components/PageChrome";
import { formatShortDate, readingTime } from "../lib/dates";
import {
  BUSINESS_ID,
  DEFAULT_OG_IMAGE,
  PERSON_ID,
  SITE_NAME,
  SITE_ORIGIN,
  absoluteUrl,
} from "../lib/site";
import { getAllPosts } from "@/content/posts";

const TITLE = `Blog | ${SITE_NAME}`;
const DESCRIPTION =
  "Working notes from Richard T. LoRicco on building websites, AI systems, and software for law firms and local businesses.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": `${SITE_ORIGIN}/blog/feed.xml` },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/blog",
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <PageChrome />
      <main id="main-content" className="relative overflow-x-clip">
        <section aria-labelledby="blog-heading" className="page-gutter py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Blog</p>
              <h1 id="blog-heading" className="mt-3 balance">
                Working notes
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] pretty">
                Notes on what I&apos;m building and how I run the practice:
                websites, AI workflows, iPhone apps, and the rules that apply
                to Connecticut attorneys.
              </p>
            </div>
            <a
              href="/blog/feed.xml"
              className="link-ink text-sm text-[var(--text-muted)]"
            >
              RSS feed
            </a>
          </div>

          {posts.length === 0 ? (
            <p className="mt-12 text-sm text-[var(--text-muted)]">
              Nothing published yet.
            </p>
          ) : (
            <ol className="post-ledger mt-12" aria-label="Posts, newest first">
              {posts.map((post) => (
                <li key={post.slug}>
                  <article className="post-row">
                    <div className="post-row-when">
                      <time className="meta" dateTime={post.publishedAt}>
                        {formatShortDate(post.publishedAt)}
                      </time>
                      <span className="meta">{readingTime(post.wordCount)}</span>
                    </div>
                    <div>
                      {post.series && (
                        <p className="eyebrow-label mb-2">{post.series}</p>
                      )}
                      <h2 className="post-row-title">
                        <Link href={`/blog/${post.slug}`} className="post-row-link">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                        {post.description}
                      </p>
                    </div>
                    <div className="post-row-tags">
                      <p className="text-xs text-[var(--text-muted)]">Topics</p>
                      <ul className="tag-list" aria-label="Tags">
                        {post.tags.map((tag) => (
                          <li key={tag} className="tag-item">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Blog",
                "@id": `${SITE_ORIGIN}/blog#blog`,
                name: "LoRicco & Co. blog",
                url: absoluteUrl("/blog"),
                description: DESCRIPTION,
                publisher: { "@id": BUSINESS_ID },
                author: { "@id": PERSON_ID },
                blogPost: posts.map((post) => ({
                  "@id": `${SITE_ORIGIN}/blog/${post.slug}#article`,
                })),
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${SITE_ORIGIN}/blog#breadcrumb`,
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                  { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
                ],
              },
            ],
          }),
        }}
      />
    </>
  );
}
