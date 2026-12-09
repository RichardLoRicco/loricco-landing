---
title: "Why shorter CLAUDE.md files and deterministic linters beat bloated prompt bibles"
slug: "shorter-claude-md-files-and-deterministic-linters"
description: "Most teams keep adding paragraphs to CLAUDE.md every time a coding agent makes a mistake. Moving mechanical rules out of prose and into fast scripts gets better output with less friction."
metaTitle: "Shorter CLAUDE.md Files and Deterministic Linters"
metaDescription: "Long instruction files drift and get ignored by coding agents. Here is how I cut my workspace rules down and moved mechanical checks into fast scripts."
publishedAt: "2026-12-22"
series: "Running the practice on agents"
tags:
  - "Agents"
  - "Engineering"
  - "Workflows"
serviceSlugs:
  - "startups"
faqs:
  - question: "How long should a CLAUDE.md or AGENTS.md file be?"
    answer: "Short enough that a person can read it in two minutes. In my own operations workspace, CLAUDE.md is 50 lines and AGENTS.md is a 17-line cross-agent entrypoint that points to it. Everything detailed lives in a single canonical file that gets read only when a task touches that domain."
  - question: "What should move out of CLAUDE.md into a script?"
    answer: "Any check that has a clear pass or fail answer: banned phrases, dash punctuation, metadata length limits, trailing slashes on internal links, retired terminology, stale doc headers, and unsupported Markdown syntax."
  - question: "Do I need a complex framework to build these linters?"
    answer: "No. Standard-library Python scripts or small Node build hooks are plenty. Zero third-party dependencies means they run in under a second and rarely break."
---

Every time an AI coding agent makes an annoying mistake, the natural reaction is to open `CLAUDE.md` or `AGENTS.md` and add another bold paragraph telling it not to do that again. Do that for two months and you end up with a 400-line prompt bible where every second line says "CRITICAL" and the agent still ignores rule number 37.

I ran into that exact wall in my own workspace. On December 5, 2026, I did a lean pass across my operations repo, trimmed `CLAUDE.md` down to 50 lines, added a 17-line `AGENTS.md` entrypoint for cross-agent sessions, and moved the mechanical checks into small scripts that fail loudly in under a second.

The code and drafts got noticeably cleaner the same week.

## Why long instruction files quietly fail

Adding prose rules feels productive because it takes ten seconds. Over a few weeks, though, long instruction files break down in three predictable ways:

1. **Everything competes for attention.** A coding agent reads your root instructions on every turn. When you stuff deployment trivia, copywriting quirks, and formatting preferences into the same file as real safety rules, the real guardrails get drowned out.
2. **Duplicated facts drift out of sync.** If `CLAUDE.md` repeats a summary of your repo paths, architecture, or active workflows, it will contradict the real files within a month. Now the agent is guessing which version to believe.
3. **Prose is a terrible linter.** Asking a language model to remember twenty mechanical formatting rules while it is also reasoning about code or writing prose is a bad trade. It burns tokens, slows down reviews, and still misses edge cases.

Most developers spend way too much time tweaking wording in prompts when putting real error output, build logs, or linter failures right in front of the agent fixes far more.

## The split: what stays in prose vs. what moves to code

Once I stopped treating `CLAUDE.md` like a dumping ground, the rule for where something belongs became simple. If a human or a script can test it deterministically, it belongs in code. If it requires judgment or points to a canonical file, it stays in `CLAUDE.md`.

| Rule type | Where it belongs | Example from my workspace |
|---|---|---|
| Safety and confidentiality limits | `CLAUDE.md` | Never commit `_private/` records; never paste confidential client data into tools that train on user input |
| Source-of-truth index | `CLAUDE.md` (table of pointers only) | Point to `README.md` for the repo registry instead of duplicating the list |
| Mechanical copy and style rules | Deterministic Python linter | Reject em dashes, stock AI phrases, duplicated disclaimers, or overlong meta titles in under a second |
| Content structure and link hygiene | Build-time Node compiler | Fail `next build` on unsupported Markdown nodes, bad image paths, or internal links with trailing slashes |
| Repo doc drift | Zero-dependency doc checker | Flag retired product names, missing `Last updated` dates, or unindexed folders |

Look at that second row. A short pointer table beats a long summary every time. The agent reads the owning file only when the task needs it, so you keep context clean and you only ever update one file when something changes.

## Two small scripts that saved hours of review

On this site's repository, every blog post goes through `scripts/generate-posts.mjs` before `dev`, `lint`, or `build` can finish. Instead of writing three paragraphs in `CLAUDE.md` begging the model not to use trailing slashes on internal links or dash punctuation in search titles, the compiler just throws an error:

```js
// scripts/generate-posts.mjs
if (pathPart !== "/" && pathPart.endsWith("/")) {
  throw new Error(`${label}: internal links must not end with a slash: ${href}`);
}
```

When an agent hits that error during `npm run build`, it fixes the line immediately without me saying a word.

In my operations repo, I run a standard-library Python script (`blog-draft-lint.py`) before spending any review time on a draft. It checks dash punctuation, banned buzzwords, attorney-advertising red flags, and frontmatter character targets in less than a second:

```bash
python3 internal/workflows/scripts/blog-draft-lint.py --client own path/to/post.md
```

A second small script (`check-ops-docs.py`) scans active internal docs for retired terminology and stale `Last updated` headers. Neither script uses a single third-party package. Neither calls an LLM.

> [!TIP]
> If you find yourself pasting the same correction into a coding agent's chat twice in one week, stop adding it to `CLAUDE.md`. Ask yourself whether a ten-line check in `eslint`, a build script, or a Python pre-check can reject it automatically.

## The honest trade-off

Someone will fairly point out that writing a small linter script takes ten or fifteen minutes, while adding a bullet point to `CLAUDE.md` takes ten seconds.

That's true on day one. By week three, though, the bullet point has been ignored four times and you've spent forty minutes catching the same slip by hand during code review or editing. A deterministic script runs in under a second forever, works the same way across Claude, Codex, and any other coding tool you try next month, and gives the agent crisp error lines it knows how to repair on its own.

Keep `CLAUDE.md` short, sharp, and focused on boundaries and pointers. Let boring scripts police the rest.
