# Blog posts

Posts live in `content/posts/authored/*.md`, one file per post, named
`YYYY-MM-DD-slug.md`. `npm run generate:posts` compiles them into
`content/posts/authored.generated.ts`, which the `/blog` routes import. The
generator runs before `dev`, `build`, and `lint`; do not edit the generated
file by hand.

The posts are drafted by the LoRicco & Co. content pipeline
(`loricco-and-co/internal/own-content/`) and reviewed by Richard before they
merge. Nothing publishes without that review.

## Frontmatter

Required:

- `title`: the visible headline and the JSON-LD headline.
- `slug`: lowercase words joined by hyphens. Becomes `/blog/<slug>`.
- `description`: the summary under the headline, the index entry, and the
  RSS description.
- `metaTitle`: about 60 characters. Becomes the browser and search title
  (suffix-free) and the share-card title. Hedge exactly as the body hedges;
  no dash punctuation.
- `metaDescription`: about 160 characters. Same rules.
- `publishedAt`: `YYYY-MM-DD`.
- `tags`: a short list, shown as "Filed under".

Optional:

- `updatedAt`: `YYYY-MM-DD`. Equal to `publishedAt` on first publish; bump it
  only for a substantive revision (a later date renders "Updated").
- `series`: a name shared by related posts. When two or more posts share a
  series, the post page renders ordered series navigation in the sidebar and
  footer, and the `/blog` index adds series filtering.
- `serviceSlugs`: optional list of service page slugs where this post should
  appear under "Related writing". Allowed values match `/services/*`:
  `websites-and-ai`, `law-firm-consulting`, `startups`.
- `videoUrl`: the YouTube explainer the post is the written twin of, once it
  is up. Shown as "Watch" in the sidebar and as `video` in the JSON-LD.
- `faqs`: a list of `question` / `answer` pairs. Answers are Markdown; the
  generator produces plain text for the FAQPage JSON-LD and sanitized HTML
  for the page.

## Body rules

Supported Markdown: paragraphs, `##` and `###` headings, ordered and unordered
lists, blockquotes, GitHub-style callouts, fenced code blocks, GFM tables,
images, bold, italic, inline code, links, and line breaks. Anything else
(including raw HTML, task lists, or unsupported heading depths) fails the build.

- **Headings & Table of Contents:** `##` and `###` headings automatically
  receive stable slug `id` attributes, anchor links, and a desktop sticky Table
  of Contents in the post sidebar.
- **Fenced code blocks:** use standard triple backticks with an optional
  language tag (`ts`, `js`, `bash`, `text`, etc.). Language tags must use
  alphanumeric characters, `_`, `+`, or `-`.
- **GFM tables:** standard Markdown pipe tables are supported and wrapped in a
  horizontally scrollable container on narrow screens.
- **Callouts:** start a blockquote with `> [!NOTE]`, `> [!TIP]`, or
  `> [!WARNING]` on its own line to render a styled callout block. Regular
  blockquotes without a marker render as standard quotations.
- **Images:** use `![descriptive alt text](/path/to/image.png)` (or an optional
  title `![alt](/img.png "Caption")` to render a figure caption). Non-empty alt
  text is required. Paths must be local files under `public/` (no `..` or `//`)
  or `https://` URLs with a standard image extension.
- **Links:** internal links have no trailing slash (`/blog/some-post`,
  `/#services`). External links use `https`, `http`, `mailto`, or `tel`.
- Do not write the general-information line into the body; the template
  renders it after every post and the generator rejects a body that repeats it.
- Attorney-advertising posture applies to every post: no results claims
  without a date and a source, no "specialist" or "expert", no guarantees,
  and no prices or offers. The only call to action is the email address,
  which the template renders.
