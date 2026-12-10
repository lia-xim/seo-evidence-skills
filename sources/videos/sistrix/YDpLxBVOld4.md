---
id: YDpLxBVOld4
kind: video
title: "Website Relaunch: What steps should you keep in mind?"
channel: "SISTRIX"
date: 2021-05-14
date_precision: exact
url: https://www.youtube.com/watch?v=YDpLxBVOld4
---

# Website Relaunch: What steps should you keep in mind?

SISTRIX, published 2021-05-14. [Watch on YouTube](https://www.youtube.com/watch?v=YDpLxBVOld4)

Own summary in our words. No transcript is published.

## Summary

SISTRIX Friday livestream on a Brückentag during Covid times (likely 14 May 2021; apify date approximate). The host opens with a critique of statistically biased SEO studies and polls. The guest walks through relaunch types (redesign, URL/domain change, platform migration) and the pre-launch, launch and post-launch phases: staging protection, redirect mapping, content freeze, tool setup, best/worst-case forecasts, 503 during cut-over, repeated testing, KPI monitoring and backlink target fixes, with SISTRIX visibility examples.

## Points

- [0:03:05](https://www.youtube.com/watch?v=YDpLxBVOld4&t=185s) Host warns that large SEO datasets and social polls are not representative samples: biased clickstream panels or follower polls can produce wrong conclusions despite millions of data points, and comparing studies on different data bases is invalid. (evidence: opinion)
- [0:18:14](https://www.youtube.com/watch?v=YDpLxBVOld4&t=1094s) Relaunch types differ in risk: a pure redesign keeps URLs and needs no redirects; a URL or domain change needs redirect mapping; a platform migration (CMS/shop system) usually combines redesign and URL changes and is the hardest. Any URL structure change is the trigger to involve SEO early. (evidence: practitioner experience)
- [0:21:15](https://www.youtube.com/watch?v=YDpLxBVOld4&t=1275s) Relaunches always get more complex than planned: vendor timelines (e.g. three months) are rarely met, forgotten stakeholders and subdomains appear late, dependencies between teams cause delays, and testing time gets cut, so SEO requirements drop off. Worst cases lost all organic traffic. (evidence: practitioner experience)
- [0:29:17](https://www.youtube.com/watch?v=YDpLxBVOld4&t=1757s) Protect staging with password (HTTP auth), not with noindex/nofollow or robots.txt: staging URLs leak via test links and get discovered. IP allowlists work but are hard to maintain with remote work and can block testing tools. (evidence: practitioner experience)
- [0:34:25](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2065s) Redirect mapping must cover all URLs incl. subdomains (one project had 50 nobody could account for), image URLs, case and trailing-slash variants, existing redirects, campaign and corporate pages. Use 301 not 302, avoid chains; very old redirects may be retired. (evidence: practitioner experience)
- [0:39:28](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2368s) Redirecting all old URLs to the new home page loses rankings and frustrates users. (evidence: official google)
- [0:41:28](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2488s) Domain changes often also change the path pattern; simply swapping the domain name in redirects produced all-404 targets in two real relaunches. Agree with IT early on the redirect file format and on global rules (trailing slash, special characters). (evidence: practitioner experience)
- [0:44:29](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2669s) Impose a content freeze before redirect mapping starts so the URL inventory does not change. (evidence: practitioner experience)
- [0:45:32](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2732s) For domain changes set up analytics, Search Console properties, sitemaps and disavow file for the new domain before launch, and warn the ads team, whose ads otherwise point to 404s. (evidence: practitioner experience)
- [0:47:32](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2852s) Calculate best, mid and worst-case traffic loss scenarios before launch (e.g. subdomains or product URLs left without redirects) from their current traffic share; it sets expectations and helps push SEO requirements through. (evidence: practitioner experience)
- [0:50:33](https://www.youtube.com/watch?v=YDpLxBVOld4&t=3033s) Launch at the lowest-traffic time considering seasonality, weekday and hour, and serve 503 with a maintenance notice during the cut-over. (evidence: practitioner experience)
- [0:52:35](https://www.youtube.com/watch?v=YDpLxBVOld4&t=3155s) On launch day check robots.txt first (staging disallow carried over is common), then redirects, indexing directives, sitemaps and tracking. Settings correct on staging can still be wrong live, e.g. all category pages noindex, and later releases can reintroduce noindex. (evidence: practitioner experience)
- [0:57:37](https://www.youtube.com/watch?v=YDpLxBVOld4&t=3457s) Expect a temporary visibility dip ('hiccup') after a domain change while Google recrawls; wait about two to four weeks before judging performance unless there is an obvious bug. (evidence: case study)
- [0:58:39](https://www.youtube.com/watch?v=YDpLxBVOld4&t=3519s) After a relaunch, find referring domains whose links now hit 404s or redirects and ask the strongest ones to update link targets. (evidence: practitioner experience)
- [1:02:42](https://www.youtube.com/watch?v=YDpLxBVOld4&t=3762s) A severe relaunch bug left unfixed for days (robots.txt still disallowing everything) caused a drop that was slow to recover; guest feels Google becomes more cautious after major mistakes. (evidence: case study)
