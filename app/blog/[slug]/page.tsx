import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import PageChrome from "../../components/PageChrome";
import PostDisclaimer from "../../components/PostDisclaimer";
import PostToc from "../../components/PostToc";
import CopyLinkButton from "../../components/CopyLinkButton";
import {
  formatDisplayDate,
  hasSubstantiveUpdate,
  readingTime,
  toIsoDate,
} from "../../lib/dates";
import {
  AUTHOR,
  BUSINESS_ID,
  EMAIL,
  PERSON_ID,
  SITE_NAME,
  SITE_ORIGIN,
  absoluteUrl,
} from "../../lib/site";
import { getAllPosts, getPostBySlug, getSeriesPosts, type Post } from "@/content/posts";
import { services } from "../../lib/services";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const path = `/blog/${post.slug}` as const;
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    alternates: {
      canonical: path,
      types: { "application/rss+xml": `${SITE_ORIGIN}/blog/feed.xml` },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: path,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [AUTHOR.url],
      tags: [...post.tags],
      siteName: SITE_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const series = getSeriesPosts(post);
  const seriesIndex = series.findIndex((p) => p.slug === post.slug);
  const prevInSeries = seriesIndex > 0 ? series[seriesIndex - 1] : undefined;
  const nextInSeries =
    seriesIndex >= 0 && seriesIndex < series.length - 1
      ? series[seriesIndex + 1]
      : undefined;
  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index < all.length - 1 ? all[index + 1] : undefined;
  const canonicalUrl = absoluteUrl(`/blog/${post.slug}`);

  return (
    <>
      <PageChrome />
      <main id="main-content" className="relative overflow-x-clip">
        <article className="page-gutter py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-[var(--text-muted)]">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="hover:text-[var(--text-primary)]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-[var(--text-primary)]">
                  Blog
                </Link>
              </li>
              {post.series && (
                <>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-[var(--text-secondary)]">
                    <Link
                      href={`/blog?series=${encodeURIComponent(post.series)}`}
                      className="hover:text-[var(--text-primary)]"
                    >
                      {post.series}
                    </Link>
                  </li>
                </>
              )}
            </ol>
          </nav>

          <header className="post-header">
            <h1 className="balance post-title">{post.title}</h1>
            <p className="body-serif pretty post-lede">{post.description}</p>
            <dl className="post-byline">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">By</dt>
                <dd>
                  <a href={AUTHOR.url} className="link-ink" rel="author">
                    {AUTHOR.name}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Published</dt>
                <dd>
                  <time dateTime={post.publishedAt}>
                    {formatDisplayDate(post.publishedAt)}
                  </time>
                </dd>
              </div>
              {hasSubstantiveUpdate(post) && (
                <div>
                  <dt className="text-xs text-[var(--text-muted)]">Updated</dt>
                  <dd>
                    <time dateTime={post.updatedAt}>
                      {formatDisplayDate(post.updatedAt)}
                    </time>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Length</dt>
                <dd>{readingTime(post.wordCount)}</dd>
              </div>
              <div className="post-byline-actions">
                <CopyLinkButton url={canonicalUrl} />
              </div>
            </dl>
          </header>

          <div className="post-layout">
            <aside className="post-aside">
              <PostToc headings={post.headings} variant="desktop" />
              {post.videoUrl && (
                <div className="post-aside-block">
                  <p className="text-xs font-medium text-[var(--text-muted)]">Watch</p>
                  <a
                    href={post.videoUrl}
                    className="link-ink mt-2 inline-block text-sm font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch the video &rarr;
                  </a>
                </div>
              )}
              {series.length > 1 && post.series && (
                <div className="post-aside-block">
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {post.series}
                  </p>
                  <ol className="post-series mt-3">
                    {series.map((p, i) => (
                      <li key={p.slug}>
                        <span className="num">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {p.slug === post.slug ? (
                          <span aria-current="page" className="text-[var(--text-primary)] font-medium">
                            {p.title}
                          </span>
                        ) : (
                          <Link href={`/blog/${p.slug}`} className="link-ink">
                            {p.title}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="post-aside-block">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Topics
                </p>
                <ul className="tag-list" aria-label="Tags">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={`/blog?tag=${encodeURIComponent(tag)}`}
                        className="tag-item tag-item-btn inline-block"
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="post-body">
              <PostToc headings={post.headings} variant="mobile" />
              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: post.bodyHtml }}
              />
              {series.length > 1 && post.series && (
                <nav
                  aria-label={`Series: ${post.series}`}
                  className="post-series-nav"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="eyebrow-label">{post.series}</p>
                    <p className="meta">
                      Part {seriesIndex + 1} of {series.length}
                    </p>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {prevInSeries ? (
                      <Link
                        href={`/blog/${prevInSeries.slug}`}
                        className="post-series-card"
                      >
                        <span className="text-xs text-[var(--text-muted)]">
                          &larr; Previous in series
                        </span>
                        <span className="post-series-card-title">
                          {prevInSeries.title}
                        </span>
                      </Link>
                    ) : (
                      <span />
                    )}
                    {nextInSeries ? (
                      <Link
                        href={`/blog/${nextInSeries.slug}`}
                        className="post-series-card sm:items-end sm:text-right"
                      >
                        <span className="text-xs text-[var(--text-muted)]">
                          Next in series &rarr;
                        </span>
                        <span className="post-series-card-title">
                          {nextInSeries.title}
                        </span>
                      </Link>
                    ) : (
                      <span />
                    )}
                  </div>
                </nav>
              )}
              <PostFAQs faqs={post.faqs} />
              <PostDisclaimer />
              <div className="post-contact">
                <p className="text-sm font-medium text-[var(--accent)]">
                  Contact
                </p>
                <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)] pretty">
                  Need help with a website, an AI workflow, custom software, or
                  law-firm consulting? Explore the service pages or send a note.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      className="link-accent"
                    >
                      {service.navLabel} &rarr;
                    </Link>
                  ))}
                </div>
                <a href={`mailto:${EMAIL}`} className="btn btn-primary mt-5">
                  {EMAIL}
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="More posts" className="post-pager">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="post-pager-link">
                <span className="text-xs text-[var(--text-muted)]">
                  &larr; Older
                </span>
                <span className="post-pager-title">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link
                href={`/blog/${newer.slug}`}
                className="post-pager-link items-end text-right"
              >
                <span className="text-xs text-[var(--text-muted)]">
                  Newer &rarr;
                </span>
                <span className="post-pager-title">{newer.title}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>
      </main>
      <Footer />
      <PostStructuredData post={post} />
    </>
  );
}

function PostFAQs({ faqs }: { faqs?: Post["faqs"] }) {
  if (!faqs?.length) return null;
  return (
    <section aria-labelledby="post-faqs" className="post-faqs">
      <h2 id="post-faqs">Common questions</h2>
      <dl>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt>{faq.question}</dt>
            <dd>
              {faq.answerHtml ? (
                <span dangerouslySetInnerHTML={{ __html: faq.answerHtml }} />
              ) : (
                faq.answer
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function PostStructuredData({ post }: { post: Post }) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const faq = post.faqs?.length
    ? {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : undefined;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
        datePublished: toIsoDate(post.publishedAt).toISOString(),
        dateModified: toIsoDate(post.updatedAt ?? post.publishedAt).toISOString(),
        wordCount: post.wordCount,
        keywords: post.tags.join(", "),
        ...(post.series
          ? { isPartOf: { "@type": "CreativeWorkSeries", name: post.series } }
          : {}),
        ...(post.videoUrl
          ? { video: { "@type": "VideoObject", url: post.videoUrl, name: post.title } }
          : {}),
        inLanguage: "en-US",
        author: { "@id": PERSON_ID },
        publisher: { "@id": BUSINESS_ID },
        mainEntityOfPage: { "@id": `${url}#webpage` },
      },
      ...(faq ? [faq] : []),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: post.metaTitle,
        description: post.metaDescription,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: faq
          ? [{ "@id": `${url}#article` }, { "@id": `${url}#faq` }]
          : { "@id": `${url}#article` },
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
