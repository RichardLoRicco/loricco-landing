---
title: "How I verify AI legal research and citations before anything goes out"
slug: "how-i-verify-ai-legal-research-and-citations"
description: "Under Connecticut Practice Book Section 4-9, signing a filing certifies that you independently verified every citation and authority produced with generative AI. Here is the verification checklist I run before any legal research leaves my desk."
metaTitle: "How I Verify AI Legal Research and Citations"
metaDescription: "A practical checklist for checking AI-assisted legal research against primary sources, built around Connecticut Practice Book Section 4-9."
publishedAt: "2026-12-17"
series: "Connecticut rules"
tags:
  - "Connecticut"
  - "AI"
  - "Law firms"
serviceSlugs:
  - "law-firm-consulting"
  - "websites-and-ai"
faqs:
  - question: "When did Connecticut's generative AI court rules take effect?"
    answer: "Superior Court Practice Book Section 4-9 and the revised Section 4-2(b) took effect upon publication in the Connecticut Law Journal on June 23, 2026 (adopted June 11, 2026). The parallel appellate amendments in Sections 60-4, 62-6(d), and 85-2(11) took effect upon publication on July 14, 2026."
  - question: "Does Section 4-9 ban lawyers from using generative AI?"
    answer: "No. The rule's commentary notes that generative AI, if used properly, may offer efficiencies in drafting legal documents. What Section 4-9 requires is that anyone who uses generative AI in creating or editing a court filing must independently verify all citations, legal authorities, and evidence it produced."
  - question: "Can I verify a citation by asking a second AI model to check it?"
    answer: "No. Running a second model can catch obvious nonsense, but it is not independent verification against a primary source. Every case, pin cite, quotation, and statute still has to be pulled up and checked directly in a primary legal database or official government source."
---

The fastest way to get burned by AI in legal work isn't a totally fake case name anymore. Frontier models are much better than they were two years ago, which actually makes the failure mode sneakier. Today the model hands you a real Connecticut Supreme Court case with a real reporter number, and then quietly invents the pin cite, paraphrases a holding slightly past what the court decided, or misses that a later statute narrowed the rule.

If you skim it because the citation looks familiar, it slips right through.

In Connecticut, that isn't just an embarrassment. It's a rule violation.

## What Connecticut's court rules require

On June 11, 2026, the judges of the Superior Court adopted new Practice Book Section 4-9 and amended Section 4-2(b), both effective upon publication in the [Connecticut Law Journal on June 23, 2026](https://www.jud.ct.gov/legalresources/Docs/LJDocs/Misc/2026/26/pblj_8752.pdf). Under Section 4-9(b):

> "any person who uses generative AI in the creation or editing of any document filed with the court shall independently verify all citations, legal authorities or evidence produced by generative AI."

Under Section 4-2(b), signing any pleading, motion, objection, or request now acts as a certificate that the signer complied with Section 4-9. Section 4-9(d) puts the burden squarely on the filer:

> "The responsibility for complying with this rule rests solely with the person filing the document. The court or the clerk of the court is not required to review any filed document for compliance with this rule."

Failure to verify can bring court-imposed sanctions, including a nonsuit or default judgment. On the appellate side, parallel amendments to Sections 60-4, 62-6(d), and 85-2(11) took effect upon publication in the [Connecticut Law Journal on July 14, 2026](https://www.jud.ct.gov/LegalResources/Docs/LJDocs/Misc/2026/29/pblj_8803.pdf), listing failure to verify AI-produced citations as a sanctionable action.

Even for work that never touches a court clerk, like a research memo for hiring counsel or a public legal article on a firm's website, I use the exact same verification standard. Trust takes years to build and one bad citation to wreck.

## Separate drafting from verification

The core rule in my workflow is simple: I use AI to explore an issue, organize notes, and speed up a first pass, and I never trust it to verify its own citations.

Asking the same chat window "are you sure that quote is accurate?" is useless. The model will happily apologize, rewrite the quote, and hallucinate a second page number. Checking a draft with a second AI family can be a useful sanity check for gaps in logic, but it still isn't verification. Verification happens against the primary source.

## The six checks I run before anything leaves my desk

Every time a memo, brief draft, or legal article cites a case, statute, or rule, I walk through the same list before it goes to a supervising attorney or a client's site.

| What I'm checking | Where I verify it | What usually breaks in AI drafts |
|---|---|---|
| Case existence and reporter cite | Lexis+ (primary database) | Wrong volume or page number, or an older citation guessed from a filename |
| Pin cite and exact quotation | Full opinion text on Lexis+ | Paraphrased language wrapped in quotation marks, or a real quote from a dissent presented as the holding |
| Holding and procedural posture | Reading the opinion itself | Treating dicta or a narrow fact-specific ruling as a blanket statewide rule |
| Subsequent history | Shepard's on Lexis+ | Missing a later reversal, modification, or statutory override |
| Statute or Practice Book text | `cga.ct.gov`, Law Journal PDFs, and Lexis+ | Outdated subsection numbering or missed effective dates |
| Authority level | Court and publication status | Presenting an unpublished Superior Court memorandum as binding appellate precedent |

A few of those habits came straight out of mistakes I've caught in practice:

1. **Never infer a reporter cite from a `jud.ct.gov` PDF filename.** Official Judicial Branch slip-opinion PDFs are great for reading a fresh decision, but guessing the bound `Conn.` or `Conn. App.` reporter volume and page from a file naming pattern is a trap. Pull the official citation directly from the verified database entry.
2. **Read the opinion, not a headnote or AI summary.** Headnotes and summaries compress nuance out of a decision. You also shouldn't copy commercial headnotes into your own memos or public articles. Read the court's actual reasoning around the quoted paragraph to confirm the quote supports the exact point you're making.
3. **Separate binding precedent from trial-level or unpublished support.** If the only authority supporting a point is an unpublished Superior Court decision, say so explicitly in the memo or review log. A supervising attorney needs to know immediately how strong the support is.
4. **Check statutory currency and effective dates.** A model trained last year won't know that the legislature amended a subsection or that the judges adopted a new Practice Book rule effective June 23, 2026. Always pull the current statutory text and confirm the effective date on the official source.

> [!TIP]
> Keep a short verification log alongside every draft: the citation checked, the database or official source used, the date you checked it, and what you found. If a question comes up two weeks later, you don't have to re-run the research from scratch.

## Why a log beats memory

When I finish a legal draft or a research memo, I attach a small review record listing every authority I verified, when I checked it on Lexis+ or the official Connecticut source, and any point that still needs a fresh check before filing.

Here is the plain format I use in my own review files:

```text
Citation checked: Conn. Practice Book § 4-9 (Superior Court)
Source: Connecticut Law Journal, June 23, 2026 (pblj_8752.pdf, pp. 3PB, 15PB-16PB)
Verified: Effective upon publication June 23, 2026; § 4-9(b) verification duty,
          § 4-9(d) sole filer responsibility, § 4-2(b) signature certification.
```

That takes about thirty seconds per authority while the tab is already open, and it forces honesty. If an authority isn't in the log, it hasn't been checked yet.

## Where AI still helps

Some attorneys look at Section 4-9 and decide the safest move is to ban generative AI completely. You can do that, and for certain high-stakes filings a firm might prefer to keep everything manual.

For most small firms, though, avoiding AI altogether isn't necessary. Models are genuinely useful for mapping out issues, spotting angles you hadn't framed yet, comparing documents in a file, and getting past a blank page faster. The catch is that they don't eliminate legal judgment or primary-source checking. They just move your time from slow first-draft typing to faster, tighter verification.

Use the model to get moving. Use primary sources to decide what you're willing to put your name on.
