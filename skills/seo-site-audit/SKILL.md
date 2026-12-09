---
name: seo-site-audit
description: Runs an evidence-graded technical and foundation SEO audit of a website covering indexing, crawling, canonicals, redirects, rendering, Core Web Vitals, structured data, internal links and the home page, finds the one bottleneck that holds the site back, and turns findings into sized tasks instead of a long checklist. Use for an SEO audit, a technical SEO check, a quarterly foundation check, or before and after a relaunch or migration.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# SEO site audit

A good audit names the one limit that holds the site back and the few tasks that move
it. A list of 200 warnings is not an audit.

## Knowledge

Read from the `seo-knowledge` skill: `bottleneck-and-foundations` first, then
`indexing-and-crawling`, `technical-performance`, `internal-linking-and-architecture`,
`structured-data-and-entities`, and `opportunity-sizing` to size what you find. For a
local or multi-country site also `local-and-international`. If that skill is not
installed, the topics are in `skills/seo-knowledge/references/` of this project's
repository.

## Data you need

- A crawl of the site (any crawler): status codes, canonicals, robots directives,
  internal links and click depth, titles, structured data, rendered HTML for a sample
  of templates.
- Search Console: Page indexing report, sitemaps, Core Web Vitals report, performance
  data by page and query.
- Optional: backlink data (which pages hold the external links), analytics (top
  landing pages and conversions), competitor data.

## Method

1. **Name the bottleneck.** Follow `bottleneck-and-foundations`: check technical, then
   content and intent, then on-page, then authority, and reject a cause only with data.
   Authority is what remains after the others are ruled out, never the first guess.
2. **Technical step.** Can Google crawl, render and index the pages that should rank?
   Work through the Page indexing statuses with `indexing-and-crawling`: what each one
   means, whether it matters, and what to do. Check robots.txt, noindex, canonicals,
   redirects and redirect chains, soft 404s, 5xx errors, sitemaps, hreflang and
   JavaScript rendering of each template.
3. **Page experience.** Read the field data for Core Web Vitals, not lab scores alone.
   Use `technical-performance` to judge how much it weighs here. A speed fix is rarely
   the main lever unless field data is poor on pages with real traffic.
4. **Foundation check.** Run the checks in `bottleneck-and-foundations` (Foundation
   check): home page message, where external authority lands, click depth and hubs,
   internal links into money pages, conversion paths, brand demand, and a short
   comparison with three to five competitors.
5. **Structured data and entity.** Check only types that still yield rich results
   (see `structured-data-and-entities`), errors in eligible types, and a consistent
   Organization or LocalBusiness identity.
6. **Size and bundle.** Size every finding with `opportunity-sizing` from the clicks
   and impressions of the affected pages. Bundle hygiene findings per area. A finding
   that costs no measurable clicks or impressions goes into the report, not into work.

## Rules

- Judge rendered pages and real Google data, not a tool's score.
- Do not report Google-retired features as missing (for example FAQ rich results).
- Never recommend a grey tactic without its risk note and a human's approval, and
  never a black one.
- Before a migration, write the redirect map, the baseline and the verification plan
  first. See `indexing-and-crawling` (Site moves and migrations).
- Name the knowledge topic and tier each finding rests on.

## Output

1. The bottleneck in one sentence, with the data behind it.
2. Up to ten tasks, ranked by value per effort, each with its size range, the affected
   pages, the fix, and the topic and tier.
3. Bundled hygiene findings per area, with their summed impressions.
4. What was not checked and why.
