---
id: yT-Nfl2xkQU
kind: video
title: "GSC Lies: Crawled But Not Indexed, Log File Analysis, Rank Tracking & Brand Search Optimization"
channel: "SEO Fight Club"
date: 2025-05-20
date_precision: exact
url: https://www.youtube.com/watch?v=yT-Nfl2xkQU
---

# GSC Lies: Crawled But Not Indexed, Log File Analysis, Rank Tracking & Brand Search Optimization

SEO Fight Club, published 2025-05-20. [Watch on YouTube](https://www.youtube.com/watch?v=yT-Nfl2xkQU)

Own summary in our words. No transcript is published.

## Summary

Panel episode centred on a small self-run comparison of Google Search Console index statuses against GSC performance data on one mass-page site: about a quarter of 'crawled - currently not indexed' URLs had impressions, which the panel reads as GSC being a rough wind sock rather than a precise tool. Shorter segments cover Google hiding brand names in result titles, brand in Merchant Center product titles, 5xx handling, sitelinks and an indexing study retold from a newsletter. The log-file and brand-search deck in the title was postponed. Upload date is approximate; Google I/O is called upcoming and GSC data starts March 2025, so it was recorded around May 2025.

## Points

- [20:30](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=1230s) On one mass-page site (about 5,000 URLs, GSC verified March 2025), about 26 percent of exported 'crawled - currently not indexed' URLs had impressions in the same 6-8 week window, and a few had clicks, with recent crawl dates. (evidence: case study)
- [17:28](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=1048s) In the same data, no URL appeared in more than one index status bucket, and 'discovered - currently not indexed' URLs had no date and no impressions, consistent with the label. (evidence: case study)
- [33:40](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=2020s) Pages appear to move in and out of the index faster than many SEOs assume; URLs with the most impressions were not more likely to be listed as indexed. Panel offers explanations: brief testing on high-volume terms, volatility, or bad data. (evidence: case study)
- [37:42](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=2262s) GSC is a rough directional tool: export caps (1,000 rows in the UI) and sampling leave large gaps, and rankings in GSC can disagree with a rank tracker for the same page and keyword. Good for spotting a class of problem, not for URL-level diagnosis. (evidence: practitioner experience)
- [39:46](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=2386s) Looker Studio's GSC connector returns more than the 1,000 rows of the UI export; for analysis over time, store GSC API data in BigQuery and analyse after 60-90 days instead of one-time pulls. (evidence: practitioner experience)
- [31:40](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=1900s) For migrations, build the URL inventory from GSC (16 months with impressions), analytics, Ahrefs, Semrush, sitemaps and a crawl, then dedupe, because every single source has holes. (evidence: practitioner experience)
- [9:22](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=562s) Retold study: pages not crawled for more than about 190 days had mostly fallen out of the index, with about 95 percent agreement between last-crawl age and not-indexed status. (evidence: large study)
- [28:38](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=1718s) With 5xx errors Google suppresses listings temporarily and rechecks often (speaker says every 2-4 hours) rather than removing them at once; crawl rate drops during 5xx phases and spikes after recovery as Google catches up. Bing is described as stricter. (evidence: practitioner experience)
- [2:17](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=137s) Google was experimenting with showing the URL instead of the site/brand name in results; even if brand display is hidden, Google still identifies and stores brand entities and likely uses brand trust in ranking. (evidence: opinion)
- [10:25](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=625s) Google Merchant Center now recommends including the brand in product titles; distinct brand names help Google show several similar products from one seller instead of collapsing them, and brand is a purchase criterion. (evidence: official google)
- [43:52](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=2632s) Sitelinks are chosen by Google; there is no current control to suppress them. Main navigation and pages that get searched/traffic (even if not in nav) seem to drive which appear. (evidence: practitioner experience)
- [12:26](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=746s) Panel predicts Google will reduce the visible dominance of big brands in results by changing presentation rather than the underlying ranking, as presentation is easier to change than systems like NavBoost. (evidence: speculation)
