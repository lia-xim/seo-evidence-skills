---
id: ES4Y14TfEno
kind: video
title: "How Google Really Works (Prof. Dr. Mario Fischer) | OMT Podcast #246"
channel: "OMT"
date: 2025-01-19
date_precision: exact
url: https://www.youtube.com/watch?v=ES4Y14TfEno
---

# How Google Really Works (Prof. Dr. Mario Fischer) | OMT Podcast #246

OMT, published 2025-01-19. [Watch on YouTube](https://www.youtube.com/watch?v=ES4Y14TfEno)

Own summary in our words. No transcript is published.

## Summary

Mario Fischer walks through Google's pipeline as reconstructed from the 2024 API leak and US antitrust trial documents: Trawler/crawling, Alexandria index, query processing, Mustang/Ascorer (green ring of 1,000 results), Superroot with twiddlers and NavBoost, snippet building and Tangram/Glue page assembly, plus freshness systems. He ends with takeaways on brand, CTR, usability, unique content and authors. The leak is called 'last year', so recorded in early 2025; Apify upload date is approximate. Based on his Website Boosting issue 87 article (also published on Search Engine Land).

## Points

- [2:00](https://www.youtube.com/watch?v=ES4Y14TfEno&t=120s) After the classic ranking, re-ranking systems lift or push down pages using other criteria, including visitor and click signals, which explains why a thin or even HTTP page can rank #1. (evidence: large study)
- [7:03](https://www.youtube.com/watch?v=ES4Y14TfEno&t=423s) Recrawl frequency adapts: new pages are visited more often at first; pages unchanged for months are crawled less for cost reasons. (evidence: opinion)
- [9:03](https://www.youtube.com/watch?v=ES4Y14TfEno&t=543s) Images are stored centrally with an image ID across all URLs that use them, so Google knows whether an image is reused across many domains and can use alt text and content recognition to give keyword credit. (evidence: speculation)
- [11:05](https://www.youtube.com/watch?v=ES4Y14TfEno&t=665s) Google publicly denied a sandbox (Gary Illyes 2016, John Mueller 2019), but the speaker argues some new domains are treated more cautiously based on spam patterns, since far more URLs appear daily than can be crawled. (evidence: opinion)
- [18:08](https://www.youtube.com/watch?v=ES4Y14TfEno&t=1088s) Google works per document, not per URL: duplicates, redirects and alternates are filed under one document ID, one canonical is chosen (the site's or Google's choice), and signals of the copies are pooled while copies get no own ranking. (evidence: large study)
- [16:07](https://www.youtube.com/watch?v=ES4Y14TfEno&t=967s) Google keeps about the last 20 versions of a page to compare how strongly and thematically it changed. (evidence: large study)
- [20:09](https://www.youtube.com/watch?v=ES4Y14TfEno&t=1209s) TF-IDF/WDF*IDF explains which terms are characteristic of a document but optimising for it alone is not enough; the host says it helps his agency reach top 10 only because links and tech are already competitive. (evidence: practitioner experience)
- [32:20](https://www.youtube.com/watch?v=ES4Y14TfEno&t=1940s) Twiddlers are small re-ranking modules on top of the core ranking that can boost, demote or cap result types (e.g. limit blog results, pin an official health source during the pandemic, demote low-trust YMYL results); proven twiddlers later move into the core algorithm via updates. (evidence: large study)
- [38:25](https://www.youtube.com/watch?v=ES4Y14TfEno&t=2305s) Quality rater scores are extrapolated by machine learning to unrated pages with similar patterns (e.g. author photo, institutional affiliation on medical pages), so trust signals can outweigh weak SEO. (evidence: speculation)
- [42:28](https://www.youtube.com/watch?v=ES4Y14TfEno&t=2548s) Antitrust trial documents confirm Google uses search clicks for ranking (NavBoost): expected vs. actual CTR, good/bad (long/short) clicks, last click of a journey; the 30-second short-click threshold is a guess. Google had long denied using user data. (evidence: large study)
- [47:32](https://www.youtube.com/watch?v=ES4Y14TfEno&t=2852s) New pages inherit initial credit from their section and domain (similar to an Ads quality score) and are then adjusted by user behaviour; a new page in a strong topical section starts better. (evidence: speculation)
- [50:33](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3033s) SERP layout (ads, instant answers, maps, carousels) is assembled per query and can push #1 below the fold, which is why GSC shows averages like position 1.7 and why clicks at #1 vary. (evidence: opinion)
- [54:36](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3276s) Leaked attributes include a content effort score, an author-entity flag, navigation demotion, SERP demotion for dissatisfaction and a golden-document flag from raters; tools and calculators can rank with little text because of effort and engagement. (evidence: large study)
- [57:39](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3459s) Freshness systems rebuild SERPs when query volume spikes (news, events, seasonal meaning shifts like Stanley Cup or carnival wigs) and return to normal afterwards; such drops are not caused by the site. (evidence: case study)
- [61:41](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3701s) Brand demand (navigational searches for the domain name) strengthens site authority and matters for AI search too. (evidence: opinion)
- [62:41](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3761s) If a page in the top 10 gets far fewer clicks than expected for its position (e.g. 1% at position 5), rework title and description within 10 to 14 days, or rankings tend to slip. (evidence: opinion)
- [63:41](https://www.youtube.com/watch?v=ES4Y14TfEno&t=3821s) Expand existing documents with unique information and own experience; AI content that repeats what others say can be detected as redundant and lose rankings. Author pages linked to LinkedIn help show expertise. (evidence: opinion)
