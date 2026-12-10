---
id: WcNTOKdh8Ss
kind: video
title: "Internationalization & hreflang | Search Off the Record"
channel: "Google Search Central"
date: 2024-07-25
date_precision: exact
url: https://www.youtube.com/watch?v=WcNTOKdh8Ss
---

# Internationalization & hreflang | Search Off the Record

Google Search Central, published 2024-07-25. [Watch on YouTube](https://www.youtube.com/watch?v=WcNTOKdh8Ss)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (upload date approximate, likely 2024) on international sites and hreflang. Gary Illyes explains that ccTLD boosts are fading because many ccTLDs are used generically, language demotion/country promotion works at page level, the HTML lang attribute is ignored, hreflang in HTML or headers may be picked up faster than in sitemaps, near-identical regional variants fold into one canonical cluster that Search Console shows as not indexed, and Google offers no hreflang validator. Several statements are from memory and partly differ from current docs (self-reference requirement, method equivalence).

## Points

- [5:04](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=304s) Subdirectories versus subdomains make no difference for search; a ccTLD still gives a slight boost for users in that country via 'language demotion, country promotion', but Gary expects this benefit to fade because ccTLDs such as .co or .ai are widely used generically and no longer reliably indicate a target country. (evidence: official google)
- [9:05](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=545s) Country promotion can apply at page or section level, not only site level: a global site can have specific pages promoted in one country based on content on the page. Pages in a language other than the searcher's interface language are demoted unless the query implies otherwise; personalization from recent searches can also change which language version shows. (evidence: official google)
- [12:08](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=728s) Google ignores the HTML lang attribute because CMSs often set it wrongly by default; hreflang is trusted more because deploying it takes deliberate effort. Gary would prefer Google to learn language alternates automatically and says it could already detect equivalent language versions about ten years earlier. (evidence: official google)
- [19:16](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=1156s) hreflang can be in HTML, HTTP headers or sitemaps; Gary says HTML or headers can be picked up faster because sitemaps go through a separate feeds pipeline not tied to page crawling, while sitemaps suit very large sites where HTML blocks add serving weight. (evidence: official google)
- [22:19](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=1339s) Gary does not remember why Google requires a self-referencing hreflang and thinks it would probably work without it, though self-references make clusters easier to copy across pages. (evidence: official google)
- [24:20](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=1460s) Near-identical regional variants (e.g. German pages for Germany and Switzerland differing only in VAT, price and currency) are clustered as duplicates; one becomes canonical and the others become alternates that Google can swap into results for matching users. Search Console only reports canonicals, so alternates appear not indexed and can flip as canonicals change. (evidence: official google)
- [29:30](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=1770s) Google provides no hreflang validator (an old report was removed for low use); Gary points to third-party tools listed in Google's documentation such as Aleyda Solis's generator and Merkle's testing tool. (evidence: official google)
- [31:31](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=1891s) x-default marks a fallback page for users whose language is not supported; it can be a separate page such as a country selector and need not be a language version. Set up the full language cluster and add x-default as an extra entry, even if it points to a URL already in the cluster. (evidence: official google)
