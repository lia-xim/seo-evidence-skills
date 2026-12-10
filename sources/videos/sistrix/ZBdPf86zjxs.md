---
id: ZBdPf86zjxs
kind: video
title: "The Art of Indexing – Live mit Stephan Czysch"
channel: "SISTRIX"
date: 2024-12-10
date_precision: exact
url: https://www.youtube.com/watch?v=ZBdPf86zjxs
---

# The Art of Indexing - Live mit Stephan Czysch

SISTRIX, published 2024-12-10. [Watch on YouTube](https://www.youtube.com/watch?v=ZBdPf86zjxs)

Own summary in our words. No transcript is published.

## Summary

SISTRIX livestream (SEO Espresso podcast) in which Stephan Czysch explains how Google indexing works, why most sites have a quality rather than an indexing problem, how to segment XML sitemaps, read the GSC indexing reports, use the URL Inspection API, and get unwanted URLs (filters, expired listings, events) out of the index. Apify upload date is approximate. Content dates to roughly December 2024: the Indexing API spam notice (September 2024) is described as about three months old and SEOkomm was recent.

## Points

- [4:02](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=242s) Google has become increasingly selective. Crawlable and indexable pages are often not indexed because they are not unique on the web or are unlikely ever to be searched for. Near-duplicates across sites get one canonical representative. (evidence: practitioner experience)
- [8:04](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=484s) A core SEO task is to keep the URL inventory small: 10,000 URLs of which 6,000 should be indexed is far better than 500,000 URLs for the same 6,000, because every known URL must be recrawled over and over. (evidence: practitioner experience)
- [7:03](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=423s) CMS-generated pages without context, such as WordPress image attachment pages, are hard for a search engine to justify indexing because better, contextual pages for the same image exist. (evidence: practitioner experience)
- [10:06](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=606s) Segment XML sitemaps by page type (categories, listings, FAQ etc.) and keep each below the 50,000-URL / 50 MB limit, e.g. 10,000 to 25,000 URLs, so GSC shows submitted vs. indexed per segment. Small sites (around 1,000 pages) can use one file. (evidence: practitioner experience)
- [13:08](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=788s) Segmented sitemaps work around GSC's 1,000-row example limit: if a sitemap has 3,000 URLs and 2,000 are not indexed, you can compare lists and find which URLs are missing. Separate GSC properties per directory help the same way. (evidence: practitioner experience)
- [14:08](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=848s) The GSC page indexing report shows each URL's status at Google's last crawl, refreshed roughly every few days. A page now indexable may still show as noindex because Google has not been back. Noindexed pages can go 6 to 18 months without a recrawl. (evidence: practitioner experience)
- [15:09](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=909s) URL Inspection returns current data and can be newer than the page indexing report. A 'submitted URL marked noindex' status means the URL was noindex at the last crawl, not necessarily now. (evidence: practitioner experience)
- [18:11](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1091s) Traffic is usually very top-heavy: the guest saw sites where about 50 pages produced 95% of organic visits out of 5,000 indexed pages, so roughly 150 to 180 pages likely bring all traffic. Most sites have a quality problem, not an indexing problem. (evidence: case study)
- [21:11](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1271s) Start from the traffic you want, not the traffic you have: define which keywords matter commercially (e.g. Paris over a small town for a property portal) and which page should rank for each. (evidence: opinion)
- [22:12](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1332s) Whether product detail pages should be indexed depends on whether products have a searchable name. Generic items (cable holder, standard screws) are searched by category terms, so category pages matter more. Not all of 5,000 products need to be indexed. (evidence: practitioner experience)
- [23:12](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1392s) Product grids in search results come from the Merchant Center feed. The guest is unsure whether noindexed product pages can appear there. Discover traffic requires the page to be indexed. (evidence: speculation)
- [26:13](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1573s) Google crawls pages that rank well more often because it must avoid sending users to changed or removed pages. Higher crawl frequency is a consequence of ranking, not a cause. (evidence: opinion)
- [27:14](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1634s) To get removed pages out of the index faster, large sites use a 'deleted URLs' sitemap listing pages removed in the last 7 to 20 days with a fresh lastmod. Google discounts lastmod if a site abuses it (bumping it without real changes). (evidence: practitioner experience)
- [31:16](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1876s) To deindex many unwanted URLs (e.g. 500,000 filter pages), the status signal (404, 410 or noindex) matters less than forcing a recrawl: list the URLs in a sitemap, link them from an HTML sitemap, request inspection in GSC (only about 10 per day), or wait. (evidence: practitioner experience)
- [31:16](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=1876s) The URL Inspection API allows about 2,000 queries per property per day. Verifying important directories as separate GSC properties multiplies the quota, but each quota only covers URLs in that directory. Tools like Screaming Frog connect to it. (evidence: practitioner experience)
- [34:19](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2059s) A practitioner observation says Google drops URLs from the index if they have not been crawled for about 128 days, so waiting can take four months or more. (evidence: case study)
- [36:23](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2183s) A clean architecture (categorisation, HTML sitemaps, internal links) that gives every important page enough inbound links is the first step for indexing. Without it, sitemaps and APIs do not fix the problem. (evidence: practitioner experience)
- [37:24](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2244s) Large shops reduce URL inventory by blocking sections in robots.txt and making some filter links non-crawlable ('link masking'), so search engines never discover them. Not knowing a URL is better than knowing it and seeing noindex. (evidence: practitioner experience)
- [40:24](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2424s) Faceted pages can be scored for indexing by attribute value (brand more valuable than private label, colour relevant) and estimated search volume, though tools often show zero volume for segments that still get thousands of searches. (evidence: practitioner experience)
- [42:26](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2546s) Size or colour variants can multiply 500,000 products into about 2 million URLs. Using a fragment (jump mark) for variant IDs instead of a parameter, as otto.de does, keeps one indexable URL per product. (evidence: case study)
- [44:28](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2668s) Past events are not automatically irrelevant (people search old events). If outdated event pages remain indexed while still live and indexable, that is expected. Check last crawl date and the page's actual state before acting. (evidence: opinion)
- [45:28](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2728s) Canonicals do not work between pages with different content: an English and German imprint, or page 2 of a category pointing to page 1. Google ignores them because the products or text differ. Different-language keyword targets need separate indexable pages. (evidence: practitioner experience)
- [48:28](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2908s) Google has said that a long-standing noindex eventually leads to links on that page no longer passing weight. Pages in the main navigation should therefore not be noindexed. Noindex is one of the last decisions, not the first. (evidence: official google)
