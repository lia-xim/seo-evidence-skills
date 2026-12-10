---
id: DGxwPhOhsGI
kind: video
title: "Charles Tests \"Will Google Crawl It?\" on SEO Fight Club"
channel: "SEO Fight Club"
date: 2026-03-31
date_precision: exact
url: https://www.youtube.com/watch?v=DGxwPhOhsGI
---

# Charles Tests "Will Google Crawl It?" on SEO Fight Club

SEO Fight Club, published 2026-03-31. [Watch on YouTube](https://www.youtube.com/watch?v=DGxwPhOhsGI)

Own summary in our words. No transcript is published.

## Summary

Livestream that opens with a long promotion for the SEO Spring Training conference, then Charles Taylor presents a multi-step test of whether Google crawls unlinked and relative URLs that a Google Search Central Deep Dive slide said it can extract. Across two sites and about three months, unlinked URLs were never crawled. The Q&A covers update-triggered demotions, CTR manipulation, JavaScript frameworks, canonical misuse, title rewrites and on-page placement tests. Upload date is approximate; the conference was about one month away and tests ran from late January, so recording was likely March 2026.

## Points

- [18:20](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=1100s) In a test on two sites over roughly three months, plain-text (unlinked) URLs and relative URLs placed on regularly crawled pages were never crawled, despite a Google Search Central Deep Dive slide saying Google can extract such URLs. Pages with nothing but links did not get even their a-href links crawled. (evidence: controlled test)
- [23:22](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=1402s) After a blog post with AI text and a block of test URLs went live, Googlebot crawled its linked URLs within about a week, starting the same day; the panel suspects Google needs a topical, entity-bearing page before it processes links on it. (evidence: case study)
- [25:22](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=1522s) Testing lessons: plan tests with a peer, add controls (normal links next to test links), use unique URLs per test variant, document thoroughly, and beware of testing until the expected result appears (confirmation bias). (evidence: practitioner experience)
- [34:28](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=2068s) Statements on Google conference slides and in patents show capability, not necessarily production behaviour; they should be tested before being reported to clients as how Google works. (evidence: opinion)
- [33:27](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=2007s) An earlier panel test tried to rank a page using only entities surrounding a keyword (e.g. toppings for 'pizza') without the keyword itself, and it failed. (evidence: controlled test)
- [41:40](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=2500s) Heavy on-page edits in quick succession can cause a temporary ranking drop; the panel suggests waiting about 10 days and reverting if no recovery. They have not seen a systematic 90-day freeze after updates described in a patent, and Charles saw improvements within about 48 hours after significant changes. (evidence: practitioner experience)
- [57:57](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3477s) A test publishing a WordPress post with a million unique words showed the first words searchable within hours, words up to about 200,000 within two days, and nothing beyond that cut-off. (evidence: controlled test)
- [55:54](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3354s) In the panel's tests, placement of keywords, entities or links within the body (top vs bottom, first paragraph etc.) never showed a significant ranking effect, unlike placement in zones like H1/H2. Keyword-rich long pages still rank well. (evidence: controlled test)
- [1:16:14](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=4574s) Bolding a keyword gave a measurable boost in isolated test environments but too small to matter on live sites; tactics must be judged by effect size, not only by whether they work. (evidence: controlled test)
- [1:06:06](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3966s) Ted claims content that appears only after JavaScript rendering fails about 25% of the time when Google turns off rendered indexing, so JS frameworks like Next.js need server-side rendering, which is fragile when the responsible developer leaves. (evidence: opinion)
- [1:08:08](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=4088s) Canonicals that point non-duplicate pages (e.g. paginated pages 2+ or distinct pages instead of redirecting) to another URL teach Google that the site's canonicals are unreliable, and it may ignore them for many months. (evidence: practitioner experience)
- [1:11:12](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=4272s) Google typically rewrites titles and descriptions when they are not relevant to the main content, often because they are promotional (free shipping etc.); the fix is to be more relevant than what Google substitutes. (evidence: practitioner experience)
- [53:53](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3233s) Text-file sitemaps are supported by Google and are quicker to produce; Charles is testing whether TXT, XML or RSS sitemaps get fetched or processed faster, with no result yet. (evidence: practitioner experience)
- [1:03:01](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3781s) GSC crawl data and server logs do not match because GSC is sampled; Google shows too few results per query for robust statistical reverse engineering. (evidence: practitioner experience)
- [1:01:00](https://www.youtube.com/watch?v=DGxwPhOhsGI&t=3660s) More than two ad units per page mostly slow the page, since only the top one or two perform. (evidence: opinion)
