---
name: seo-traffic-drop
description: Diagnoses a drop in organic clicks or rankings step by step, separating reporting artefacts, site changes, technical and indexing faults, Google updates, SERP changes, cannibalization and seasonality before recommending a fix. Use when organic traffic, clicks, impressions or positions fell, after a Google update, after a relaunch or migration, or when someone asks "why did our SEO traffic go down".
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# Diagnose an organic traffic drop

Find the cause before anyone changes a page. Most drops have a boring cause: a
reporting change, a deploy, a noindex, a season. Rule those out first.

## Knowledge

Read from the `seo-knowledge` skill: `algorithm-updates-log`,
`measurement-and-experiments` (Confounders to rule out, Reading Search Console),
`indexing-and-crawling`, `opportunity-sizing` (Read Search Console correctly), and, when
the evidence points there, `cannibalization`, `spam-and-risk` or `content-quality`. If
that skill is not installed, the topics are in `skills/seo-knowledge/references/` of
this project's repository.

## Data you need

- Search Console performance data with daily values for at least 16 months: clicks,
  impressions, CTR and position by page, query, country, device and search appearance.
- The site's change log: deploys, migrations, template changes, robots or noindex
  changes, tracking changes, outages.
- Page indexing report and URL Inspection results for the pages that lost most.
- Analytics sessions from organic search, to check whether the drop is real or only in
  one tool.
- Optional: rank tracking history and competitor data for the queries that lost most.

If you lack the daily data or the change log, ask for them before you name a cause.

## Method

1. **Date it.** Find the first day of the drop in daily clicks. Is it a step (one day),
   a slope (weeks) or a seasonal dip that shows the year before too?
2. **Rule out measurement.** Check the Search Console data anomalies page and the
   reporting changes in `algorithm-updates-log` (for example the removal of the
   100-results parameter, which cut deep impressions without any ranking loss). Compare
   with analytics. A drop in one tool only is a measurement question.
3. **Locate it.** Split the change by page, folder, query group, branded versus
   non-branded, country, device and search appearance. A drop in one folder, one
   template or one country points to a different cause than a sitewide drop.
4. **Check site changes.** Match the start date against the change log. Check robots.txt,
   noindex, canonicals, redirects, status codes and rendering of the losing pages, and
   the Page indexing report for a jump in excluded pages.
5. **Check Google updates.** Compare the dates with confirmed updates in
   `algorithm-updates-log`. Wait at least one full week after an update has finished,
   then compare with the week before it started. A drop during a spam update points to
   the spam policies first.
6. **Check the results page.** For the queries that lost most, look at the live SERP: a
   new AI Overview, ads, a video or forum block can cut CTR while the position holds.
   Lower CTR at the same position is a SERP change, not a ranking loss.
7. **Check competition and cannibalization.** Who took the positions? Did two of the
   site's own URLs start alternating for the same queries?
8. **Name the cause with its evidence.** Give the most likely cause, the evidence for
   it, what would refute it, and the size of the loss in clicks per month against the
   previous comparable window. That loss is the ceiling of any recovery.

## Rules

- Never name a cause without data that points to it. "Probably a core update" without
  a date match and a pattern is a guess.
- Never promise recovery or a date. Recovery from a core update usually needs real
  improvement and can take until a later update.
- Fix confirmed technical faults first. They are the only causes you can undo quickly.
- Do not rewrite content during the first week of an update rollout. Judge first.
- Name the knowledge topic and tier each conclusion rests on.

## Output

1. Start date and shape of the drop, and how big it is in clicks per month.
2. Causes ruled out, each with the check that ruled it out.
3. Most likely cause, its evidence and what would refute it.
4. Fix in order of certainty, each with a baseline and a verification window.
5. Open questions and data still missing.
