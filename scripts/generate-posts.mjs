/*
  Compiles content/posts/authored/*.md into content/posts/authored.generated.ts.
  Adapted from the LoRicco Law site's generator: Markdown in, a typed, sanitized
  module out, and a loud failure on anything the post template cannot render.

  `node scripts/generate-posts.mjs`           write the module
  `node scripts/generate-posts.mjs --check`   fail if the module is stale
*/
import fsSync from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import { SKIP, visit } from "unist-util-visit";

const root = process.cwd();
const publicDir = path.join(root, "public");
const authoredDir = path.join(root, "content", "posts", "authored");
const generatedPath = path.join(root, "content", "posts", "authored.generated.ts");

const RESERVED_SLUGS = new Set(["feed.xml", "page"]);
const VALID_SERVICE_SLUGS = new Set([
  "websites-and-ai",
  "law-firm-consulting",
  "startups",
]);
const RESERVED_HEADING_IDS = new Set([
  "main-content",
  "top",
  "post-faqs",
  "blog-heading",
  "services-menu",
  "mobile-menu",
]);
const CALLOUT_META = {
  NOTE: { kind: "note", label: "Note" },
  TIP: { kind: "tip", label: "Tip" },
  WARNING: { kind: "warning", label: "Warning" },
};
const SAFE_CODE_LANG = /^[a-z0-9_+-]+$/i;
const SAFE_IMAGE_EXT = /\.(?:png|jpe?g|webp|avif|gif|svg)$/i;

const htmlSchema = {
  clobberPrefix: "",
  clobber: [],
  tagNames: [
    "a",
    "aside",
    "blockquote",
    "br",
    "code",
    "div",
    "em",
    "figcaption",
    "figure",
    "h2",
    "h3",
    "img",
    "li",
    "ol",
    "p",
    "pre",
    "strong",
    "table",
    "tbody",
    "td",
    "th",
    "thead",
    "tr",
    "ul",
  ],
  attributes: {
    a: ["href", "title", "ariaLabel", ["className", "heading-anchor"]],
    aside: [
      "ariaLabel",
      ["dataCallout", "note", "tip", "warning"],
      ["className", "callout", "callout-note", "callout-tip", "callout-warning"],
    ],
    code: [["className", /^language-[a-z0-9_+-]+$/i]],
    div: [["className", "table-scroll"]],
    figure: [["className", "post-figure"]],
    h2: ["id"],
    h3: ["id"],
    img: ["src", "alt", "title", ["loading", "lazy"], ["decoding", "async"]],
    p: [["className", "callout-title"]],
    pre: [["dataLanguage", /^[a-z0-9_+-]+$/i]],
    td: [["align", "left", "center", "right"]],
    th: [["align", "left", "center", "right"]],
  },
  protocols: {
    href: ["http", "https", "mailto", "tel"],
    src: ["https"],
  },
};

const supportedBodyNodes = new Set([
  "blockquote",
  "break",
  "code",
  "emphasis",
  "heading",
  "image",
  "inlineCode",
  "link",
  "list",
  "listItem",
  "paragraph",
  "root",
  "strong",
  "table",
  "tableCell",
  "tableRow",
  "text",
]);

const supportedFaqNodes = new Set([
  "break",
  "emphasis",
  "inlineCode",
  "link",
  "paragraph",
  "root",
  "strong",
  "text",
]);

// Heuristics, not limits: search engines show roughly this much before
// truncating. Warn and never truncate reviewed copy.
const TITLE_HEURISTIC = 60;
const DESCRIPTION_HEURISTIC = 160;

// The post template renders the general-information line on every post, so a
// body that repeats it would show it twice.
const DISCLAIMER_FRAGMENT = /general information,? not legal advice/i;

const checkMode = process.argv.includes("--check");
const warnings = [];

const files = (await fs.readdir(authoredDir)).filter((f) => f.endsWith(".md")).sort();
const posts = [];
const seenSlugs = new Set();

for (const file of files) {
  const source = await fs.readFile(path.join(authoredDir, file), "utf8");
  const { data: fm, content } = matter(source);

  const slug = expectString(fm.slug, file, "slug");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: slug must be lowercase words joined by single hyphens`);
  }
  if (RESERVED_SLUGS.has(slug)) throw new Error(`${file}: slug "${slug}" is reserved`);
  if (seenSlugs.has(slug)) throw new Error(`${file}: duplicate slug "${slug}"`);
  seenSlugs.add(slug);

  const publishedAt = expectDate(fm.publishedAt, file, "publishedAt");
  const updatedAt = optionalDate(fm.updatedAt, file, "updatedAt");
  if (updatedAt !== undefined && updatedAt < publishedAt) {
    throw new Error(`${file}: updatedAt (${updatedAt}) precedes publishedAt (${publishedAt})`);
  }

  if (DISCLAIMER_FRAGMENT.test(content)) {
    throw new Error(`${file}: the body repeats the general-information line the template already renders`);
  }

  const serviceSlugs = optionalServiceSlugs(fm.serviceSlugs, file);
  const { html: bodyHtml, headings } = await compileMarkdown(content, file, {
    isFaq: false,
  });
  const faqs = await compileFaqs(fm.faqs ?? [], file);

  const post = {
    slug,
    title: expectString(fm.title, file, "title"),
    description: expectString(fm.description, file, "description"),
    metaTitle: expectString(fm.metaTitle, file, "metaTitle"),
    metaDescription: expectString(fm.metaDescription, file, "metaDescription"),
    publishedAt,
    updatedAt,
    series: optionalString(fm.series, file, "series"),
    tags: expectStringArray(fm.tags, file, "tags"),
    serviceSlugs,
    videoUrl: optionalUrl(fm.videoUrl, file, "videoUrl"),
    wordCount: countWords(content),
    headings,
    bodyHtml,
    faqs: faqs.length ? faqs : undefined,
  };

  for (const field of ["metaTitle", "metaDescription", "title", "description"]) {
    // Dash punctuation is a house rule for search-facing copy (hyphens inside
    // compound words are fine).
    if (/\s[–—-]\s|[–—]/.test(post[field])) {
      throw new Error(`${file}: ${field} uses dash punctuation`);
    }
  }
  if (post.metaTitle.length > TITLE_HEURISTIC) {
    warnings.push(`${file}: metaTitle is ${post.metaTitle.length} chars (heuristic ${TITLE_HEURISTIC})`);
  }
  if (post.metaDescription.length > DESCRIPTION_HEURISTIC) {
    warnings.push(`${file}: metaDescription is ${post.metaDescription.length} chars (heuristic ${DESCRIPTION_HEURISTIC})`);
  }

  posts.push(stripUndefined(post));
}

posts.sort((a, b) => {
  const byDate = b.publishedAt.localeCompare(a.publishedAt);
  return byDate !== 0 ? byDate : a.slug.localeCompare(b.slug);
});

for (const w of warnings) console.warn(w);

const generated = `import type { Post } from "./schema";

// Generated by scripts/generate-posts.mjs from content/posts/authored/*.md. Do not hand-edit.
export const authoredPosts: readonly Post[] = ${JSON.stringify(posts, null, 2)};
`;

if (checkMode) {
  const existing = await fs.readFile(generatedPath, "utf8").catch(() => "");
  if (existing !== generated) {
    console.error("Generated post data is stale. Run `npm run generate:posts` and commit the result.");
    process.exit(1);
  }
  console.log(`Generated post data is up to date for ${posts.length} posts.`);
} else {
  await fs.writeFile(generatedPath, generated);
  console.log(`Generated ${posts.length} posts.`);
}

async function compileFaqs(faqs, file) {
  if (!Array.isArray(faqs)) throw new Error(`${file}: faqs must be a list`);
  const out = [];
  for (const [i, faq] of faqs.entries()) {
    const label = `${file}: faqs[${i}]`;
    const question = expectString(faq?.question, label, "question");
    const markdown = expectString(faq?.answer, label, "answer");
    const { html: compiled } = await compileMarkdown(markdown, label, { isFaq: true });
    const html = inlineFromSingleParagraph(compiled);
    const rich = /[[*_`<>]/.test(markdown);
    out.push(stripUndefined({ question, answer: plainText(html), answerHtml: rich ? html : undefined }));
  }
  return out;
}

async function compileMarkdown(markdown, label, { isFaq }) {
  const headings = [];
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(validateMarkdown(label, isFaq))
    .use(remarkRehype)
    .use(rehypeTransformPost(headings, isFaq))
    .use(rehypeSanitize, htmlSchema)
    .use(rehypeStringify);

  const html = String(await processor.process(markdown)).trim();
  return { html, headings };
}

function validateMarkdown(label, isFaq) {
  const allowed = isFaq ? supportedFaqNodes : supportedBodyNodes;
  return () => (tree) => {
    visit(tree, (node) => {
      if (!allowed.has(node.type)) {
        throw new Error(`${label}: unsupported Markdown node "${node.type}"`);
      }
      if (node.type === "heading" && node.depth !== 2 && node.depth !== 3) {
        throw new Error(`${label}: only ## and ### headings are supported`);
      }
      if (node.type === "listItem" && node.checked !== null && node.checked !== undefined) {
        throw new Error(`${label}: task list checkboxes are not supported`);
      }
      if (node.type === "link") validateHref(node.url, label);
      if (node.type === "image") validateImage(node, label);
      if (node.type === "code" && node.lang && !SAFE_CODE_LANG.test(node.lang)) {
        throw new Error(`${label}: unsupported code block language "${node.lang}"`);
      }
      if (node.type === "blockquote") validateCalloutMarker(node, label);
    });
  };
}

function validateCalloutMarker(node, label) {
  const firstParagraph = node.children?.[0];
  if (!firstParagraph || firstParagraph.type !== "paragraph") return;
  const firstChild = firstParagraph.children?.[0];
  if (!firstChild || firstChild.type !== "text") return;
  const match = firstChild.value.match(/^\[!([^\]]+)\]/);
  if (!match) return;
  const kind = match[1].toUpperCase();
  if (!Object.prototype.hasOwnProperty.call(CALLOUT_META, kind)) {
    throw new Error(
      `${label}: unsupported callout "[!${match[1]}]" (supported: [!NOTE], [!TIP], [!WARNING])`,
    );
  }
}

function rehypeTransformPost(headings, isFaq) {
  return () => (tree) => {
    if (isFaq) return;

    const usedIds = new Map();

    visit(tree, "element", (node, index, parent) => {
      // 1. Headings: attach stable slug id + clickable anchor link and collect TOC metadata.
      if (node.tagName === "h2" || node.tagName === "h3") {
        const text = hastText(node).trim();
        const base = slugifyHeading(text);
        const safeBase = RESERVED_HEADING_IDS.has(base) ? `${base}-section` : base;
        const count = (usedIds.get(safeBase) ?? 0) + 1;
        usedIds.set(safeBase, count);
        const id = count === 1 ? safeBase : `${safeBase}-${count}`;

        headings.push({
          id,
          text,
          depth: node.tagName === "h2" ? 2 : 3,
        });

        node.properties = { ...(node.properties ?? {}), id };
        node.children.push({
          type: "element",
          tagName: "a",
          properties: {
            href: `#${id}`,
            className: ["heading-anchor"],
            ariaLabel: `Link to section: ${text}`,
          },
          children: [{ type: "text", value: "#" }],
        });
        return;
      }

      // 2. Fenced code blocks: attach data-language on <pre> when a language is specified.
      if (node.tagName === "pre") {
        const codeChild = node.children.find(
          (child) => child.type === "element" && child.tagName === "code",
        );
        const classes = Array.isArray(codeChild?.properties?.className)
          ? codeChild.properties.className
          : [];
        const langClass = classes.find((c) => typeof c === "string" && c.startsWith("language-"));
        if (langClass) {
          const lang = langClass.slice("language-".length).toLowerCase();
          if (lang && lang !== "text" && lang !== "plain" && SAFE_CODE_LANG.test(lang)) {
            node.properties = { ...(node.properties ?? {}), dataLanguage: lang };
          }
        }
        return;
      }

      // 3. GitHub-style callouts: > [!NOTE], > [!TIP], > [!WARNING].
      if (node.tagName === "blockquote") {
        const firstPIndex = node.children.findIndex(
          (child) => child.type === "element" && child.tagName === "p",
        );
        if (firstPIndex === -1) return;
        const firstP = node.children[firstPIndex];
        const firstChild = firstP.children?.[0];
        if (!firstChild || firstChild.type !== "text") return;

        const match = firstChild.value.match(/^\[!(NOTE|TIP|WARNING)\](?:\r?\n|$)/i);
        if (!match) return;

        const meta = CALLOUT_META[match[1].toUpperCase()];
        const remainder = firstChild.value.slice(match[0].length);
        if (remainder.length > 0) {
          firstChild.value = remainder;
        } else {
          firstP.children.shift();
          if (firstP.children[0]?.type === "element" && firstP.children[0].tagName === "br") {
            firstP.children.shift();
          }
        }

        const hasParagraphContent = firstP.children.some(
          (child) => child.type !== "text" || child.value.trim().length > 0,
        );
        if (!hasParagraphContent) {
          node.children.splice(firstPIndex, 1);
        }

        node.tagName = "aside";
        node.properties = {
          className: ["callout", `callout-${meta.kind}`],
          dataCallout: meta.kind,
          ariaLabel: meta.label,
        };
        node.children.unshift({
          type: "element",
          tagName: "p",
          properties: { className: ["callout-title"] },
          children: [{ type: "text", value: meta.label }],
        });
        return;
      }

      // 4. Tables: wrap in a horizontally scrollable container for mobile viewports.
      if (node.tagName === "table" && parent && typeof index === "number") {
        const parentClasses = Array.isArray(parent.properties?.className)
          ? parent.properties.className
          : [];
        if (parent.type === "element" && parent.tagName === "div" && parentClasses.includes("table-scroll")) {
          return;
        }
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"] },
          children: [node],
        };
        return SKIP;
      }

      // 5. Images: add lazy loading and upgrade standalone images inside <p> to <figure>.
      if (node.tagName === "img") {
        node.properties = {
          ...(node.properties ?? {}),
          loading: "lazy",
          decoding: "async",
        };
        return;
      }

      if (node.tagName === "p" && parent && typeof index === "number") {
        const meaningful = node.children.filter(
          (child) => child.type !== "text" || child.value.trim().length > 0,
        );
        if (
          meaningful.length === 1 &&
          meaningful[0].type === "element" &&
          meaningful[0].tagName === "img"
        ) {
          const img = meaningful[0];
          img.properties = {
            ...(img.properties ?? {}),
            loading: "lazy",
            decoding: "async",
          };
          const caption = typeof img.properties.title === "string" ? img.properties.title.trim() : "";
          const figureChildren = [img];
          if (caption) {
            figureChildren.push({
              type: "element",
              tagName: "figcaption",
              properties: {},
              children: [{ type: "text", value: caption }],
            });
          }
          parent.children[index] = {
            type: "element",
            tagName: "figure",
            properties: { className: ["post-figure"] },
            children: figureChildren,
          };
          return SKIP;
        }
      }
    });
  };
}

function hastText(node) {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  if (Array.isArray(node.children)) return node.children.map(hastText).join("");
  return "";
}

function slugifyHeading(text) {
  const slug = text
    .toLowerCase()
    .replace(/['’"`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "section";
}

function validateHref(href, label) {
  if (typeof href !== "string" || href.length === 0) throw new Error(`${label}: empty link href`);
  if (href.startsWith("#")) return;
  if (href.startsWith("/")) {
    if (href.startsWith("//")) throw new Error(`${label}: protocol-relative links are not supported`);
    const pathPart = href.split(/[?#]/)[0];
    // This site does not use trailing slashes (next.config.ts default).
    if (pathPart !== "/" && pathPart.endsWith("/")) {
      throw new Error(`${label}: internal links must not end with a slash: ${href}`);
    }
    return;
  }
  if (!/^https?:\/\//i.test(href) && !/^(?:mailto|tel):/i.test(href)) {
    throw new Error(`${label}: external links must use http, https, mailto, or tel: ${href}`);
  }
}

function validateImage(node, label) {
  const src = node.url;
  const alt = node.alt;
  if (typeof alt !== "string" || alt.trim().length === 0) {
    throw new Error(`${label}: images must include descriptive alt text: ${src}`);
  }
  if (typeof src !== "string" || src.length === 0) {
    throw new Error(`${label}: empty image src`);
  }
  if (src.startsWith("/")) {
    if (src.startsWith("//")) {
      throw new Error(`${label}: protocol-relative image paths are not supported: ${src}`);
    }
    const cleanPath = src.split(/[?#]/)[0];
    if (cleanPath.includes("..")) {
      throw new Error(`${label}: image path must not contain "..": ${src}`);
    }
    if (!SAFE_IMAGE_EXT.test(cleanPath)) {
      throw new Error(`${label}: image path must use a standard image extension: ${src}`);
    }
    const resolved = path.resolve(publicDir, cleanPath.slice(1));
    if (!resolved.startsWith(`${publicDir}${path.sep}`) || !fsSync.existsSync(resolved)) {
      throw new Error(`${label}: local image not found under public/: ${src}`);
    }
    return;
  }
  if (!/^https:\/\//i.test(src)) {
    throw new Error(`${label}: external images must use https://: ${src}`);
  }
}

function countWords(markdown) {
  return markdown
    .replace(/\[!(?:NOTE|TIP|WARNING)\]/gi, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/```[a-z0-9_+-]*/gi, " ")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\b---+\b/g, " ")
    .split(/\s+/)
    .filter((token) => /[a-z0-9]/i.test(token)).length;
}

function expectString(v, file, field) {
  if (typeof v !== "string" || v.trim().length === 0) throw new Error(`${file}: ${field} must be a non-empty string`);
  return v;
}
function optionalString(v, file, field) {
  return v === undefined ? undefined : expectString(v, file, field);
}
function optionalUrl(v, file, field) {
  if (v === undefined) return undefined;
  const s = expectString(v, file, field);
  if (!/^https:\/\//.test(s)) throw new Error(`${file}: ${field} must be an https URL`);
  return s;
}
function expectStringArray(v, file, field) {
  if (!Array.isArray(v) || v.length === 0) throw new Error(`${file}: ${field} must be a non-empty list`);
  return v.map((item, i) => expectString(item, file, `${field}[${i}]`));
}
function optionalServiceSlugs(v, file) {
  if (v === undefined) return undefined;
  const list = expectStringArray(v, file, "serviceSlugs");
  const seen = new Set();
  for (const slug of list) {
    if (!VALID_SERVICE_SLUGS.has(slug)) {
      throw new Error(
        `${file}: invalid serviceSlug "${slug}" (allowed: ${[...VALID_SERVICE_SLUGS].join(", ")})`,
      );
    }
    if (seen.has(slug)) {
      throw new Error(`${file}: duplicate serviceSlug "${slug}"`);
    }
    seen.add(slug);
  }
  return list;
}
function expectDate(v, file, field) {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : v;
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`${file}: ${field} must be YYYY-MM-DD`);
  return s;
}
function optionalDate(v, file, field) {
  return v === undefined ? undefined : expectDate(v, file, field);
}
function stripUndefined(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));
}
function inlineFromSingleParagraph(html) {
  if (!html.startsWith("<p>") || !html.endsWith("</p>")) return html;
  const inner = html.slice(3, -4);
  return inner.includes("</p>") ? html : inner;
}
function plainText(html) {
  return decode(
    html
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/?(?:p|li|ul|ol|h2|h3|blockquote|aside|tr|th|td|pre|figcaption)[^>]*>/gi, " ")
      .replace(/<[^>]*>/g, ""),
  )
    .replace(/\s+/g, " ")
    .trim();
}
function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#([0-9]+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}
