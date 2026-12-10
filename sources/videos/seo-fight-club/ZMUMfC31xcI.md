---
id: ZMUMfC31xcI
kind: video
title: "SEO Fight Club AI Crawlers & eCommerce SEO: LLM Text Files, Log File Analysis, And Indexing Secrets"
channel: "SEO Fight Club"
date: 2025-06-03
date_precision: exact
url: https://www.youtube.com/watch?v=ZMUMfC31xcI
---

# SEO Fight Club AI Crawlers & eCommerce SEO: LLM Text Files, Log File Analysis, And Indexing Secrets

SEO Fight Club, published 2025-06-03. [Watch on YouTube](https://www.youtube.com/watch?v=ZMUMfC31xcI)

Own summary in our words. No transcript is published.

## Summary

After a long off-topic chat about moving community groups off Microsoft Teams, Charles Taylor presents a one-month log test: he published an llms.txt with a rel=alternate link on a small affiliate site and found that no AI crawler requested the file, Googlebot did not either, and only Bingbot fetched it regularly. Q&A covers configuring log analyzers for AI and SEO-tool bots, 304 responses, paid indexers, brand in product titles, crawl stats, crawl basics for new sites and age gates. Upload date is approximate; the Skype shutdown and a 16 May indexing drop date the recording to roughly late May or June 2025.

## Points

- [0:23:16](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=1396s) Small test: an llms.txt linked via rel=alternate on the homepage of a small affiliate site got no requests from ChatGPT, Perplexity or Claude crawlers in about a month, although ChatGPT's bot crawled the site regularly and Perplexity occasionally. Googlebot never fetched it; Bingbot found it within days and returned about weekly. (evidence: controlled test)
- [0:33:30](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=2010s) Panel retells that very few sites (about 1 percent of a large top-sites list, per Majestic) had an llms.txt at the time, and that no major AI provider had committed to using it. (evidence: large study)
- [0:21:13](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=1273s) Screaming Frog's Log File Analyser only tracks a few search bots by default; you can add custom user agents for AI crawlers (GPTBot, ClaudeBot, PerplexityBot variants) and SEO tool crawlers, but it slows down on large logs. (evidence: practitioner experience)
- [0:22:15](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=1335s) Logging Open Graph consumer bots (social link preview fetchers) shows how often pages are shared on social platforms; logging SEO-tool bots shows who crawls the site for competitive data. (evidence: opinion)
- [0:24:16](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=1456s) Requests with a Googlebot user agent can be fake; verify by IP or reverse DNS before trusting log data. (evidence: practitioner experience)
- [0:25:16](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=1516s) Bingbot routinely probes several common sitemap URL variants on sites whether or not they exist, producing 404s in logs. (evidence: practitioner experience)
- [0:46:35](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=2795s) Returning 304 Not Modified from an edge cache for unchanged pages is fine and saves crawler resources; it is a problem only if pages changed but the server still answers 304. (evidence: practitioner experience)
- [0:48:37](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=2917s) In the speaker's ongoing test of paid indexers, about half produced no crawler visit at all; price did not predict quality; submitting the same URLs to three working indexers at once did not raise the indexing rate over one; most indexers trigger one Google crawl and no return visits. (evidence: controlled test)
- [0:55:43](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=3343s) On one test, indexing rates dropped from about 90 to about 70 percent after 16 May (2025) without changes, so indexer or indexing tests can be confounded by Google-side changes and core updates. (evidence: case study)
- [0:58:43](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=3523s) Google now asks merchants to include the brand in product titles in Merchant Center feeds; feeds power free product listings and carousels, not only ads, so every shop should maintain one. Non-branded products are often easier SEO wins. (evidence: practitioner experience)
- [1:01:44](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=3704s) Log retention of 30 days is often too short to find when a crawl problem started; large sites produce gigabytes of logs per day, so retention must be budgeted. (evidence: practitioner experience)
- [1:02:45](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=3765s) There is no target ratio of smartphone vs desktop crawler requests in GSC crawl stats; it depends on content. Very low or zero smartphone crawling suggests a mobile problem. (evidence: opinion)
- [1:07:49](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=4069s) For a new small site's crawl rate: remove validation and JavaScript errors, fix infinite crawl spaces and duplicate URL variants (http/https, www, slash, parameters), clean up 404s and unexpected redirects, and update pages regularly so Google has a reason to return. (evidence: practitioner experience)
- [1:12:54](https://www.youtube.com/watch?v=ZMUMfC31xcI&t=4374s) Age gates or other overlays implemented in JavaScript can hide content from Googlebot (URL inspection shows only the gate); speaker says any interstitial overlay seems to disturb crawling, even when it does not cover content. (evidence: practitioner experience)
