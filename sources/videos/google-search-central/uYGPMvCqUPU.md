---
id: uYGPMvCqUPU
kind: video
title: "Let's talk shopping markup | Search Off the Record"
channel: "Google Search Central"
date: 2024-09-05
date_precision: exact
url: https://www.youtube.com/watch?v=uYGPMvCqUPU
---

# Let's talk shopping markup | Search Off the Record

Google Search Central, published 2024-09-05. [Watch on YouTube](https://www.youtube.com/watch?v=uYGPMvCqUPU)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode with a Google Shopping engineer, recorded around spring 2024 (after the product variants launch, before organization-level return policy markup shipped in June 2024). Covers how product data reaches Search (schema.org markup crawled from pages vs Merchant Center feeds), why Google recommends both, refresh control, gaps between schema.org and the feed spec, reasons prices or products do not show, and then-upcoming merchant-level markup (shipping, returns, loyalty), which Google has since shipped.

## Points

- [5:05](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=305s) Product data reaches Google two ways: pulled by crawling schema.org markup on product pages (free, works without ads, also picks up products missing from a feed) or pushed via Merchant Center feeds. Both feed product snippets, merchant listings, the Shopping tab and carousels. (evidence: official google)
- [7:09](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=429s) Google recommends doing both markup and Merchant Center. Merchant Center gives control over refresh frequency (feed schedules daily, weekly or monthly, automatic item updates from crawling) and performance data; relying on crawling alone means prices refresh only when crawl resources allow. (evidence: official google)
- [10:10](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=610s) Shopping intent includes the research stage: queries comparing hard goods such as laptops or bike models can trigger Shopping infrastructure results, not only purchase queries. (evidence: official google)
- [14:14](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=854s) Schema.org and the Merchant Center feed spec overlap but are not identical: the feed spec is flat and allows cardinality and length checks, while schema.org is hierarchical and can express relations such as product variants grouped under a parent. Google said it was working to close the gap. (evidence: official google)
- [16:16](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=976s) If a product with valid markup still does not show or shows a wrong price, causes include price mismatches or stale data (Google does not show wrong prices), shopping policy violations (counterfeits, certain medicines, varying by country), and crawl delays on large sites. The Merchant listings report in Search Console runs the shopping checks on markup. (evidence: official google)
- [20:18](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=1218s) Shopping features usually launch in the US first and roll out region by region, with Europe often later because of regulation; Google does not always publish country lists. (evidence: official google)
- [21:18](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=1278s) Merchant-level information from Organization markup (contact, address, logo, reviews) feeds the merchant knowledge panel; shipping, returns and loyalty were announced as next. Checked: Google later shipped organization-level return policies (June 2024), loyalty programs via MemberProgram (June 2025) and organization-level shipping policies (November 2025). (evidence: official google)
- [25:21](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=1521s) Search Console reports product impressions and clicks and can overlay them on the Merchant listings report, so fixes to markup errors can be checked against eligibility-driven impression changes. (evidence: official google)
