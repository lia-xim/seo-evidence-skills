---
id: HoK6WRfUox8
kind: video
title: "Log File Analysis The Process And Value ft Roman Adamita - Rankable Ep. 93"
channel: "iPullRank"
date: 2022-12-07
date_precision: exact
url: https://www.youtube.com/watch?v=HoK6WRfUox8
---

# Log File Analysis The Process And Value ft Roman Adamita - Rankable Ep. 93

iPullRank, published 2022-12-07. [Watch on YouTube](https://www.youtube.com/watch?v=HoK6WRfUox8)

Own summary in our words. No transcript is published.

## Summary

Podcast episode (apify date approximate, content suggests about 2023) on log file analysis: finding crawled filter parameters, combining log data with crawl and speed data, handling 404/410, getting logs from developers or falling back on GSC crawl stats. One claim about robots.txt 404 behavior is wrong according to Google's documentation.

## Points

- [3:05](https://www.youtube.com/watch?v=HoK6WRfUox8&t=185s) Log files reveal crawl waste such as CMS filter parameters (e.g. a WooCommerce filter) being among the most crawled URLs right after the home page. (evidence: case study)
- [7:07](https://www.youtube.com/watch?v=HoK6WRfUox8&t=427s) The speaker believes a robots.txt returning 404 stops Google crawling the site. (evidence: opinion)
- [8:08](https://www.youtube.com/watch?v=HoK6WRfUox8&t=488s) Log data is most useful when combined with other crawl data, e.g. page speed scores per URL, to see whether rarely crawled pages share performance or content problems. (evidence: practitioner experience)
- [9:08](https://www.youtube.com/watch?v=HoK6WRfUox8&t=548s) URLs that return 404 but still have external backlinks or valuable internal links lose that authority unless redirected to a relevant live page. (evidence: practitioner experience)
- [14:10](https://www.youtube.com/watch?v=HoK6WRfUox8&t=850s) Useful log lines need timestamp, URL, status/content type and user agent; Googlebot hits should be verified by IP since user agents can be spoofed (speaker cites the 66.249 range). (evidence: practitioner experience)
- [16:10](https://www.youtube.com/watch?v=HoK6WRfUox8&t=970s) Without server logs, Google Search Console's Crawl Stats report (under Settings) is the fallback for crawl behavior. (evidence: practitioner experience)
- [18:16](https://www.youtube.com/watch?v=HoK6WRfUox8&t=1096s) Google keeps recrawling 410 URLs as it does 404s; returning 410 did not stop crawling on the speaker's small test site, and stale static XML sitemaps that still list removed URLs keep prompting crawls. (evidence: controlled test)
- [21:20](https://www.youtube.com/watch?v=HoK6WRfUox8&t=1280s) Without paid tools, Google search operators can surface pages mentioning or linking a domain and filter by date range. (evidence: practitioner experience)
