---
id: y-lyVyv800E
kind: video
title: "How fix technical SEO issues with AI (2026)"
channel: "Nathan Gotch"
date: 2026-08-25
date_precision: exact
url: https://www.youtube.com/watch?v=y-lyVyv800E
---

# How fix technical SEO issues with AI (2026)

Nathan Gotch, published 2026-08-25. [Watch on YouTube](https://www.youtube.com/watch?v=y-lyVyv800E)

Own summary in our words. No transcript is published.

## Summary

Gotch walks through a crawl-based technical audit (Screaming Frog with GA4, GSC, PageSpeed and Ahrefs data, plus Siteliner and his own Rankability crawler), annotating issues column by column in a sheet template. He then hands the annotated action list with a context column to Codex or Claude, which opened pull requests that fixed redirect-chain internal links and UTM-tagged internal links on his site. Part of his 2026 SEO masterclass series; heavy Rankability and book promotion. Upload date is approximate.

## Points

- [1:01](https://www.youtube.com/watch?v=y-lyVyv800E&t=61s) An audit crawl is only useful when page-level performance data (GA4 sessions and engagement, GSC clicks and impressions for 12 months, a Core Web Vitals sample, backlinks) is joined to it; crawl settings should be trimmed to what matters for the site size. (evidence: practitioner experience)
- [11:12](https://www.youtube.com/watch?v=y-lyVyv800E&t=672s) Scan the URL column first: app subdomains, per-incident status pages and similar utility URLs that are indexable pollute the index and should be set to noindex. (evidence: practitioner experience)
- [12:13](https://www.youtube.com/watch?v=y-lyVyv800E&t=733s) When a prompt names a brand, ChatGPT often fetches the brand's own site directly instead of searching, so an indexable, crawlable help center lets the brand control the answer about its own product. (evidence: case study)
- [15:15](https://www.youtube.com/watch?v=y-lyVyv800E&t=915s) Markdown copies of docs pages (as GitBook generates) are easier for AI agents to read than HTML; he keeps them but marked noindex so they do not compete in search. He claims JavaScript-rendered content is worst for AI. (evidence: opinion)
- [16:16](https://www.youtube.com/watch?v=y-lyVyv800E&t=976s) Dates in URLs are a problem for evergreen content you plan to update yearly, but appropriate for changelogs and other point-in-time records. (evidence: opinion)
- [18:16](https://www.youtube.com/watch?v=y-lyVyv800E&t=1096s) UTM parameters on internal links create crawlable parameter URLs and muddy attribution; UTMs belong on external links only. (evidence: practitioner experience)
- [20:18](https://www.youtube.com/watch?v=y-lyVyv800E&t=1218s) 301s that show up with many inlinks in a crawl usually mean internal links point to a non-preferred URL variant (e.g. a missing trailing slash in a site-wide contact link); fix the link, not just the redirect. (evidence: practitioner experience)
- [26:19](https://www.youtube.com/watch?v=y-lyVyv800E&t=1579s) Duplicate H1s across pages hint at consolidation candidates, and the first H2 is the third most important on-page element after title and H1; generic H2s like 'Share this article' should be made descriptive. (evidence: opinion)
- [28:21](https://www.youtube.com/watch?v=y-lyVyv800E&t=1701s) His template flags pages under 200 words and he investigates anything under 400, plus Flesch scores under 70, as signals to look at, not automatic problems (contact pages need few words). (evidence: opinion)
- [30:22](https://www.youtube.com/watch?v=y-lyVyv800E&t=1822s) Pages more than three clicks deep or with fewer than six internal inlinks get flagged; few inlinks can also mean the topic lacks supporting pages, not just missing links. (evidence: opinion)
- [31:23](https://www.youtube.com/watch?v=y-lyVyv800E&t=1883s) Audits also expose tracking defects, e.g. GA4 reporting zero sessions on the home page; do not act on low-traffic pages that are new. (evidence: practitioner experience)
- [35:26](https://www.youtube.com/watch?v=y-lyVyv800E&t=2126s) Position is the main driver of CTR; title, description and schema tweaks matter less than ranking higher. (evidence: opinion)
- [36:26](https://www.youtube.com/watch?v=y-lyVyv800E&t=2186s) He targets 75 to 90% of a site's pages having at least one external backlink; underperforming sites often have 90 to 95% of pages without any. (evidence: practitioner experience)
- [3:03](https://www.youtube.com/watch?v=y-lyVyv800E&t=183s) Googlebot fetch size: he keeps page size in the crawl because Google 'recently confirmed' it. Checked: Google docs and the March 2026 Search Central post say Googlebot fetches only the first 2MB of an HTML file; it is a fetch cut-off, not a ranking factor. (evidence: official google)
- [41:30](https://www.youtube.com/watch?v=y-lyVyv800E&t=2490s) Feeding the annotated audit (issue, URLs, plus a context column explaining the suspected problem) to Codex or Claude with repo access produced working PRs in about 19 minutes; agents are strong on technical fixes and weaker on content. (evidence: case study)
