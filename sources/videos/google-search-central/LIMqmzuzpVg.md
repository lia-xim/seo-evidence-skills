---
id: LIMqmzuzpVg
kind: video
title: "Should I worry about crawl budget? | Search Off the Record"
channel: "Google Search Central"
date: 2022-08-25
date_precision: exact
url: https://www.youtube.com/watch?v=LIMqmzuzpVg
---

# Should I worry about crawl budget? | Search Off the Record

Google Search Central, published 2022-08-25. [Watch on YouTube](https://www.youtube.com/watch?v=LIMqmzuzpVg)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on crawl budget: Google defines it as the number of URLs Googlebot can and wants to crawl on a site, most sites never need to worry, server health and status codes regulate crawl capacity, new sections inherit crawl demand from site-wide quality signals, and 404/410/robots-blocked URLs do not waste budget while soft 404s do. Upload date approximate; recorded around 2022. Mentions a crawl rate setting in Search Console that Google later removed.

## Points

- [4:01](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=241s) Google defines crawl budget as the number of URLs Googlebot can and is willing or instructed to crawl for a site; it is not a single internal number, and over 90% of sites do not need to worry about it. (evidence: official google)
- [7:10](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=430s) Background resource requests count toward crawling; GET responses are cached heavily, but POST requests (e.g. pages calling an API via POST) cannot be cached and consume more crawl capacity. (evidence: official google)
- [5:03](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=303s) Small sites with few pages get a small crawl budget unless pages change often; a new post not crawled after two days is normal, not a budget problem. (evidence: official google)
- [9:13](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=553s) Crawl demand for a new section (e.g. a new /blog directory) is first inferred from the main site's quality and popularity signals, such as links and discussion of URL patterns; if people do not link to the site, Google may crawl the new directory little. (evidence: official google)
- [12:13](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=733s) Slow responses and 503 or 429 status codes tell Googlebot to slow down and reduce crawl allocation; it recovers gradually as the server gets healthy. A 503 on robots.txt stops crawling of the whole site for days to weeks. (evidence: official google)
- [16:15](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=975s) Use the Crawl Stats report with server logs to see download time and request rates; HTTP/2 lets Googlebot use one connection more efficiently than many parallel ones. Gary also suggests capping Googlebot's QPS in Search Console if visitors need priority. (evidence: official google)
- [19:19](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=1159s) A large share of URLs in 'Discovered - currently not indexed' (not crawled) points either to quality (e.g. empty search result pages Google does not want again) or to server capacity running out before important sections are reached. (evidence: official google)
- [22:22](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=1342s) If a large share of crawling goes to JavaScript that adds no content (e.g. 35-90%), bundle scripts or block purely decorative JS via robots.txt; rendering caches aggressively, so moderate shares like 15% are usually fine. (evidence: official google)
- [26:24](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=1584s) 404, 410 and robots.txt-blocked URLs do not waste crawl budget because only a status code comes back; soft 404s do waste it, as content is fetched and nothing indexed. 404s are often fine if the URLs should not exist. (evidence: official google)
