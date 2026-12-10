---
id: jLFBBbLzt5Q
kind: video
title: "AI Crawling: JavaScript, Logfiles, Server Performance + mehr [Search Camp 440]"
channel: "Bloofusion"
date: 2026-05-11
date_precision: exact
url: https://www.youtube.com/watch?v=jLFBBbLzt5Q
---

# AI Crawling: JavaScript, Logfiles, Server Performance + mehr [Search Camp 440]

Bloofusion, published 2026-05-11. [Watch on YouTube](https://www.youtube.com/watch?v=jLFBBbLzt5Q)

Own summary in our words. No transcript is published.

## Summary

Interview (around May/June 2026) with technical SEO Juliane Bettinger on AI crawler access: unintended server-side blocking by hosts/CDNs, robots.txt, Bing's noarchive handling, JavaScript content, server load from AI bots, and server log analysis as the main way to quantify LLM interest in URLs. Includes a client case where artist pages were hit by training bots but never by answer-time crawlers.

## Points

- [2:01](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=121s) Many small and mid-sized sites block AI bots unknowingly at server level (hoster, CDN, firewall), often via 403s or artificial rate limiting from the very first request, independent of robots.txt. (evidence: practitioner experience)
- [4:01](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=241s) robots.txt blocking of AI bots is not retroactive: a site can still appear in AI answers through training data and references from other domains. Some agents and Perplexity fetches ignore robots.txt by using normal browser user agents. (evidence: practitioner experience)
- [6:03](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=363s) A legacy noarchive meta robots tag makes Bing exclude the page from Copilot answers and training; Bing Webmaster Tools flags it as a recommendation. (evidence: official google)
- [6:55](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=415s) AI grounding bots mostly extract raw HTML text without rendering JavaScript; even when ChatGPT gets URLs from the Bing index, it re-fetches the page itself, so JS-only content stays invisible. Conversely, JS can hide sensitive content from LLMs. (evidence: practitioner experience)
- [7:03](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=423s) Critical content loaded via JavaScript is rare on small and mid-sized CMS sites (mostly widgets) but more common on large interactive platforms. (evidence: practitioner experience)
- [12:08](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=728s) Bursty AI bot crawling has caused downtimes and response times up to 20 seconds on several shared-hosting projects in the past year despite good Core Web Vitals; GSC crawl stats lag about three days, so TTFB monitoring is needed for short-term detection. (evidence: practitioner experience)
- [18:09](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=1089s) Server logs are currently the main way to quantify LLM interest: user agents separate training bots from answer-time fetchers, so URL and directory hit counts show which topics are pulled for prompts (not the prompts themselves, nor whether the page was finally cited). (evidence: practitioner experience)
- [20:11](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=1211s) Prompts behind frequently fetched URLs can be approximated by pairing those URLs with their GSC long-tail queries or by generating journey-based prompts with an AI agent from the page content. (evidence: practitioner experience)
- [22:11](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=1331s) Bing Webmaster Tools' AI performance report covered only about 10% of the URLs that server logs showed being fetched by ChatGPT, reflecting Copilot's smaller and different (more B2B) audience. (evidence: case study)
- [24:12](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=1452s) In a concert promoter case, artist pages were frequently scraped by training bots but never by answer-time crawlers, suggesting that content type is irrelevant for AI visibility (models answer from internal knowledge). (evidence: case study)
- [26:14](https://www.youtube.com/watch?v=jLFBBbLzt5Q&t=1574s) Guest expects AI crawling to stay; blocking by default is not the answer, rate-limiting training bots may be. Cloudflare's content signals for training opt-out have not caught on in practice; Google controls to opt out of AI Overviews while staying indexed were said to be coming. (evidence: opinion)
