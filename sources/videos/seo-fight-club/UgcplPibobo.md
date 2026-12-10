---
id: UgcplPibobo
kind: video
title: "Charles has SEO problems & SEO Q & A SEO Fight Club (Tuesdays, 1pm EST / 10AM PST )"
channel: "SEO Fight Club"
date: 2026-03-24
date_precision: exact
url: https://www.youtube.com/watch?v=UgcplPibobo
---

# Charles has SEO problems & SEO Q & A SEO Fight Club (Tuesdays, 1pm EST / 10AM PST )

SEO Fight Club, published 2026-03-24. [Watch on YouTube](https://www.youtube.com/watch?v=UgcplPibobo)

Own summary in our words. No transcript is published.

## Summary

Charles walks through a technical audit case where crawlable blog search pages with pagination chained into canonicals pointing to a redirecting URL (trailing slash mismatch), a Spanish version canonicalising to the US version, and a final canonical back to the blog home, and the panel debates the cleanup order. A Q&A follows on entity trust signals, relevance versus authority in links, homepage-versus-subpage cannibalization, search pages as navigation and double slashes after a server move. Upload date is approximate (Apify); the content gives no firm recording date.

## Points

- [3:14](https://www.youtube.com/watch?v=UgcplPibobo&t=194s) Technical SEO failures are usually many small stacked bugs (canonicals, internal links, redirects, JS) rather than one; fixing only some leaves hidden bugs behind others and makes diagnosis impossible. (evidence: practitioner experience)
- [13:20](https://www.youtube.com/watch?v=UgcplPibobo&t=800s) Crawler warnings like missing titles or overlong meta descriptions are often symptoms of a deeper template, soft-404 or CMS problem rather than the issue itself. (evidence: practitioner experience)
- [28:32](https://www.youtube.com/watch?v=UgcplPibobo&t=1712s) Broken or redirecting links in the global header and footer flood a crawl with repeated errors, so the full crawl report becomes nearly useless until they are fixed. (evidence: practitioner experience)
- [19:21](https://www.youtube.com/watch?v=UgcplPibobo&t=1161s) A canonical that points to a URL which 301-redirects (here a trailing-slash typo) and then canonicals elsewhere makes Google stop trusting the site's canonicals; Google crawled all variants anyway, multiplying crawl load. (evidence: case study)
- [18:21](https://www.youtube.com/watch?v=UgcplPibobo&t=1101s) A Spanish-language section canonicalising to the English US version is a mistake; language versions should not canonical to another language. (evidence: practitioner experience)
- [20:22](https://www.youtube.com/watch?v=UgcplPibobo&t=1222s) Google treats /fish and /fish/ as different URLs; only at the bare domain root are the slash and non-slash forms the same. Pick one form and be consistent. (evidence: official google)
- [25:30](https://www.youtube.com/watch?v=UgcplPibobo&t=1530s) Cleanup order for a canonical/redirect mess: agree the target URL form, point all canonicals there, fix the redirect, let Google recrawl about one week (max two), then 301 the bad URLs; if search pages should go, remove internal links and only then consider the removal tool. (evidence: practitioner experience)
- [27:31](https://www.youtube.com/watch?v=UgcplPibobo&t=1651s) To remove a whole subdomain via Search Console, verify the subdomain as its own property and remove there rather than from the parent domain property; the speaker distrusts the tool for large section removals. (evidence: practitioner experience)
- [30:33](https://www.youtube.com/watch?v=UgcplPibobo&t=1833s) Before fixing URL problems, check what the fix could cost: bad URLs may hold backlinks, and the broken setup may have been a patch for another issue. Choose the URL form that has the most and best backlinks. (evidence: practitioner experience)
- [35:35](https://www.youtube.com/watch?v=UgcplPibobo&t=2135s) Many sites redirect HTTP non-www to HTTPS www in two hops although one hop is possible; older setups also need checks for m. subdomains. (evidence: practitioner experience)
- [36:35](https://www.youtube.com/watch?v=UgcplPibobo&t=2195s) Several owned domains all resolving with the same content plus relative URLs in navigation let Google discover and index the whole site on each domain. (evidence: case study)
- [39:35](https://www.youtube.com/watch?v=UgcplPibobo&t=2375s) Paginated archives whose 'next' link never disappears create endless empty pages that then get redirected; the fix is in code: render no next link when there are no more items. (evidence: practitioner experience)
- [6:17](https://www.youtube.com/watch?v=UgcplPibobo&t=377s) Structured data only has to be good enough that Google uses it, e.g. review stars actually appear on some pages; schema warnings are worth fixing when competitors are clean. (evidence: opinion)
- [50:42](https://www.youtube.com/watch?v=UgcplPibobo&t=3042s) Signs an entity is trusted: a Wikidata item, a Knowledge Graph entry, appearing in Google's brand lists, and AI assistants recognising it as a brand in its category. (evidence: opinion)
- [53:44](https://www.youtube.com/watch?v=UgcplPibobo&t=3224s) Topical relevance often beats raw authority: a test site with a high-authority but off-topic link kept indexation problems, while on-topic pages linked from the same domain indexed and ranked. (evidence: case study)
- [58:48](https://www.youtube.com/watch?v=UgcplPibobo&t=3528s) When the homepage ranks for a term meant for a subpage, the usual cause is neglected leaf pages; strengthen the target page's on-page tuning and links until it wins rather than de-optimising a homepage that already ranks. (evidence: practitioner experience)
- [1:01:51](https://www.youtube.com/watch?v=UgcplPibobo&t=3711s) Search result pages are not always bad in the index; at very large catalogue scale (Amazon-like) search effectively is the navigation. A '?' in URLs usually signals search, facets or tracking. (evidence: opinion)
- [1:03:55](https://www.youtube.com/watch?v=UgcplPibobo&t=3835s) Double slashes appearing weeks after a server move usually come from changed server configuration, e.g. rewrite rules translated from Apache to Nginx or duplicated. (evidence: practitioner experience)
