---
id: do4e6wNciPI
kind: video
title: "Google Search Console – Zahlen, Daten, Fakten Fuckups (Behrend von Hülsen)"
channel: "OMT"
date: 2024-11-27
date_precision: exact
url: https://www.youtube.com/watch?v=do4e6wNciPI
---

# Google Search Console - Zahlen, Daten, Fakten Fuckups (Behrend von Hülsen)

OMT, published 2024-11-27. [Watch on YouTube](https://www.youtube.com/watch?v=do4e6wNciPI)

Own summary in our words. No transcript is published.

## Summary

OMT webinar in which a data-focused SEO consultant walks through pitfalls in Google Search Console data: by-property vs by-page aggregation, anonymized queries dropping out of filtered views, sitelink and jump-link CTR distortion, zero values in comparison tables, unusable job/event listing metrics, canonical consolidation hiding data, and quirks in URL Inspection, coverage, Core Web Vitals and links reports. The Apify upload date (2024-12) is wrong for the content: the newly renamed Core Web Vitals report and a German holiday on Thursday point to a recording around June 2020, so some interface details are outdated.

## Points

- [0:05:30](https://www.youtube.com/watch?v=do4e6wNciPI&t=330s) GSC counts impressions in two separate ways: by property (one impression per search result page no matter how many own URLs show) and by page (each own URL counted). Any page filter or page table switches to by-page logic, so totals rise with sitelinks and double rankings and are not comparable to unfiltered totals. (evidence: official google)
- [0:09:30](https://www.youtube.com/watch?v=do4e6wNciPI&t=570s) Anonymized (rare) queries are omitted from every query-filtered view, both include and exclude filters, so brand plus non-brand clicks never add up to the total; dashboards using an exclude-brand filter lost a large share of non-brand clicks when Google extended this to exclude filters. (evidence: practitioner experience)
- [0:13:15](https://www.youtube.com/watch?v=do4e6wNciPI&t=795s) Anonymized queries often make up more than half of clicks, up to about 95 percent on some properties, and are mostly non-brand long-tail. Agency analysis approximated the threshold as queries under about eight words searched fewer than roughly 16 times in 16 months; exact rule unknown. (evidence: case study)
- [0:16:50](https://www.youtube.com/watch?v=do4e6wNciPI&t=1010s) On very large properties GSC drops impressions for some query-URL rows on days without clicks, so per-URL numbers can exceed or contradict query totals. (evidence: case study)
- [0:18:50](https://www.youtube.com/watch?v=do4e6wNciPI&t=1130s) Odd cryptic queries in Google Image search data in GSC come from users clicking filter chips that refine the search; they are not real typed queries. (evidence: practitioner experience)
- [0:20:50](https://www.youtube.com/watch?v=do4e6wNciPI&t=1250s) URLs that appear as sitelinks or jump links under another result collect many impressions with almost no chance of clicks, so their CTR looks terrible; GSC cannot separate these impressions. (evidence: practitioner experience)
- [0:23:00](https://www.youtube.com/watch?v=do4e6wNciPI&t=1380s) GSC cannot compare whole folders before and after a migration with wildcards; Looker Studio (then Data Studio) can, but its URL-level connector lacked average position at the time. (evidence: practitioner experience)
- [0:25:40](https://www.youtube.com/watch?v=do4e6wNciPI&t=1540s) In GSC comparison tables, a URL can show 0 clicks for one period because each period is queried for only the top 1,000 rows and the results are merged; 0 there means 'not in the top 1,000', not zero. (evidence: practitioner experience)
- [0:28:30](https://www.youtube.com/watch?v=do4e6wNciPI&t=1710s) The search appearance report only covers impressions with a special appearance; normal snippets are missing, so its rows never add up to the total. The 'rich results' bucket mixes sitewide breadcrumbs with interesting features, which makes it nearly useless. (evidence: practitioner experience)
- [0:33:30](https://www.youtube.com/watch?v=do4e6wNciPI&t=2010s) Job and event listing metrics in GSC mix navigation inside Google with real clicks, count impressions several times and share them with competitors offering the same listing; only job/event detail clicks to the site are meaningful. (evidence: practitioner experience)
- [0:38:40](https://www.youtube.com/watch?v=do4e6wNciPI&t=2320s) Because GSC attributes data to the Google-selected canonical, a ccTLD version (e.g. .at) correctly linked by hreflang can show zero data when Google picks the .de URL as canonical, causing recurring swings between properties; the same applies to mobile subdomains, AMP, protocol variants, or even a scraper chosen as canonical. (evidence: case study)
- [0:44:45](https://www.youtube.com/watch?v=do4e6wNciPI&t=2685s) The URL Inspection live test silently follows redirects and keeps showing the old URL, and reports blocked gstatic font resources as errors that are not real problems. (evidence: practitioner experience)
- [0:48:55](https://www.youtube.com/watch?v=do4e6wNciPI&t=2935s) Restricting the coverage (page indexing) report to a single sitemap shows indexing status for that site section; structuring sitemaps by section makes this useful. 'Crawled/discovered - currently not indexed' can persist for months without a reason. (evidence: practitioner experience)
- [0:50:55](https://www.youtube.com/watch?v=do4e6wNciPI&t=3055s) The Core Web Vitals 'validate fix' button seems of little use: validation can take up to 28 days because it needs field data, while the table updates daily anyway. URL grouping in that report did not follow templates in the speaker's tests. (evidence: opinion)
- [0:54:55](https://www.youtube.com/watch?v=do4e6wNciPI&t=3295s) The GSC links report is of little value for link analysis because nofollow, UGC and sponsored links are not marked; on the speaker's site almost all top linking sites were nofollow. (evidence: practitioner experience)
- [1:01:05](https://www.youtube.com/watch?v=do4e6wNciPI&t=3665s) There is no reliable universal CTR benchmark by position; CTR depends on ads, maps, carousels and features like featured snippets that may appear only part of the period. (evidence: practitioner experience)
- [1:03:55](https://www.youtube.com/watch?v=do4e6wNciPI&t=3835s) GSC removal tools are not for permanent deindexing; use a 301 if the content moved, 410 if it is gone, or meta robots noindex, and remove internal links. (evidence: practitioner experience)
- [1:06:05](https://www.youtube.com/watch?v=do4e6wNciPI&t=3965s) Average position hides time variation: a URL can collect hundreds of impressions at a deep average position because it briefly ranked high; Keyword Planner volumes are rounded averages, so GSC impressions can exceed them. (evidence: practitioner experience)
- [1:10:40](https://www.youtube.com/watch?v=do4e6wNciPI&t=4240s) Sporadic mobile usability errors with CSS not loading in the live test can reflect differences between live-test and normal crawl resource limits; check CSS availability and caching so Google can render pages. (evidence: practitioner experience)
