---
id: eeec3mF8DLc
kind: video
title: "SEO Fight Club - Lee Rants About Indexation Audits: XML Sitemaps, GSC & Technical SEO Issues"
channel: "SEO Fight Club"
date: 2025-09-03
date_precision: exact
url: https://www.youtube.com/watch?v=eeec3mF8DLc
---

# SEO Fight Club - Lee Rants About Indexation Audits: XML Sitemaps, GSC & Technical SEO Issues

SEO Fight Club, published 2025-09-03. [Watch on YouTube](https://www.youtube.com/watch?v=eeec3mF8DLc)

Own summary in our words. No transcript is published.

## Summary

Long panel livestream. Lee Witcher presents a two-minute Search Console indexation audit using sitemap count, indexed count, known URLs and pages with impressions, with examples from five sites. Q&A covers enterprise reporting, LLM visibility, sameAs schema, hosting test sites, press release links, www/non-www cleanup, Shopify issues, geo-IP content, content pruning, sitewide footer links and getting first clients. Apify date approximate; references (a January talk 'two months ago', Skype replaced by Teams) suggest spring 2025. Contains a paid course pitch.

## Points

- [3:02](https://www.youtube.com/watch?v=eeec3mF8DLc&t=182s) Quick indexation audit from Search Console: indexation rate = indexed pages / unique sitemap URLs (goal 90%+), impression rate = pages with at least one impression in 28 days / indexed pages (goal 80%+), and compare known URLs (indexed + not indexed) to sitemap count to spot URL bloat. (evidence: case study)
- [7:04](https://www.youtube.com/watch?v=eeec3mF8DLc&t=424s) A large site without an XML sitemap had a very low crawl rate (under 100 pages a day), meaning a full recrawl would take over two years; adding a sitemap was the first fix. (evidence: case study)
- [14:07](https://www.youtube.com/watch?v=eeec3mF8DLc&t=847s) A low indexation rate is not always bad: on e-commerce sites Google often knows many parameter or duplicate URLs (e.g. Shopify variants) that should not be indexed; the real fix is to stop Google discovering and crawling them. (evidence: case study)
- [16:10](https://www.youtube.com/watch?v=eeec3mF8DLc&t=970s) Googlebot follows every <a href> link, so actions like add-to-cart, sort or 'firm ID' parameters built as links create crawlable URL explosions; using button elements or events instead prevents discovery. (evidence: case study)
- [13:06](https://www.youtube.com/watch?v=eeec3mF8DLc&t=786s) Sites answering on infinite URL variants (no canonical, wildcard subdomains) are exposed to negative SEO where attackers link a fake URL variant until it becomes the ranking version, then remove it. (evidence: practitioner experience)
- [21:18](https://www.youtube.com/watch?v=eeec3mF8DLc&t=1278s) Run indexation and technical checks before quoting a project: pre-existing technical problems need separate work and time, and if found later the SEO gets blamed and does two projects for one price. (evidence: practitioner experience)
- [27:27](https://www.youtube.com/watch?v=eeec3mF8DLc&t=1647s) AI answers mostly draw on top-ranking pages of their source engine: Google AI Overviews and Gemini on Google's top results, ChatGPT on Bing's top results, so ranking in the underlying engine is the main lever. (evidence: practitioner experience)
- [33:30](https://www.youtube.com/watch?v=eeec3mF8DLc&t=2010s) The panel insists keyword frequency still matters: you cannot rank for a term without using it, and adding more variations in tests still lifts rankings. (evidence: controlled test)
- [29:27](https://www.youtube.com/watch?v=eeec3mF8DLc&t=1767s) Rank 'time sharing' (a page appearing in only some of repeated searches while another takes its spot) on several important pages usually signals a technical SEO problem. (evidence: practitioner experience)
- [47:47](https://www.youtube.com/watch?v=eeec3mF8DLc&t=2867s) For C-level audiences report SEO in revenue; organic needs to be a line item in channel revenue reporting. If other teams report impressions, translate Search Console impressions into equivalent paid media cost. (evidence: practitioner experience)
- [55:52](https://www.youtube.com/watch?v=eeec3mF8DLc&t=3352s) To get the right product image shown in search, mark it as the image in structured data and make it the largest image high on the page; Google tends to choose the biggest top image and may ignore schema. (evidence: practitioner experience)
- [56:54](https://www.youtube.com/watch?v=eeec3mF8DLc&t=3414s) Bing relies on content, links from sites that rank in Bing, and traffic signals; links from properties Bing does not know count little. (evidence: opinion)
- [57:56](https://www.youtube.com/watch?v=eeec3mF8DLc&t=3476s) sameAs schema helps disambiguate entities (e.g. a brand Google confuses with something else), but only if the linked profiles clearly describe who the company is; it is not a proven LLM ranking lever. (evidence: case study)
- [61:01](https://www.youtube.com/watch?v=eeec3mF8DLc&t=3661s) Hosting test sites and client sites on the same server or IP is not penalized in the host's 20 years of practice; shared hosts put huge numbers of sites on one IP. Only clearly abusive projects warrant separation. (evidence: practitioner experience)
- [66:06](https://www.youtube.com/watch?v=eeec3mF8DLc&t=3966s) On-page work should come first because better on-page needs less off-page; for off-page the host mostly tracks referring domains only. (evidence: opinion)
- [77:20](https://www.youtube.com/watch?v=eeec3mF8DLc&t=4640s) After an accidental www/non-www switch, fix canonicals, navigation links, sitemaps, feeds, product feeds, ad and social links, then submit a temporary sitemap of the wrong-host URLs so Google recrawls them and sees the redirects; cleanup takes 60-90 days. (evidence: practitioner experience)
- [81:25](https://www.youtube.com/watch?v=eeec3mF8DLc&t=4885s) Shopify limitations: fixed URL structures, no server logs, past major updates that broke SEO customizations, and JavaScript redirects that can serve Googlebot different content. (evidence: practitioner experience)
- [84:26](https://www.youtube.com/watch?v=eeec3mF8DLc&t=5066s) Geo-IP based content is unreliable below state or metro level because mobile carriers assign IPs from regional pools hundreds of miles away; for national SEO, location-swapped versions risk being seen as duplicate. (evidence: practitioner experience)
- [87:31](https://www.youtube.com/watch?v=eeec3mF8DLc&t=5251s) Links only need to be in Google's link graph, not indexed; the host says even pages from penalized sites still pass value, and a typical press release yields about 500 referring domains. (evidence: controlled test)
- [92:34](https://www.youtube.com/watch?v=eeec3mF8DLc&t=5554s) AI assistants push more of the journey before the visit: users hear about a brand in ChatGPT and then search the brand in Google, so attribution shifts to branded search and direct. (evidence: opinion)
- [100:41](https://www.youtube.com/watch?v=eeec3mF8DLc&t=6041s) Pruning content is a coin flip (host: about 50% anecdotal benefit rate) and should be the last resort; first check whether 'underperforming' pages have indexation, canonical, internal link or link problems, and aim to get zero-traffic pages to at least one organic entry per month. (evidence: opinion)
- [109:49](https://www.youtube.com/watch?v=eeec3mF8DLc&t=6589s) Footer and global navigation links from a strong site are very powerful, but effect dilutes with many footer links (host saw little value by about 300); varying anchors per template type (category, product, article) gets more out of footers. (evidence: case study)
- [70:11](https://www.youtube.com/watch?v=eeec3mF8DLc&t=4211s) Lukewarm outreach works better than cold: send a prospect a screenshot of a concrete problem (e.g. a missing GBP on-site services setting or indexed add-to-cart URLs) and a fix, then offer an audit. (evidence: practitioner experience)
