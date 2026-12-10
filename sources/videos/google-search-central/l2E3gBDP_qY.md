---
id: l2E3gBDP_qY
kind: video
title: "How does CSS affect SEO?"
channel: "Google Search Central"
date: 2025-07-24
date_precision: exact
url: https://www.youtube.com/watch?v=l2E3gBDP_qY
---

# How does CSS affect SEO?

Google Search Central, published 2025-07-24. [Watch on YouTube](https://www.youtube.com/watch?v=l2E3gBDP_qY)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on CSS and SEO: stylesheet sizes, class names, !important, ::before/::after pseudo-elements, 100vh hero images in rendering screenshots, hidden text, CSS background images vs content images, and CSS-built tables. Core principle: content belongs in HTML, presentation in CSS. Upload date approximate (secondary coverage places it in 2025).

## Points

- [1:30](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=90s) Make CSS files crawlable; Google's guidelines require it because rendering depends on them. (evidence: official google)
- [9:10](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=550s) CSS class names have no SEO effect; they are styling hooks, not text content, and parsers that extract text drop attributes, so putting keywords in class names or custom tag names does nothing. (evidence: official google)
- [16:10](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=970s) Text added via CSS ::before/::after pseudo-elements is not part of the DOM (Splitt tested it live), so Google's rendering does not pick it up; decorative symbols are fine, but meaningful content (e.g. hashtag signs, headlines) must be in the HTML. (evidence: official google)
- [23:15](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1395s) Google's rendering uses viewport expansion; elements sized at 100vh keep growing, so URL Inspection screenshots may show only a giant hero image. This is likely not an indexing problem because the content is still in the DOM; judge with the rendered HTML, not the screenshot. (evidence: official google)
- [27:20](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1640s) Hiding text with same foreground and background colour is now rare; sites more often keep content in the DOM with display:none. (evidence: official google)
- [28:20](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1700s) Images loaded via CSS background are decoration, not content: they are not in the DOM as images, so image search and content understanding miss them. Content images belong in img or picture elements. (evidence: official google)
- [31:25](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=1885s) Stock photos are probably not indexed for your page because the original is already indexed elsewhere, though semantically they are still content. (evidence: official google)
- [34:30](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=2070s) Tabular data built from CSS layout rather than table elements is harder for Google to recognise as rows and columns, and may hurt screen readers. (evidence: official google)
- [7:05](https://www.youtube.com/watch?v=l2E3gBDP_qY&t=425s) Median stylesheet size was about 68-72 KB in 2022, largely from frameworks; the largest found was 78 MB, likely from inlined data such as images. (evidence: large study)
