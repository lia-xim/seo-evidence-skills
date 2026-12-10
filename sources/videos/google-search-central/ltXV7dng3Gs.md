---
id: ltXV7dng3Gs
kind: video
title: "Source HTML vs. Rendered HTML"
channel: "Google Search Central"
date: 2022-07-06
date_precision: exact
url: https://www.youtube.com/watch?v=ltXV7dng3Gs
---

# Source HTML vs. Rendered HTML

Google Search Central, published 2022-07-06. [Watch on YouTube](https://www.youtube.com/watch?v=ltXV7dng3Gs)

Own summary in our words. No transcript is published.

## Summary

Explainer on the difference between source HTML sent by the server, the DOM built by the browser, and rendered HTML as a snapshot of the DOM, plus which tools show each. Recommends Search Console's URL Inspection tool to see the rendered HTML Google uses for indexing. Upload date approximate.

## Points

- [2:05](https://www.youtube.com/watch?v=ltXV7dng3Gs&t=125s) Source HTML (what the server sends, seen in View Source or the Network tab) differs from rendered HTML, which is a snapshot of the DOM after JavaScript has added, changed or removed elements. (evidence: official google)
- [4:05](https://www.youtube.com/watch?v=ltXV7dng3Gs&t=245s) The DOM can differ at any moment depending on user interaction; content added only after a click is not in the rendered snapshot unless the click happened. (evidence: official google)
- [7:05](https://www.youtube.com/watch?v=ltXV7dng3Gs&t=425s) To see the rendered HTML that Google Search uses for indexing, use the URL Inspection tool in Search Console; browser console tricks to serialise the DOM fail on complex pages (shadow DOM, cross-origin iframes). (evidence: official google)
