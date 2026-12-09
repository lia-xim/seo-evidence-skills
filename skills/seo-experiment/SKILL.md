---
name: seo-experiment
description: Designs and judges SEO tests and before/after measurements with a baseline, a control group, a noise estimate, a verification window and a stop rule, and gives an honest verdict of win, loss or inconclusive. Use when testing an SEO change, measuring whether a fix worked, running an SEO split test, checking a tier C or D claim on a real site, or reporting SEO results.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# SEO experiments and verification

A change without a baseline cannot be judged. A result inside the noise is not a win.

## Knowledge

Read from the `seo-knowledge` skill: `measurement-and-experiments`, and
`algorithm-updates-log` for updates that overlap the window. If that skill is not
installed, the topics are in `skills/seo-knowledge/references/` of this project's
repository.

## Data you need

- Search Console daily data for the pages in the test and comparable pages, covering
  at least 8 to 12 stable weeks before the change.
- The site's change log for the whole window.
- For AI visibility tests: repeated runs per prompt and engine.

## Method

1. **Write the hypothesis.** One changed variable, one page-level metric, an expected
   direction. Example: "Adding the year to titles of the /guides/ template lifts CTR at
   comparable positions."
2. **Pick the metric.** CTR or clicks for snippet work, position or impressions for
   ranking work, conversions for page changes aimed at leads.
3. **Pick a treated and a control group** of similar pages: same template, similar
   clicks and positions. Pages with fewer than about 100 clicks per week rarely give a
   readable result alone. Group them.
4. **Estimate the noise.** The standard deviation of weekly clicks for the group over
   the previous 8 to 12 stable weeks. A change inside about two standard deviations is
   not distinguishable from noise. That sets the minimum meaningful delta.
5. **Set the window and the stop rule.** Usually 4 to 8 weeks for on-page changes,
   longer for links and content programmes. Name what ends the test early, for example a
   loss beyond the noise.
6. **Log confounders** during the window: updates, releases, seasonality, campaigns,
   SERP changes, reporting changes.
7. **Judge.** Win: the metric moved beyond the noise in the expected direction, with no
   confounder that explains it. Loss: beyond the noise in the wrong direction.
   Inconclusive: everything else.

## Rules

- Say inconclusive when it is inconclusive. Do not round it up to a win.
- One verified result is evidence for this site, not a general rule. Repeat it on
  another page group before applying it everywhere.
- Report effect size with its noise range, for example "plus 18 % clicks, noise range
  plus or minus 9 %".
- Never report a change in average position of the whole property as a ranking result.
  New impressions at deep positions move the average without any page losing a place.

## Output

Before the change: hypothesis, metric, treated and control pages, baseline values with
date window and source, noise and minimum meaningful delta, window, stop rule.

After the window: measured change with noise range, confounders seen, verdict (win,
loss or inconclusive), and what to do next.
