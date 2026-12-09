import { ImageResponse } from "next/og";
import type { Post } from "@/content/posts";
import { formatDisplayDate, readingTime } from "./dates";
import { AUTHOR, SITE_NAME } from "./site";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

export function renderPostOgImage(post: Post | undefined) {
  const title = post?.title ?? "Working notes";
  const description =
    post?.description ??
    "Notes on websites, AI workflows, and software for law firms and local businesses.";
  const eyebrow = post?.series ?? "Working notes";
  const metaLine = post
    ? `${AUTHOR.name}  ·  ${formatDisplayDate(post.publishedAt)}  ·  ${readingTime(post.wordCount)}`
    : AUTHOR.name;
  const titleSize = title.length > 68 ? 48 : title.length > 48 ? 56 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f5f1e8",
          color: "#191714",
          padding: "56px 68px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Top burgundy editorial bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            backgroundColor: "#7a1f1f",
          }}
        />

        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(25, 23, 20, 0.14)",
            paddingBottom: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              fontWeight: 600,
              color: "#7a1f1f",
              fontFamily: "sans-serif",
            }}
          >
            <span>{eyebrow}</span>
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "#191714",
              letterSpacing: "-0.015em",
            }}
          >
            {SITE_NAME}
          </div>
        </div>

        {/* Main headline & summary */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            marginTop: 24,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
              color: "#191714",
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#4e483f",
              maxWidth: 960,
              fontFamily: "sans-serif",
            }}
          >
            {description.length > 175
              ? `${description.slice(0, 172).trimEnd()}...`
              : description}
          </div>
        </div>

        {/* Footer metadata row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(25, 23, 20, 0.14)",
            paddingTop: 22,
            fontFamily: "sans-serif",
          }}
        >
          <div
            style={{
              fontSize: 20,
              color: "#6e665a",
            }}
          >
            {metaLine}
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#7a1f1f",
              fontWeight: 500,
            }}
          >
            loriccoandco.com/blog
          </div>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE },
  );
}
