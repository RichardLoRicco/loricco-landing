---
title: "Rebuilding an established website without losing search rankings"
slug: "rebuilding-an-established-website-without-losing-rankings"
description: "Most small businesses put off replacing a slow website because they are afraid of tanking their Google traffic. Here is the migration checklist I run before writing a line of new code."
metaTitle: "Rebuilding an Established Website Without Losing Rankings"
metaDescription: "How to replace an aging law firm or local business site without dropping search traffic: URL inventories, 301 redirects, schema checks, and launch-day steps."
publishedAt: "2026-12-15"
series: "Websites"
tags:
  - "Websites"
  - "SEO"
  - "Next.js"
serviceSlugs:
  - "websites-and-ai"
faqs:
  - question: "Can we change our domain name during a rebuild without losing search standing?"
    answer: "Yes, as long as the old domain stays active and serves permanent 301 redirects that map each legacy page to its closest matching page on the new domain. When we replaced an older WordPress site at themackisback.com with chazesposito.com in October 2026, we redirected 92 legacy URLs individually rather than pointing everything at the homepage."
  - question: "Why not just redirect every old URL to the new homepage?"
    answer: "Search engines often treat mass redirects to a homepage as soft 404s, which drops the link equity that specific practice or service pages built up over years. Point each old URL to the closest matching new page instead."
  - question: "What should we check right after DNS switches over?"
    answer: "Test every contact form and phone link on a real phone, verify key 301 redirects with curl or a browser, submit the updated sitemap in Google Search Console and Bing Webmaster Tools, and watch 404 logs for the first couple of weeks so missed legacy URLs get patched quickly."
---

An established law firm or local business usually knows its website is showing its age long before it replaces it. The hesitation is almost always the same: the old site still brings in calls from Google, and the owner has heard a horror story about someone launching a sleek redesign and watching search traffic disappear the next week.

That happens all the time, and it's rarely mysterious. Most ranking drops after a rebuild come from breaking URLs, stripping out metadata, or forgetting to redirect old pages that other sites and Google already trusted.

Preserving existing search standing isn't a post-launch cleanup task. It's the first step before anyone designs a new page.

## Inventory every live URL before you write new code

When I rebuild an existing site, the first file I create isn't a layout. It's a complete list of every URL currently alive on the old domain.

Don't trust the old navigation menu alone. Years of WordPress or Squarespace edits leave behind blog posts, service pages, old campaign URLs, and weird date-based slugs that still get clicks or carry backlinks from local directories. Pull URLs from four places before you build:

1. The existing `/sitemap.xml`
2. Indexed pages in Google Search Console
3. A quick crawl of the live site
4. Legacy paths listed on Google Business Profile, bar directories, or social bios

When I rebuilt [The LoRicco Law Firm](https://loriccolaw.com/) in May 2026 (a separate business in New Haven since 1956, where I'm an attorney), preserving existing URLs came ahead of redesign decisions. On [Chaz Esposito's site](https://chazesposito.com/) in October 2026, replacing the older WordPress site at `themackisback.com` meant mapping and redirecting 92 legacy URLs to their matching new pages.

## Keep good URLs, and 301 everything that moves

If an old URL is clean and already ranking, the easiest way to protect it is not to change it at all. Keep the exact same path on the new site.

When a path does have to change, for example moving off an old WordPress category slug or consolidating duplicate pages, map it one-to-one with a permanent HTTP `301` redirect to the closest equivalent page on the new build.

In Next.js, I keep those redirects explicit in `next.config.ts` so they live in version control alongside the routes and can be verified before launch:

```ts
// next.config.ts
async redirects() {
  return [
    {
      source: "/old-service-page",
      destination: "/services/new-service-page",
      permanent: true,
    },
  ];
}
```

> [!WARNING]
> Avoid redirecting every changed URL to the homepage as a shortcut. If someone clicks an old link about a specific service or location and lands on a generic homepage, users bounce and search engines often treat the redirect as a soft 404.

People sometimes ask whether trailing slashes or uppercase letters really matter. They do. Pick one canonical style (on my Next.js builds, no trailing slash on internal paths) and make sure old variants resolve cleanly in one hop rather than bouncing through a redirect chain.

## Carry over page intent, metadata, and structured data

A faster framework doesn't save a page if the rewrite accidentally deletes the plain answers people were searching for. Before rewriting copy for an established service or practice page, check what queries actually bring visitors to that URL today. Keep the substance and clarity, even when you tighten the layout and remove clutter.

On the technical side, three things get dropped constantly during redesigns:

- **Titles and meta descriptions:** carry over or intentionally improve every page's `<title>`, meta description, and canonical tag. Don't launch with default template titles.
- **Structured data (JSON-LD):** define the business entity, locations, services, and FAQs cleanly so search engines and AI search tools don't have to guess basic facts like your address or service area.
- **Validation beyond one tool:** run your JSON-LD through `validator.schema.org`, not just Google's Rich Results Test. Google's tool only checks a narrow set of rich-snippet types and will quietly ignore schema errors in the rest of your graph.

When we replaced an aging Squarespace site for [Omni Physical & Aquatic Therapy](https://www.omnicanhelp.com/) in August 2026 with a bilingual English and Spanish Next.js build, and rebuilt [The LoRicco Law Firm](https://loriccolaw.com/) in May 2026, fast mobile performance and clean structured data were built in from the start. Measured in October 2026 on mobile Lighthouse, Omni scored 97 Performance with 100s in Accessibility, Best Practices, and SEO, and LoRicco Law scored 99 Performance with 100s across the other three. Good Lighthouse scores alone don't guarantee higher rankings, and nobody should promise you they do, but clean HTML, fast mobile loads, and unbroken URLs give search engines zero technical reasons to downgrade you.

## Test lead capture like a real customer before DNS moves

Before you worry about search rankings, check the one thing that actually pays the bills: can a person on a phone call you or submit the contact form?

I've seen brand-new sites launch with a broken form handler, an unverified sender domain that dumps leads straight into spam, or a phone number that isn't clickable on mobile. Fill out your own contact form on the staging URL and again on production right after DNS flips, and verify the email lands in the real inbox someone actually checks.

## The migration checklist

Here is the sequence I run on every established-site rebuild:

| Phase | What gets checked |
|---|---|
| Before coding | Crawl live site, export Search Console URLs, log every external profile link, build a one-to-one redirect map |
| During build | Preserve key slugs, add explicit 301s in code, carry over page intent and canonical metadata, build JSON-LD and check `validator.schema.org` |
| Launch day | Verify HTTPS and DNS, curl key 301s, submit a real test lead through every form, click every `tel:` link on a phone |
| First two weeks | Submit updated sitemap in Google Search Console and Bing Webmaster Tools, monitor 404 logs, add 301s for any missed legacy paths |

That last row matters more than most people expect. Even after a careful inventory, older Squarespace or WordPress sites almost always have one or two forgotten URLs floating around on an old directory or PDF. Watching your 404s for the first two weeks after launch and patching them right away keeps small leaks from lingering.

You don't have to stay trapped on a slow ten-year-old site just because it ranks today. Treat the URLs and page intent as assets you're moving carefully into a better building, and the launch turns into a routine engineering checklist instead of a gamble.
