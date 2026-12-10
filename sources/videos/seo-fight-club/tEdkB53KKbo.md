---
id: tEdkB53KKbo
kind: video
title: "SEO Fight Club - Episode 261: Tracking of Non-Link URLs, Negative SEO, and Crawl Budget Optimization"
channel: "SEO Fight Club"
date: 2024-10-08
date_precision: exact
url: https://www.youtube.com/watch?v=tEdkB53KKbo
---

# SEO Fight Club - Episode 261: Tracking of Non-Link URLs, Negative SEO, and Crawl Budget Optimization

SEO Fight Club, published 2024-10-08. [Watch on YouTube](https://www.youtube.com/watch?v=tEdkB53KKbo)

Own summary in our words. No transcript is published.

## Summary

Charles shows log-file evidence that Googlebot kept hitting a long-retired sitemap URL many times a day because a 2009 article quoted it as plain text, and Search Console listed that article as referring page. Ted tells how small 'slowloris' denial-of-service attacks caused 500 errors to Googlebot and cost an e-commerce site organic revenue around Black Friday. Q&A covers slower press-release link impact, homepage outranking the target page, select-option footer menus, redirecting bought domains, expired domains, estimating SEO timelines and agency stress. Recorded around Oct 2024 (Q4 run-up, 2024 calendars, OpenAI 'about 150 billion'); upload date approximate.

## Points

- [0:04:03](https://www.youtube.com/watch?v=tEdkB53KKbo&t=243s) A URL that appears only as plain text (not a link) on a regularly crawled page can be used by Google for discovery: Charles saw Googlebot request an old sitemap URL dozens of times a day for years, and URL Inspection listed the unlinked 2009 article and its syndicated copies as referring pages. (evidence: official google)
- [0:07:04](https://www.youtube.com/watch?v=tEdkB53KKbo&t=424s) Whether unlinked URL mentions also pass ranking value is untested; Charles and Lee float a non-linked PR citation to a money page as acceptable, and Ted says Google parses URLs out of text because links can be lost when it converts documents to HTML. (evidence: speculation)
- [0:06:03](https://www.youtube.com/watch?v=tEdkB53KKbo&t=363s) Keep 301 redirects for as long as live external references point to the old URL; Google remembers old URLs for a very long time and keeps requesting them, which on small sites wastes crawl budget. (evidence: practitioner experience)
- [0:11:10](https://www.youtube.com/watch?v=tEdkB53KKbo&t=670s) Script-relative references in page code (not links) can also trigger Googlebot requests and 404s, so unexplained 404 hits may come from paths inside JavaScript. (evidence: practitioner experience)
- [0:14:15](https://www.youtube.com/watch?v=tEdkB53KKbo&t=855s) Ted claims nofollow links still help sites rank in tests and that he accepts them freely; the panel thinks Google had to stop treating nofollow strictly because widespread nofollowing and PageRank sculpting would starve the link graph. (evidence: practitioner experience)
- [0:21:22](https://www.youtube.com/watch?v=tEdkB53KKbo&t=1282s) Ted's e-commerce case: repeated small 'slowloris' denial-of-service attacks exhausted the web server's connection pool, Googlebot received 500 errors, and each attack was followed by near-zero organic sales; overlaying attack dates with organic revenue revealed it. A hardware security appliance that blocked attacks within milliseconds fixed it. (evidence: case study)
- [0:28:34](https://www.youtube.com/watch?v=tEdkB53KKbo&t=1714s) Ted says 500s used to drop pages from results for about two weeks; now Google retries within hours but he sees pages rank about four to five positions lower for roughly two weeks after a 5xx episode. Charles adds Google throttled crawling of his whole server during a burst of 500s and recovered within about an hour after. (evidence: practitioner experience)
- [0:33:37](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2017s) Lee: a site on a healthy trajectory declined after the client deleted over a thousand discontinued product pages, leaving them as 404s; he believes enough accumulated technical errors make Google pull back the whole site. (evidence: case study)
- [0:36:40](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2200s) Since summer 2024 the panel saw press releases and other links take longer to show effect, about six to twelve weeks (Mads says six to eight), with smaller impact; possible causes named are slower crawling, slower link graph updates or a lower link weight. (evidence: practitioner experience)
- [0:20:21](https://www.youtube.com/watch?v=tEdkB53KKbo&t=1221s) Online retailers should not make big SEO changes in Q4: Google often adds volatility then, and changes may only take effect after the Christmas shipping cutoff. (evidence: opinion)
- [0:41:47](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2507s) A homepage outranking the intended page usually reflects priorities: homepages get most backlinks and attention, then categories, then products, so homepage cannibalizes categories and categories cannibalize products. Tune the deeper pages well enough that a single homepage mention cannot win. (evidence: practitioner experience)
- [0:45:48](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2748s) In the local pack, Google shows whatever URL is set in the Google Business Profile, usually the homepage; a blog post about a service can make the profile rank for that service, which then shows the homepage. (evidence: practitioner experience)
- [0:46:48](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2808s) Pages can be watered down by too many irrelevant internal links (e.g. auto-generated 'learn more' links in WordPress); cleaning internal links so a page receives fewer but relevant links made it rank much better. Self-inflicted external links (a press release linking the homepage with a service anchor) can also make the homepage outrank the service page. (evidence: practitioner experience)
- [0:48:50](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2930s) A select element whose option values hold URLs is not a crawlable navigation menu: Googlebot does not interact with forms, at most it may pick the URLs up like plain-text citations, and Ted says value attributes do not count as indexed text. (evidence: practitioner experience)
- [0:51:56](https://www.youtube.com/watch?v=tEdkB53KKbo&t=3116s) If AI assistants replaced search, the most resilient assets are owned data, content people love or exclusive UGC; Lee adds that to be named by an AI assistant you must find out which sources it draws from and appear there. (evidence: opinion)
- [1:00:07](https://www.youtube.com/watch?v=tEdkB53KKbo&t=3607s) Redirecting a whole bought domain to the homepage risks being treated as a soft 404 so its backlinks pass nothing; better redirect the old domain's important URLs one-to-one to matching inner pages, or at least send the whole domain to a relevant inner page. (evidence: practitioner experience)
- [1:03:12](https://www.youtube.com/watch?v=tEdkB53KKbo&t=3792s) Document links (PDFs on Google Sites, cloud-hosted files) can help for low-competition long-tail local terms but cannot close the gap in very competitive niches such as payday loans; judge any tactic on whether it is worth the effort, not just whether it works. (evidence: opinion)
- [1:10:23](https://www.youtube.com/watch?v=tEdkB53KKbo&t=4223s) Ted estimates partial or exact match domains give a 5-15% advantage, but warns Google could reverse it (the leak showed data that could act as such a lever) and that branded domains are easier to sell; avoid buying domains of defunct companies because creditors may claim them. (evidence: opinion)
- [1:29:38](https://www.youtube.com/watch?v=tEdkB53KKbo&t=5378s) When estimating SEO timelines, first check for technical issues (Ted uses volatility/'time sharing' signs where a site is not present in all searches for its keywords); never promise results within one billing cycle and name Google, client cooperation and platform choices as factors outside your control. (evidence: practitioner experience)
- [1:37:46](https://www.youtube.com/watch?v=tEdkB53KKbo&t=5866s) When a tactic produces little or no movement, you have probably solved the wrong problem: check basics like a noindex tag, crawl blocks or HTTP/HTTPS duplicates before buying more links, PR or other tricks. (evidence: practitioner experience)
- [1:42:50](https://www.youtube.com/watch?v=tEdkB53KKbo&t=6170s) SEO value beyond rankings (lower ad costs, brand-search positioning, finding site errors) should be communicated from the start; in-house SEOs plan over years while agencies work in billing cycles against competitors with long head starts. (evidence: opinion)
