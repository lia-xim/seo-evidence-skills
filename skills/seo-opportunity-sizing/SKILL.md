---
name: seo-opportunity-sizing
description: Estimates what an SEO task is worth as a range of extra clicks per month from Search Console data, then ranks tasks by value per effort. Use when someone asks which SEO work to do first, what a fix or a new page will bring, how to prioritise an audit's findings, or to turn a to-do list into a ranked plan with numbers.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# SEO opportunity sizing

The owner of a site pays for effect, not for activity. Every task you propose shows,
with this site's numbers, what it is worth, and the biggest chances come first.

## Knowledge

Read these topics from the `seo-knowledge` skill before you size anything:
`opportunity-sizing`, `measurement-and-experiments`, and `bottleneck-and-foundations`
when you weight a whole plan. If that skill is not installed, the topics are in
`skills/seo-knowledge/references/` of this project's repository.

## Data you need

- Search Console performance data: page × query rows for the last three months,
  non-branded and branded split, and the previous period for comparison.
- For new pages: keyword research data (monthly volume per target query) and the live
  results page for each target query.
- For link or technical work: the pages affected, with their clicks and impressions.

Use any source that delivers these: the Search Console API or an export, a rank
tracker, a keyword tool, or an SEO MCP server. When the decision needs data you do not
have, say which data and ask for it. Do not fill the gap with an estimate.

## Method

1. **Build the site's own CTR curve.** From non-branded queries of the last three
   months, compute CTR per position bucket: 1, 2, 3, 4-5, 6-10, 11-20. Where a bucket
   has too few rows, use the ranges in `opportunity-sizing` and say so.
2. **Size each task as a low and a high value of extra clicks per month.**
   - Page with impressions: per query row, monthly impressions × (expected CTR at the
     target position − current CTR), summed over the rows. The low and the high CTR of
     the target bucket give the low and the high value.
   - New page: summed monthly volume of its target queries × the CTR at the position it
     can reach in three to six months × the share of query variants it will rank for.
   - Recovery after a drop: the clicks lost against the previous comparable window are
     the ceiling.
   - Technical and link work: the clicks and impressions of the affected pages and the
     number of affected URLs. "Better crawlability" is not an effect.
3. **Check what caps the gain.** Demand caps it: impressions × the realistic top CTR of
   that results page. AI Overviews, ads and other blocks above the organic results
   lower the CTR you can expect. Seasonality changes the window you can compare.
4. **Weight by value and probability.** Commercial and transactional queries weigh more
   than informational ones. Say how you weighted them. Unproven on-page changes get a
   modest probability unless the site has its own test history.
5. **Rank by the low end of the range divided by effort.** Effort: small (a title, a
   description, a few links), medium (rework of one page), large (a new page, several
   pages, a template).
6. **Apply the decision rules** in `opportunity-sizing`: protect top 3 positions that
   lose clicks first, then high-impression queries at 4 to 15 whose intent the page
   already matches. A stable top 3 position with CTR far below the site's curve is
   snippet work first.

## Rules

- No number, no task. When you cannot size a task from data, get the data first or
  leave the task out. The exception is a prerequisite that makes sizing or measuring
  possible (connecting Search Console, a crawl, fixing what keeps a page that should
  rank out of the index). Mark it as a prerequisite and name the decision it unlocks.
- Never present the high end as the expected result.
- Hygiene comes last. Orphan pages, title cosmetics, missing alt texts and duplicate
  headings become tasks only when data shows what they cost, or as one bundle per area
  with all affected pages and their summed impressions.
- A low end below the noise of the page justifies no task of its own. Bundle it or skip
  it.
- Name the knowledge topic and tier each task rests on.

## Output

For each task, in this order:

1. What changes on the site, in plain words.
2. The range first, then the calculation with every input. Example: "+120 to 190 clicks
   per month on /pricing: 12,000 impressions per month × (expected CTR 1.8 to 2.4 % for
   positions 4-5, own curve, − 0.8 % today)".
3. The baseline with its date window and source.
4. Effort, value weighting and rank.
5. How it will be measured and when (see the `seo-experiment` skill).
6. The topic and tier it rests on.

End with a ranked table: task, range, effort, value per effort, topic and tier.
