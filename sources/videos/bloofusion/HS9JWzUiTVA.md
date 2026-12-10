---
id: HS9JWzUiTVA
kind: video
title: "Relaunch-Nachsorge: Was ist nach dem Go-Live wichtig? [Search Camp 390]"
channel: "Bloofusion"
date: 2025-09-29
date_precision: exact
url: https://www.youtube.com/watch?v=HS9JWzUiTVA
---

# Relaunch-Nachsorge: Was ist nach dem Go-Live wichtig? [Search Camp 390]

Bloofusion, published 2025-09-29. [Watch on YouTube](https://www.youtube.com/watch?v=HS9JWzUiTVA)

Own summary in our words. No transcript is published.

## Summary

Markus Hövener describes his post-launch monitoring routine after a website relaunch: a 30-day window (up to 90 days for complex migrations) of regular Search Console checks covering performance comparison, sitemap-based page indexing, Core Web Vitals, enhancement reports and crawl stats, plus removing the old staging subdomain. Most losses stem from launch-day errors that cannot be fixed afterwards.

## Points

- [1:00](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=60s) Sites that lose most of their visibility in a botched relaunch and call for help a month later can usually not be rescued; the go-live itself (301s, canonicals, hreflang, sitemap, noindex) is what matters most. (evidence: practitioner experience)
- [3:30](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=210s) Discuss rollback with the client before launch, since coupled systems (e.g. checkout or ERP changes) can force reverting the go-live. (evidence: opinion)
- [5:06](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=306s) Monitor for about 30 days after go-live with a before/after comparison in the GSC performance report; short dips of a few days are normal, large sustained drops are not. (evidence: practitioner experience)
- [6:08](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=368s) Submit the new XML sitemap, remove the old one, and filter the GSC page indexing report by sitemap to spot rising soft 404 or noindex counts; Google needs time before the sitemap switch is reflected. (evidence: practitioner experience)
- [7:09](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=429s) Core Web Vitals in GSC lag after a relaunch because they come from user field data, so old and new site data mix for a while; a switch from all-green to all-red is still a warning sign. (evidence: practitioner experience)
- [7:50](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=470s) GSC enhancement reports show 'invalid' structured data after a relaunch, but only some markup types (such as Product) get a report, so errors in other markup stay invisible in GSC. (evidence: practitioner experience)
- [9:30](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=570s) In GSC crawl stats after relaunch, more 301 and 404 responses are expected, but a sudden rise of 503 or other codes that did not exist before signals a problem. (evidence: practitioner experience)
- [11:50](https://www.youtube.com/watch?v=HS9JWzUiTVA&t=710s) Staging subdomains used to build the new site are surprisingly often still indexed after launch; delete them, password-protect or noindex them. (evidence: practitioner experience)
