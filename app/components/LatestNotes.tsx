import Link from "next/link";
import Reveal from "./Reveal";
import { getAllPosts } from "@/content/posts";
import { formatShortDate, readingTime } from "../lib/dates";

export default function LatestNotes() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section
      id="notes"
      aria-labelledby="notes-heading"
      className="section-band"
    >
      <div className="page-gutter">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Working notes</p>
            <h2 id="notes-heading" className="mt-2 balance">
              From the blog
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
              Practical notes on building websites, running AI workflows with
              human sign-off, and the rules that apply to Connecticut law firms.
            </p>
          </div>
          <Link href="/blog" className="link-accent text-sm font-medium">
            All working notes &rarr;
          </Link>
        </div>

        <ol className="post-ledger mt-10" aria-label="Recent working notes">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 40}>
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
                    <h3 className="post-row-title">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="post-row-link"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] pretty">
                      {post.description}
                    </p>
                  </div>
                  <div className="post-row-tags">
                    <p className="post-row-tags-label text-xs text-[var(--text-muted)]">
                      Topics
                    </p>
                    <ul className="tag-list" aria-label="Tags">
                      {post.tags.map((tag) => (
                        <li key={tag} className="tag-item">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
