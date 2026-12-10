---
id: gbM8u7Tsz64
kind: video
title: "Otto.de & 10 million PDPs: How smart index management works with Jan Wölk"
channel: "SISTRIX"
date: 2026-03-25
date_precision: exact
url: https://www.youtube.com/watch?v=gbM8u7Tsz64
---

# Otto.de & 10 million PDPs: How smart index management works with Jan Wölk

SISTRIX, published 2026-03-25. [Watch on YouTube](https://www.youtube.com/watch?v=gbM8u7Tsz64)

Own summary in our words. No transcript is published.

## Summary

Jan Wölk explains how Otto manages indexation of about 8.5 to 9 million product detail pages with a CatBoost model that predicts SEO clicks per PDP from features (brand, product type, product data quality, images, title, page views). A randomly sampled 10% holdout stays indexed to measure model error and set a noindex cutoff that loses at most 5% of clicks; currently about 35% of PDPs are indexable. A split test indexing selected product variants on top of main PDPs raised the test group's traffic by about 15%. Strong first-party large-site case; upload date approximate.

## Points

- [2:02](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=122s) On a huge marketplace, indexing every PDP is a mistake: near-identical products (e.g. thousands of phone cases) cannibalise and dilute; a decade ago Otto deindexed over 60% of product list URLs and traffic to the remaining pages grew. (evidence: case study)
- [8:05](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=485s) Otto predicts SEO clicks per PDP with a machine learning model (CatBoost) using features such as brand, product type, product data quality score, image count, title and page views, and decides index or noindex at launch without a trial phase. (evidence: case study)
- [12:05](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=725s) A protection rule keeps any PDP indexed once it has earned a minimum number of clicks ('five-click rule'), even if the model would noindex it. (evidence: case study)
- [18:07](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=1087s) A random 10% holdout of all products stays indexable regardless of the model; actual clicks in the holdout show how much traffic the model would cut, and the noindex cutoff is set where cumulative lost clicks reach 5%. (evidence: case study)
- [19:07](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=1147s) Otto currently sets about 35% of PDPs indexable and 65% noindex, aiming towards 30/70; the model runs daily, is retrained weekly, and the XML sitemap is updated daily to match. (evidence: case study)
- [14:05](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=845s) Seasonal demand is a gap: the model has no trend feature, so new seasonal products (e.g. advent calendars) may not be indexed in time. (evidence: case study)
- [15:05](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=905s) Reporting index decisions to marketplace partners motivates them to improve product data (titles, images, attributes), because many model features depend on it. (evidence: practitioner experience)
- [34:21](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2061s) In a split test, indexing selected product variants (color, storage) as own URLs alongside the main PDP raised organic traffic of the test group by about 15 to 16% versus control, without cannibalising the main PDPs; about 50,000 PDPs with about 200,000 variants. (evidence: controlled test)
- [30:18](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=1818s) Variants are only worth indexing when they add unique targeting; if the partner's product title already covers color and size, a variant URL duplicates existing PDPs. (evidence: practitioner experience)
- [33:21](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2001s) When variant URLs became crawlable, internal links had to keep pointing to the main indexed PDP so crawlers would not be led into noindexed variants. (evidence: case study)
- [40:26](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2426s) As Otto built more category and landing pages for generic terms, traffic shifted from PDPs to category pages, which are the better entry for generic queries. (evidence: case study)
- [42:26](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2546s) At the host's previous real estate employer, about 70% of chatbot referral traffic went to detail pages rather than category pages, but AI referrals were only about 1 to 4% of traffic. (evidence: case study)
- [43:26](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2606s) In hindsight, adding behavioural features such as page views earlier would have improved the model more than relying mainly on product master data. (evidence: practitioner experience)
