---
id: XgkhNF1gDKA
kind: video
title: "Lazy loading demystified"
channel: "Google Search Central"
date: 2025-08-21
date_precision: exact
url: https://www.youtube.com/watch?v=XgkhNF1gDKA
---

# Lazy loading demystified

Google Search Central, published 2025-08-21. [Watch on YouTube](https://www.youtube.com/watch?v=XgkhNF1gDKA)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on lazy loading: native loading=lazy for images and iframes is safe for indexing, lazy loading above-the-fold or hero images delays LCP, custom JavaScript libraries that keep the image URL in a custom data attribute can block image indexing, and the URL Inspection tool's rendered HTML is the way to check. Also covers infinite scroll, video posters, consent-gated embeds and CSS for decorative images. Upload date is approximate.

## Points

- [6:07](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=367s) Do not lazy load images that are visible on load (hero images): loading=lazy stops the browser's early resource scanner from fetching them, which delays Largest Contentful Paint and can cause layout shifts if width and height are missing. (evidence: official google)
- [10:09](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=609s) Lazy loading mainly affects Core Web Vitals, which feed into ranking only as a tiny factor in most cases. Native loading=lazy keeps the image URL in src and has little indexing impact. (evidence: official google)
- [10:09](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=609s) Custom lazy-loading libraries that keep the image URL in a custom attribute (e.g. data-src) instead of src can stop Google from picking up the image if the script fails, hurting image indexing. The same risk applies to lazily loaded text such as comments or API content. (evidence: official google)
- [14:15](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=855s) To check lazy loading, use URL Inspection in Search Console and read the rendered HTML (not the screenshot): image URLs should be in src attributes and lazily loaded content should be present. Missing image-search visibility at scale is another signal. (evidence: official google)
- [16:17](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=977s) Infinite scroll differs from lazy loading because it adds new content rather than deferring parts of one page; it should reflect the user's position in the URL so a return visit does not lose the place. (evidence: official google)
- [20:20](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=1220s) Purely decorative images (icons, custom bullets) belong in CSS; CSS background images are not necessarily indexed, so meaningful content images must be real img elements. (evidence: official google)
