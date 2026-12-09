---
name: seo-titles-snippets
description: Finds pages whose Google click-through rate is below what their position should bring, and rewrites titles and meta descriptions with evidence-graded rules, one change at a time with a measurable baseline. Use when writing or optimising SEO titles, title tags, meta descriptions or snippets, when CTR is low, or when Google rewrites a page's title.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# Titles and snippets

A title rewrite is cheap and measurable. It only pays where the page already ranks well
and the click rate lags behind that position.

## Knowledge

Read from the `seo-knowledge` skill: `titles-and-snippets`, `opportunity-sizing`
(CTR by position) and `measurement-and-experiments`. If that skill is not installed, the
topics are in `skills/seo-knowledge/references/` of this project's repository.

## Data you need

- Search Console page × query rows for the last three months: impressions, clicks,
  CTR, position.
- The live results page for the main queries: competing titles, AI Overview, ads and
  other blocks above the organic results.
- The page's current title, meta description and first screen.

## Method

1. **Pick candidates.** Pages with many impressions at a stable position in the top 10
   whose CTR is clearly below the site's own curve for that position. Rule out a SERP
   feature or AI Overview that explains the gap.
2. **Read every query the page ranks for,** not only the main one. A title that wins
   the head query can lose the long tail.
3. **Match the intent the results page shows.** Format, year, location or "free"
   belong in the title only when the searcher expects them and the page delivers them.
4. **Write two or three options** following the rules in `titles-and-snippets`: the
   main term and the qualifier the results page rewards in the first 50 to 60
   characters, a concrete promise the page keeps, no keyword lists, a length that
   rarely gets cut. Note where the topic marks a rule as disputed.
5. **Change one element per page group at a time** and record the old text.

## Rules

- Never promise what the page does not deliver. Google rewrites titles that do not
  match the page, and searchers bounce.
- Do not rewrite titles of pages that already have a CTR at or above the site's curve.
- Keep prices and stock levels out of titles. Title changes take days to show, and
  static prices lost traffic in published split tests.
- Seasonal and recurring pages keep one permanent URL and update the title before the
  peak. See `titles-and-snippets` (Seasonal and recurring pages).
- Name the knowledge topic and tier each rule you apply rests on.

## Output

Per page: current title and description, the gap (CTR now versus expected at this
position, with the size range from `opportunity-sizing`), two or three proposals with
the reason for each, the recommended one, and the verification plan: CTR at comparable
positions in Search Console, compared after at least four weeks.
