---
id: XCgTSOxmmkU
kind: video
title: "The Google Leak: Actionable Insights, Best New Practices, and Killer Tactics"
channel: "iPullRank"
date: 2024-06-26
date_precision: exact
url: https://www.youtube.com/watch?v=XCgTSOxmmkU
---

# The Google Leak: Actionable Insights, Best New Practices, and Killer Tactics

iPullRank, published 2024-06-26. [Watch on YouTube](https://www.youtube.com/watch?v=XCgTSOxmmkU)

Own summary in our words. No transcript is published.

## Summary

Mike King walks through attributes from the May 2024 Google Content Warehouse API leak (site authority, NavBoost clicks, host age, Chrome views, index tiers, twiddlers, page versions, dates, authors, site embeddings) and turns them into test hypotheses. Most claims are his interpretation of attribute names and descriptions, not observed weights. Apify date (Dec 2024) is wrong: the leak is called 'last month', the Stanley Cup final just ended and the Will Critchlow follow-up is 'next month', so the webinar is late June 2024.

## Points

- [8:09](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=489s) The leak lists about 2,600 modules and about 14,000 attributes, mostly search but also Assistant, Maps and YouTube; it shows features Google stores, not their weights ('ingredients, not the recipe'). (evidence: official google)
- [10:09](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=609s) Attributes such as siteAuthority, homepage PageRank and trust applied to all pages, hostAge used to sandbox fresh spam, and site-level Chrome views conflict with earlier public Google statements that there is no domain authority, no sandbox and no Chrome data in ranking. (evidence: official google)
- [11:10](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=670s) NavBoost uses click data: a long click without returning to Google signals a successful session, and click-based reference queries are counted over a rolling 28-day window, which Mike links to how Panda-style demotions persisted. (evidence: official google)
- [15:14](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=914s) The index is tiered (memory, SSD, HDD); links from pages in higher tiers, i.e. pages that rank and get traffic, pass more value, so a few links from traffic-earning pages can beat many low-traffic links. (evidence: speculation)
- [34:28](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=2068s) Anchor phrase discovery velocity is tracked, so sudden bursts of identical anchors are likely discounted rather than counted negatively; a separate 'bad backlinks' attribute suggests links flagged as spam can mark a site persistently. (evidence: speculation)
- [28:23](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=1703s) Google stores page versions and appears to compare roughly the last 20 versions of a URL, and tracks the last significant update; trivial changes such as date bumps may not count as significant for crawl scheduling. (evidence: speculation)
- [25:21](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=1521s) SEO test duration depends on crawl rate, not a fixed 30 days; checking logs that changed URLs were recrawled matters, and putting all changed URLs into a separate sitemap may speed recrawl. Client-side test tools risk Google not rendering the variant. (evidence: practitioner experience)
- [29:24](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=1764s) Authors are explicit features and Google models site and author embeddings, so a named expert author with consistent bylines and profile links may be recognised across the web. (evidence: speculation)
- [40:32](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=2432s) Documents are truncated to a token limit and short content is scored for originality, so key content belongs near the top and short original pages can rank without long-form padding. (evidence: speculation)
- [43:33](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=2613s) Title match is scored against queries and the leak shows no character limit; iPullRank tests with titles over 100 characters adding keywords at the end worked, and Google's own docs set no hard title length. (evidence: controlled test)
- [45:35](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=2735s) Google derives dates in several ways (byline, URL or title, and content), so inconsistent or manipulated dates can reduce trust in a site's dates and crawl priority. (evidence: speculation)
- [52:50](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=3170s) Google computes a site embedding and compares page embeddings against it, so off-topic content (e.g. generic upper-funnel posts) starts at a disadvantage; YMYL queries get specific classifiers, and rater data feeds 'gold standard' training sets. (evidence: speculation)
- [53:51](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=3231s) A 'small personal site' attribute exists but nothing shows Google boosting such sites, while click, link and relevance signals favour big brands; sites with over 50% video pages are treated differently. (evidence: speculation)
- [55:52](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=3352s) Content effort is scored (possibly against mass LLM content), user-generated content effort is scored, and page commerciality is detected, which fits intent shifts like the 'Stanley Cup' query. (evidence: speculation)
- [1:00:57](https://www.youtube.com/watch?v=XCgTSOxmmkU&t=3657s) Because click signals matter, SEO and UX must work together; watch where users go after leaving the site, as a high return-to-Google share on certain pages hints at unmet intent. (evidence: practitioner experience)
