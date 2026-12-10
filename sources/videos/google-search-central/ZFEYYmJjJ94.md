---
id: ZFEYYmJjJ94
kind: video
title: "Working with the Search Console API | Search Off the Record"
channel: "Google Search Central"
date: 2024-08-22
date_precision: exact
url: https://www.youtube.com/watch?v=ZFEYYmJjJ94
---

# Working with the Search Console API | Search Off the Record

Google Search Central, published 2024-08-22. [Watch on YouTube](https://www.youtube.com/watch?v=ZFEYYmJjJ94)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode with Product Expert Mihai Aperghis on how the Search Central help forum works, why many Search Console index notices need no action, and how he built a Google Sheets add-on on the Search Console API (performance export, monthly automation, URL Inspection). Apify date was approximate; the podcast episode was released 2024-08-22 (Libsyn and podcast listings). Most technical claims come from the guest, not Google.

## Points

- [11:16](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=676s) Many Search Console page-indexing entries are status notices, not errors. Pages excluded by canonical, by an intended noindex (e.g. set by WordPress) or 404s after removing products are expected and need no fix. (evidence: official google)
- [13:17](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=797s) 'Crawled, not indexed' and 'Discovered, not indexed' are the statuses that most often worry owners. Usually no single tag fixes them, causes are case specific, and Google never indexes every page of a site. (evidence: practitioner experience)
- [6:10](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=370s) Ranking-drop diagnosis in the forum follows an order: rule out technical blockers first, then correlate traffic changes with recent algorithm updates, and only then look at subjective content quality. (evidence: practitioner experience)
- [7:12](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=432s) John Mueller says there is no single right way to fix rankings: adding content, deleting junk, improving or simplifying design can all work. Disagreement among experts is a sign that several paths are valid. (evidence: official google)
- [15:18](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=918s) Search Console now keeps 16 months of performance data (the old Webmaster Tools kept 90 days). Anyone needing longer history must export and store it regularly. (evidence: official google)
- [16:19](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=979s) The Search Analytics API gives more and better-structured data than the UI: query and page combinations in one pull, hundreds of thousands of rows for large sites. The guest says it returned all of a million pages with traffic. (evidence: practitioner experience)
- [18:19](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=1099s) The URL Inspection API lets you inspect many URLs in minutes instead of one by one in the UI. The guest says thousands in a few minutes. (evidence: practitioner experience)
- [25:27](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=1527s) Page indexing report data was not available via the API at recording time, and the UI shows only about 1,000 example URLs per indexing reason. Google said a full list for huge sites is unrealistic and systemic fixes matter more. (evidence: official google)
- [19:19](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=1159s) Google pitches three Search Console tiers: Search Console Insights for small owners, the UI for ad hoc debugging, and the API or BigQuery for power users. (evidence: official google)
- [23:24](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=1404s) LLM chat over Search Console data works for small questions like top queries or pages, but the guest doubts it scales to large projects, where spreadsheets or databases stay the tool. (evidence: opinion)
