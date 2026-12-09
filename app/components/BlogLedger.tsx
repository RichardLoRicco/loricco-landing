"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { formatShortDate, readingTime } from "../lib/dates";

export type BlogLedgerPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  wordCount: number;
  series?: string;
  tags: readonly string[];
};

const FILTER_EVENT = "blog-filter-change";

function subscribeSearch(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(FILTER_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(FILTER_EVENT, onChange);
  };
}

function getClientSearch() {
  return window.location.search;
}

function getServerSearch() {
  return "";
}

export default function BlogLedger({ posts }: { posts: readonly BlogLedgerPost[] }) {
  const search = useSyncExternalStore(
    subscribeSearch,
    getClientSearch,
    getServerSearch,
  );

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag);
  }, [posts]);

  const allSeries = useMemo(() => {
    const seen = new Set<string>();
    for (const post of posts) {
      if (post.series) seen.add(post.series);
    }
    return [...seen].sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const { selectedTag, selectedSeries } = useMemo(() => {
    const params = new URLSearchParams(search);
    const rawTag = params.get("tag");
    const rawSeries = params.get("series");
    return {
      selectedTag: rawTag && allTags.includes(rawTag) ? rawTag : null,
      selectedSeries: rawSeries && allSeries.includes(rawSeries) ? rawSeries : null,
    };
  }, [search, allTags, allSeries]);

  const updateFilters = (nextTag: string | null, nextSeries: string | null) => {
    const params = new URLSearchParams();
    if (nextSeries) params.set("series", nextSeries);
    if (nextTag) params.set("tag", nextTag);
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
    window.dispatchEvent(new Event(FILTER_EVENT));
  };

  const toggleTag = (tag: string | null) => {
    updateFilters(selectedTag === tag ? null : tag, selectedSeries);
  };

  const toggleSeries = (series: string | null) => {
    updateFilters(selectedTag, selectedSeries === series ? null : series);
  };

  const clearFilters = () => {
    updateFilters(null, null);
  };

  const filtered = useMemo(
    () =>
      posts.filter((post) => {
        if (selectedSeries && post.series !== selectedSeries) return false;
        if (selectedTag && !post.tags.includes(selectedTag)) return false;
        return true;
      }),
    [posts, selectedSeries, selectedTag],
  );

  const hasFilters = selectedTag !== null || selectedSeries !== null;
  const showFilterBar = allTags.length > 1 || allSeries.length > 1;

  if (posts.length === 0) {
    return (
      <p className="mt-12 text-sm text-[var(--text-muted)]">
        Nothing published yet.
      </p>
    );
  }

  return (
    <div className="mt-10">
      {showFilterBar && (
        <div className="blog-filters" role="region" aria-label="Filter working notes">
          {allSeries.length > 1 && (
            <div className="filter-group">
              <span className="filter-label">Series</span>
              <div className="filter-chips">
                <button
                  type="button"
                  onClick={() => updateFilters(selectedTag, null)}
                  aria-pressed={selectedSeries === null}
                  className="filter-chip"
                >
                  All
                </button>
                {allSeries.map((series) => (
                  <button
                    key={series}
                    type="button"
                    onClick={() => toggleSeries(series)}
                    aria-pressed={selectedSeries === series}
                    className="filter-chip"
                  >
                    {series}
                  </button>
                ))}
              </div>
            </div>
          )}

          {allTags.length > 1 && (
            <div className="filter-group">
              <span className="filter-label">Topics</span>
              <div className="filter-chips">
                <button
                  type="button"
                  onClick={() => updateFilters(null, selectedSeries)}
                  aria-pressed={selectedTag === null}
                  className="filter-chip"
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed={selectedTag === tag}
                    className="filter-chip"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasFilters && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[var(--text-muted)]">
              <p role="status">
                Showing {filtered.length} of {posts.length}{" "}
                {posts.length === 1 ? "note" : "notes"}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="link-ink text-xs"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-sm text-[var(--text-secondary)]">
            No notes match the current filter combination.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn btn-secondary btn-sm mt-4"
          >
            Show all notes
          </button>
        </div>
      ) : (
        <ol className="post-ledger mt-8" aria-label="Posts, newest first">
          {filtered.map((post) => (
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
                    <p className="eyebrow-label mb-2">
                      <button
                        type="button"
                        onClick={() => toggleSeries(post.series ?? null)}
                        className="cursor-pointer text-left hover:underline"
                      >
                        {post.series}
                      </button>
                    </p>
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
                  <p className="post-row-tags-label text-xs text-[var(--text-muted)]">
                    Topics
                  </p>
                  <ul className="tag-list" aria-label="Tags">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <button
                          type="button"
                          onClick={() => toggleTag(tag)}
                          aria-pressed={selectedTag === tag}
                          className="tag-item tag-item-btn"
                        >
                          {tag}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
