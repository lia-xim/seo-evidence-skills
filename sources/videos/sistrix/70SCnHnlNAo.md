---
id: 70SCnHnlNAo
kind: video
title: "Die Macht des Testens im technischen SEO - SEOPRESSO"
channel: "SISTRIX"
date: 2025-02-19
date_precision: exact
url: https://www.youtube.com/watch?v=70SCnHnlNAo
---

# Die Macht des Testens im technischen SEO - SEOPRESSO

SISTRIX, published 2025-02-19. [Watch on YouTube](https://www.youtube.com/watch?v=70SCnHnlNAo)

Own summary in our words. No transcript is published.

## Summary

SEOPRESSO livestream on running your own technical SEO tests on a cheap test domain instead of trusting rules of thumb. The guest reports results on redirect hops, Googlebot render time, TTFB, a base64-placeholder picture setup that hid product images from Google, and pitfalls when testing; the host shares a category-content split test. Upload date is approximate (apify); the talk promotes a May 2025 event and says Germany had no AI Overviews yet, so it was recorded in early 2025.

## Points

- [1:00](https://www.youtube.com/watch?v=70SCnHnlNAo&t=60s) In the guest's own test, Google followed four redirect hops, not the common rule-of-thumb five. (evidence: controlled test)
- [5:03](https://www.youtube.com/watch?v=70SCnHnlNAo&t=303s) Across many test setups, Google rendered pages for roughly 5 seconds on average; content loaded later was usually not seen. A slow time to first byte did not seem to be subtracted from that window, Googlebot was more patient there. (evidence: controlled test)
- [9:03](https://www.youtube.com/watch?v=70SCnHnlNAo&t=543s) To check JS rendering, look at the crawled page of an already indexed URL in Search Console URL Inspection rather than the live test, which does not always render reliably. (evidence: practitioner experience)
- [10:05](https://www.youtube.com/watch?v=70SCnHnlNAo&t=605s) Before migrating to new frontend tech such as web components with shadow DOM, build a test page, submit it and check in GSC whether Google can read the content, instead of migrating a large site on assumptions. (evidence: practitioner experience)
- [12:05](https://www.youtube.com/watch?v=70SCnHnlNAo&t=725s) Google indexed the img inside a picture element with its alt text, and ignored source/srcset images. A base64 one-pixel placeholder in img with real images only in sources hid product images from Google. Base64 images got indexed, slightly slower, but without alt text. (evidence: controlled test)
- [16:06](https://www.youtube.com/watch?v=70SCnHnlNAo&t=966s) Ranking tests are hard to isolate because competitors and other site changes interfere. Technical tests (can Google find and read it) are cleaner. For ranking tests, check the roadmap for parallel changes, define success metrics and time frame upfront, and agree with the client on what counts. (evidence: practitioner experience)
- [22:10](https://www.youtube.com/watch?v=70SCnHnlNAo&t=1330s) For SEO split tests, split pages into groups that are truly comparable, e.g. by main-keyword search volume, not just page type. Groups of high-volume and long-tail pages behave very differently. Tests on a handful of pages are not meaningful. (evidence: practitioner experience)
- [23:10](https://www.youtube.com/watch?v=70SCnHnlNAo&t=1390s) Host's split test on listing/category pages: 3,000 URLs in three groups (no content, short-form, long-form) for one month. The long-form group gained about 6% more ranking keywords, 13% more impressions and 18% more clicks versus the pre-test period. Revenue impact was not reported. (evidence: controlled test)
- [25:14](https://www.youtube.com/watch?v=70SCnHnlNAo&t=1514s) Testing pitfalls: verify the test really tests what you think (the guest's script added structured data only after 10 seconds, so the test proved nothing), and do not blindly trust tools, e.g. the schema validator cannot execute external JavaScript and reports no markup. (evidence: practitioner experience)
- [32:17](https://www.youtube.com/watch?v=70SCnHnlNAo&t=1937s) For relaunches, crawl staging to QA the old-to-new URL mapping and redirects, presence of all SEO components (breadcrumbs, H1, link boxes, meta data, canonicals, hreflang) and status codes for retired URLs. (evidence: practitioner experience)
- [2:00](https://www.youtube.com/watch?v=70SCnHnlNAo&t=120s) A minimal test setup is enough: a cheap server and domain with admin rights (about ten euros a month, shareable with peers), free code editors and basic HTML/JS/CSS/PHP skills. (evidence: practitioner experience)
