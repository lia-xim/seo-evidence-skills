---
id: m03MG2BOUic
kind: video
title: "Logfile-Analyse leicht gemacht: Effiziente Crawling-Optimierung mit der Google Search Console"
channel: "SISTRIX"
date: 2025-01-28
date_precision: exact
url: https://www.youtube.com/watch?v=m03MG2BOUic
---

# Logfile-Analyse leicht gemacht: Effiziente Crawling-Optimierung mit der Google Search Console

SISTRIX, published 2025-01-28. [Watch on YouTube](https://www.youtube.com/watch?v=m03MG2BOUic)

Own summary in our words. No transcript is published.

## Summary

Live podcast on 'log file analysis light': using the Search Console Crawl Stats report (exported in bulk, aggregated in Google Sheets or n8n, visualized in Looker Studio) instead of raw server logs to find crawl waste by status code, file type, crawl purpose, directory and host. Covers migration monitoring and crawl budget fixes. Upload date approximate (apify); German auto captions.

## Points

- [25:26](https://www.youtube.com/watch?v=m03MG2BOUic&t=1526s) The Search Console Crawl Stats report, aggregated over its 90-day sample data, surfaced nearly the same structural crawl problems as a parallel full server log analysis in one project. (evidence: case study)
- [10:11](https://www.youtube.com/watch?v=m03MG2BOUic&t=611s) Crawl Stats are only visible at root level; the Hosts section lists up to 20 subdomains crawled in the last 90 days, which often reveals old staging or irrelevant subdomains wasting crawl. (evidence: official google)
- [21:24](https://www.youtube.com/watch?v=m03MG2BOUic&t=1284s) Healthy sites should see status 200 (and 304) dominate crawl requests, ideally about 95%; in one case unexplained 301s were 30% of crawl, traced to parameter URLs redirecting that ate 23% of all crawling. (evidence: case study)
- [17:21](https://www.youtube.com/watch?v=m03MG2BOUic&t=1041s) Crawl purpose (discovery vs refresh) is in Crawl Stats but not in raw logs; sections publishing new content often should show a higher discovery share. (evidence: practitioner experience)
- [17:21](https://www.youtube.com/watch?v=m03MG2BOUic&t=1041s) File type distribution exposes problems: e.g. PDFs at 6% of crawl or heavy image crawling on a non-image site, and frequently crawled broken CSS files returning 404. (evidence: practitioner experience)
- [16:19](https://www.youtube.com/watch?v=m03MG2BOUic&t=979s) Rising crawl requests together with rising server response time signal upcoming capacity problems. (evidence: practitioner experience)
- [31:34](https://www.youtube.com/watch?v=m03MG2BOUic&t=1894s) During a migration, 301 crawling should spike then fall, and 404 crawling should fade; when 404s stayed at 40-50% of crawl long after a migration, switching removed content to 410 reduced that crawling. (evidence: case study)
- [37:38](https://www.youtube.com/watch?v=m03MG2BOUic&t=2258s) Some observations suggest 410 URLs are crawled about 50% less afterwards than 404 URLs. (evidence: practitioner experience)
- [34:34](https://www.youtube.com/watch?v=m03MG2BOUic&t=2074s) Crawl waste fixes: remove technical causes (faceted navigation, calendars, parameters), block unneeded URL groups via robots.txt (and mask or remove links, since blocked URLs can still get indexed), dissolve redirect chains, return 304 for unchanged content, improve internal linking depth and server speed. (evidence: practitioner experience)
- [29:33](https://www.youtube.com/watch?v=m03MG2BOUic&t=1773s) If the most crawled URLs are not the traffic drivers, important pages may be poorly linked internally; well-linked URLs are crawled more often. (evidence: practitioner experience)
- [38:39](https://www.youtube.com/watch?v=m03MG2BOUic&t=2319s) Small sites can also have crawl budget problems when a filter navigation (e.g. on a news archive) turns about 1,000 real URLs into over a million crawlable ones. (evidence: practitioner experience)
- [40:41](https://www.youtube.com/watch?v=m03MG2BOUic&t=2441s) Crawl Stats exports cap example URLs (about 1,000 per breakdown) and have no API; a Chrome extension by Valentin Pletzer exports all breakdowns at once and, per subfolder property, can retrieve more. (evidence: practitioner experience)
