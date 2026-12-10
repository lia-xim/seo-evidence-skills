---
id: QG-c-9uUs3A
kind: video
title: "SEO Fight Club: Charles Discusses Server Connectivity Errors in Google Search Console & Live SEO Q&A"
channel: "SEO Fight Club"
date: 2026-09-23
date_precision: exact
url: https://www.youtube.com/watch?v=QG-c-9uUs3A
---

# SEO Fight Club: Charles Discusses Server Connectivity Errors in Google Search Console & Live SEO Q&A

SEO Fight Club, published 2026-09-23. [Watch on YouTube](https://www.youtube.com/watch?v=QG-c-9uUs3A)

Own summary in our words. No transcript is published.

## Summary

Charles walks through a client's Crawl Stats host status showing server connectivity failures up to 100%, traced partly to a favicon.ico 302 into a robots-blocked wp-content folder and an odd ads.txt redirect; the panel adds how to diagnose such spikes and negative SEO timing. Q&A covers early SpamBrain-style classifiers, spam updates ignoring small-scale spam, CTR manipulation tools, zero-traffic pages as a quality signal, selling revenue instead of SEO, attribution gaps and revenue tracking loss. Upload date approximate (apify); a Reddit AI-citation drop is called last month, so content is probably from autumn 2025.

## Points

- [0:13:16](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=796s) Check Crawl Stats host status regularly; server connectivity failures while Googlebot crawls lead to crawl slowdown and ranking demotion that can linger for weeks, even if the server is fine most of the time. (evidence: practitioner experience)
- [0:22:26](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=1346s) Server connectivity problems are not only downtime: slow dynamic pages timing out, overloaded hosting, rate limits or firewalls that throttle Googlebot, and outdated Googlebot IP allowlists can all cause them. (evidence: official google)
- [0:30:31](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=1831s) Without a favicon declaration Google requests /favicon.ico itself; here it 302-redirected to a PNG inside a robots-blocked wp-content folder, which GSC reported among 5xx/connectivity failures alongside a redirecting ads.txt/. (evidence: case study)
- [0:31:32](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=1892s) GSC crawl stats tables are sampled and their dates often do not match the charts or the server logs; use logs for exact diagnosis. (evidence: practitioner experience)
- [0:38:35](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=2315s) Diagnose failure spikes by annotating the chart with deployments, server incidents, fraud or card-testing spikes, ranking losses and revenue drops; in small businesses check theme changes, SSL, hosting moves, plugins like Yoast changing robots.txt and tag manager. (evidence: practitioner experience)
- [0:14:17](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=857s) The most damaging negative SEO attacks knock a server down while Google crawls, often just before peak season; timing of the hit is the main clue, but most cases are self-inflicted. (evidence: practitioner experience)
- [0:54:47](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=3287s) Early Google spam detection compared pages with a spam training set; anything unlike typical spam (H4 headings, early Apple touch icons, HTML5, HTTPS) gave a temporary measurable boost until the set adapted. (evidence: controlled test)
- [0:57:52](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=3472s) Spam updates target tactics used at very large scale; small test pages of pure lorem ipsum keep ranking, and spam updates often seemed mainly about backlinks. (evidence: practitioner experience)
- [1:11:01](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=4261s) Pages with zero traffic and zero external links struggle to get indexed and drag site quality; fixing them improves the site as a whole. (evidence: practitioner experience)
- [1:04:54](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=3894s) Bot traffic is rising; pointing large expired or acquired domains at a site can multiply bot load, and on shared hosting bot swarms on neighbours can make Google unable to reach your server. (evidence: practitioner experience)
- [1:21:08](https://www.youtube.com/watch?v=QG-c-9uUs3A&t=4868s) Tie SEO work to revenue; last-touch cookie attribution can hide SEO's share, GA revenue tracking stayed about 12.5% lossy even after heavy investment, and many syndicated Google clicks show up as referrals. (evidence: case study)
