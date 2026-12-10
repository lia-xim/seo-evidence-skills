---
id: DchuJS7JWvk
kind: video
title: "Analysing Robots.txt at scale with HTTP Archive and BigQuery"
channel: "Google Search Central"
date: 2026-04-23
date_precision: exact
url: https://www.youtube.com/watch?v=DchuJS7JWvk
---

# Analysing Robots.txt at scale with HTTP Archive and BigQuery

Google Search Central, published 2026-04-23. [Watch on YouTube](https://www.youtube.com/watch?v=DchuJS7JWvk)

Own summary in our words. No transcript is published.

## Summary

Gary Illyes and Martin Splitt describe how they added a custom metric to the HTTP Archive crawl to collect every robots.txt rule in use, so Google could document the most common unsupported rules. Most of the episode explains how HTTP Archive, WebPageTest, custom metrics and BigQuery work; SEO takeaways are few. Upload date is approximate.

## Points

- [21:28](https://www.youtube.com/watch?v=DchuJS7JWvk&t=1288s) Across HTTP Archive robots.txt files, rule usage drops off very sharply after user-agent, allow and disallow; everything else is a long tail. Google used this data to decide which unsupported rules to list so Search Console can report them as recognised but unsupported. (evidence: large study)
- [22:31](https://www.youtube.com/watch?v=DchuJS7JWvk&t=1351s) The same dataset shows common misspellings of disallow, and Google may expand the set of disallow typos its parser accepts. (evidence: official google)
- [22:31](https://www.youtube.com/watch?v=DchuJS7JWvk&t=1351s) Many robots.txt URLs return HTML error pages instead of a text file. Google's parser will technically try to extract rules from HTML content too, but only when the status is 200. (evidence: official google)
- [24:35](https://www.youtube.com/watch?v=DchuJS7JWvk&t=1475s) Web Almanac SEO data cited in the episode: about 84.9% of robots.txt requests return 200 and about 13% 404; Googlebot is named in only 6.2% of files, AdsBot-Google in 9.8%; most files are under 100 KB. (evidence: large study)
