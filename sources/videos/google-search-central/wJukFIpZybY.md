---
id: wJukFIpZybY
kind: video
title: "PDFs in Search: Indexing, AI & Pitfalls"
channel: "Google Search Central"
date: 2026-10-13
date_precision: exact
url: https://www.youtube.com/watch?v=wJukFIpZybY
---

# PDFs in Search: Indexing, AI & Pitfalls

Google Search Central, published 2026-10-13. [Watch on YouTube](https://www.youtube.com/watch?v=wJukFIpZybY)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (2026, follows the Markdown episode) on PDFs: Google converts PDFs to HTML in indexing so they rank and can appear in AI Overviews and AI Mode like pages, links inside PDFs work, embedded images probably are not processed for image search, rasterized or scanned pages lose text, identical PDF copies make canonicalization hard, and PDFs are recrawled rarely so changes should get a new URL. Martin says he does not know the PDF size limit, although Google's Googlebot docs list 64 MB for PDFs since early 2026.

## Points

- [3:11](https://www.youtube.com/watch?v=wJukFIpZybY&t=191s) In indexing, Google runs PDFs (and other formats such as RTF, Word, Excel) through a converter that produces HTML; after that the PDF is indexed and ranked like any HTML page, links in it are followed, and it can appear in AI Overviews and AI Mode. (evidence: official google)
- [5:13](https://www.youtube.com/watch?v=wJukFIpZybY&t=313s) Images embedded inside a PDF probably are not processed for image search because they have no own URL; Martin flags this as his current understanding. (evidence: official google)
- [6:15](https://www.youtube.com/watch?v=wJukFIpZybY&t=375s) Martin says he does not know the PDF fetch limit and that Google avoids documenting such limits because they change. Checked: Google's Googlebot documentation and March 2026 crawler blog post state 2 MB per URL for HTML and text files and 64 MB for PDFs. (evidence: official google)
- [8:17](https://www.youtube.com/watch?v=wJukFIpZybY&t=497s) Publishing PDFs is fine when the content warrants it (forms, print-specific layouts, long formatted documents, restaurant menus); a PDF menu is better than no menu, but an HTML version is easier on mobile and preferred where feasible. (evidence: official google)
- [11:25](https://www.youtube.com/watch?v=wJukFIpZybY&t=685s) Rasterized or scanned PDF pages contain no text Google can reliably read (OCR cannot be relied on). Test by selecting all text in the PDF and pasting it into a text editor. (evidence: official google)
- [14:30](https://www.youtube.com/watch?v=wJukFIpZybY&t=870s) Copied PDFs are byte-identical to the original, which makes canonicalization hard. A rel=canonical HTTP header on the PDF response and a normal link to the home page near the top of the PDF help; fill in author, description and source in PDF metadata. (evidence: official google)
- [16:31](https://www.youtube.com/watch?v=wJukFIpZybY&t=991s) Google recrawls PDFs rarely, like images, because it assumes they seldom change. To get an updated PDF picked up, publish it under a new file name and link to it; set HTTP caching to match how often it changes. (evidence: official google)
- [18:33](https://www.youtube.com/watch?v=wJukFIpZybY&t=1113s) Auto-generated PDF versions of HTML pages (print-as-PDF features) can be indexed, compete with the HTML page and fall out of sync because PDFs are refreshed less often. Fresh or dynamic content should not be indexable as PDF. (evidence: official google)
- [0:11](https://www.youtube.com/watch?v=wJukFIpZybY&t=11s) Saving llms.txt content as a PDF makes no sense; both Googlers reject the idea. (evidence: official google)
