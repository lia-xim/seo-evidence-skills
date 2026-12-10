---
id: t_ptqbo7MSA
kind: video
title: "Deine Inhalte werden nicht indexiert? Ursachen + Lösungen"
channel: "Bloofusion"
date: 2025-06-03
date_precision: exact
url: https://www.youtube.com/watch?v=t_ptqbo7MSA
---

# Deine Inhalte werden nicht indexiert? Ursachen + Lösungen

Bloofusion, published 2025-06-03. [Watch on YouTube](https://www.youtube.com/watch?v=t_ptqbo7MSA)

Own summary in our words. No transcript is published.

## Summary

Bloofusion live stream (apify date approximate, mid-2025 judging by Q3 stream planning) on diagnosing indexing problems with Search Console's URL Inspection along the pipeline discovery, crawling/indexability and canonicalisation. Hövener explains 'Discovered' and 'Crawled - currently not indexed', reporting lag in the Pages report, low quality as the most common real cause, and the URL Inspection API for bulk checks.

## Points

- [0:00](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=0s) URL Inspection checks the index live, while the Pages report is delayed by days. URLs listed as not indexed there are often already indexed when inspected. (evidence: practitioner experience)
- [1:01](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=61s) Diagnose indexing in three steps: discovery (internal links, XML sitemaps, shown as referring page and sitemap), crawl and indexability (robots.txt, non-200 status, noindex as the three most common blockers), then canonicalisation. (evidence: practitioner experience)
- [4:01](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=241s) The canonical tag is only a hint. Google picks a different canonical in roughly 1% of cases, usually due to duplicate or near-duplicate content, but the content is still indexed under the other URL. (evidence: practitioner experience)
- [5:01](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=301s) 'Discovered - currently not indexed' on new pages is often just crawl delay. On older pages it can mean Google distrusts a folder or page type after seeing many low-quality URLs there. (evidence: practitioner experience)
- [7:01](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=421s) 'Crawled - currently not indexed' usually signals low quality. Requesting indexing sometimes works, but does not fix the underlying problem. (evidence: practitioner experience)
- [6:01](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=361s) Manual 'Request indexing' is limited to about 11 per day, useful only for a few new pages. (evidence: practitioner experience)
- [9:03](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=543s) When certain thin structures repeatedly fail to get indexed, blocking them completely (e.g. via robots.txt) can be more efficient and improves chances for new content. (evidence: opinion)
- [11:06](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=666s) The URL Inspection API allows about 2,000 checks per day and can be used via Screaming Frog to see index status and reasons such as a different Google-selected canonical in bulk. (evidence: practitioner experience)
