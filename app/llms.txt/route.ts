import { getAllPosts } from "@/content/posts";
import { liveApps } from "@/app/lib/apps";
import { services } from "@/app/lib/services";
import { EMAIL, absoluteUrl } from "@/app/lib/site";

export const dynamic = "force-static";

function entry(
  title: string,
  path: `/${string}` | `https://${string}`,
  description: string,
) {
  if (/[[\]\\\r\n]/.test(title) || /[\r\n]/.test(description)) {
    throw new Error(`llms.txt entry would break markdown: ${title}`);
  }
  const href = path.startsWith("/") ? absoluteUrl(path as `/${string}`) : path;
  return `- [${title}](${href}): ${description}`;
}

export function GET() {
  const posts = getAllPosts().map((post) =>
    entry(
      post.title,
      `/blog/${post.slug}`,
      `${post.description} (Published ${post.publishedAt})`,
    ),
  );
  const apps = liveApps.map((app) =>
    entry(
      app.name,
      (app.siteUrl ?? app.appStoreUrl ?? "/apps") as `https://${string}`,
      `${app.tagline} ${app.description}`,
    ),
  );

  const body = `# LoRicco & Co.

> LoRicco & Co. is the New Haven, Connecticut company founded by Richard T. LoRicco, an attorney, MBA, and software engineer. Services span websites, search visibility, and practical AI systems for law firms and local businesses; v1 software, product execution, and business foundations for startups; and behind-the-scenes technical and legal consulting for law firms.

Email: ${EMAIL}
Base: New Haven, CT

## Services

${services.map((service) => entry(service.title, service.href, service.description)).join("\n")}

## Work

${[
  entry(
    "Work",
    "/#work",
    "Recent client websites rebuilt and maintained by LoRicco & Co.: Omni Physical & Aquatic Therapy (omnicanhelp.com), The LoRicco Law Firm (loriccolaw.com), and Chaz Esposito / Mack Is Back (chazesposito.com), alongside human-in-the-loop AI workflows and full-stack/AI infrastructure engineering.",
  ),
  entry(
    "How an engagement starts",
    "/#how-work-starts",
    "Every engagement begins with a discovery call, followed by a written assessment or scope with clear pricing before build work starts.",
  ),
].join("\n")}

## Apps

Published on the App Store. The full list is at ${absoluteUrl("/apps")}.

${apps.join("\n")}

## Blog

Working notes by Richard T. LoRicco. General information, not legal advice.

${posts.length ? posts.join("\n") : "- (No posts yet.)"}

## Optional

${[
  entry("About", "/#about", "Background, education, engineering stack, confidentiality, and ownership terms."),
  entry("Contact", "/#contact", `Email ${EMAIL}. Replies typically within one business day.`),
  entry("RSS", "/blog/feed.xml", "The blog's RSS 2.0 feed."),
].join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
