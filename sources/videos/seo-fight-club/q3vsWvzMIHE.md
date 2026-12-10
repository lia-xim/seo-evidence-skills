---
id: q3vsWvzMIHE
kind: video
title: "SEO Fight Club - Google Other Crawler, Link Crawling, Schema Markup Testing, SEO Prompt Engineering"
channel: "SEO Fight Club"
date: 2025-06-24
date_precision: exact
url: https://www.youtube.com/watch?v=q3vsWvzMIHE
---

# SEO Fight Club - Google Other Crawler, Link Crawling, Schema Markup Testing, SEO Prompt Engineering

SEO Fight Club, published 2025-06-24. [Watch on YouTube](https://www.youtube.com/watch?v=q3vsWvzMIHE)

Own summary in our words. No transcript is published.

## Summary

Episode built around Charles Taylor's single-page crawl test: links to non-existent URLs placed in canonical, hreflang, rel alternate, Open Graph and schema fields (sameAs, mentions, mainEntity) plus a body link. Googlebot fetched only some hreflang targets and the body link, while GoogleOther fetched almost everything. Also covers testing pitfalls, Ted's micro-prompt approach to LLMs, YouTube SEO, Wix .htaccess limits and how Googlebot's JavaScript engine fast-forwards timers. Upload date approximate; content mentions Google now requiring rendering for SERPs, so likely 2025.

## Points

- [14:18](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=858s) In a one-page test, Googlebot requested only 3 of 5 hreflang targets and a plain body link, not canonical, rel alternate, Open Graph or schema URLs; a separate Google crawler (GoogleOther) requested nearly all of them. Bing, Yahoo and DuckDuckGo did not crawl at all. (evidence: controlled test)
- [20:26](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=1226s) Screaming Frog Log File Analyser's default Googlebot profile does not include GoogleOther, and likely misses other Google crawlers too, so default log reports can undercount Google activity. (evidence: practitioner experience)
- [23:30](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=1410s) GoogleOther is Google's generic crawler for product teams, for example one-off crawls for internal research and development; hosts speculate repeated GoogleOther visits mean the site sits in an internal test or spam training set. (evidence: official google)
- [9:10](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=550s) Google followed a mistyped canonical URL and requested it, producing a 404 in the logs, which shows canonical targets can be fetched. (evidence: practitioner experience)
- [21:27](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=1287s) SEO tests run once on reused test domains mislead: the tester nearly reported wrong conclusions, and suspects heavily used test domains get crawled differently than normal sites. (evidence: opinion)
- [29:37](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=1777s) Long model thinking time signals that a prompt left out decisions; small, specific prompts with example outputs and fixed labels run faster and give more consistent results, even on cheaper API models. (evidence: opinion)
- [38:46](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=2326s) On YouTube only a minority of views (speaker guesses about 30%) come from keyword search, most from personalised feeds driven by engagement; a single video can also rank in Google search before a channel grows. (evidence: practitioner experience)
- [47:54](https://www.youtube.com/watch?v=q3vsWvzMIHE&t=2874s) Googlebot's rendering engine skips pointless loops and fast-forwards JavaScript timers, so delaying content with intervals does not keep it from Googlebot. (evidence: practitioner experience)
