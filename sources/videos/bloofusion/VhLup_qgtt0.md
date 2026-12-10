---
id: VhLup_qgtt0
kind: video
title: "URL-Parameter und Crawl-Budget: Freund oder Feind?"
channel: "Bloofusion"
date: 2025-02-18
date_precision: exact
url: https://www.youtube.com/watch?v=VhLup_qgtt0
---

# URL-Parameter und Crawl-Budget: Freund oder Feind?

Bloofusion, published 2025-02-18. [Watch on YouTube](https://www.youtube.com/watch?v=VhLup_qgtt0)

Own summary in our words. No transcript is published.

## Summary

Short live stream on URL parameters and crawl budget: parameters create new URLs (fragments do not), so decide per parameter whether it must exist and whether parameter URLs deserve indexing. For irrelevant parameters, canonical tags fix duplicates on normal-sized sites, while only robots.txt disallow saves crawl budget on very large sites. References to 2025 calendars and ChatGPT search webinars suggest an early 2025 recording; upload date approximate.

## Points

- [0:01](https://www.youtube.com/watch?v=VhLup_qgtt0&t=1s) URL parameters are part of the URL for Google and create new URLs, while everything after a # fragment is ignored; the best parameter is one that does not exist. (evidence: practitioner experience)
- [2:05](https://www.youtube.com/watch?v=VhLup_qgtt0&t=125s) Classify each parameter: relevant if removing it changes or breaks the page (e.g. content ID, year view worth indexing), irrelevant if the same page loads without it (e.g. category-origin parameter on product URLs, tracking). (evidence: practitioner experience)
- [5:10](https://www.youtube.com/watch?v=VhLup_qgtt0&t=310s) Canonical tags and noindex do not save crawl budget because Google still fetches those URLs, often repeatedly; only robots.txt disallow prevents crawling. (evidence: practitioner experience)
- [6:10](https://www.youtube.com/watch?v=VhLup_qgtt0&t=370s) Most sites have no real crawl budget problem; if Search Console 'all known pages' shows only thousands of URLs, a canonical tag is the best fix for parameter duplicates. Robots.txt is for sites with hundreds of thousands or millions of URLs or huge filter spaces. (evidence: practitioner experience)
- [9:10](https://www.youtube.com/watch?v=VhLup_qgtt0&t=550s) A robots.txt rule like Disallow: /*gclid= blocks all URLs containing that parameter (trailing wildcard and the question mark are unnecessary); blocking ad click IDs may have side effects for Google Ads. (evidence: practitioner experience)
