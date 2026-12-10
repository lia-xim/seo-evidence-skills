---
id: zJcuRhx08ek
kind: video
title: "Should we be scared of a 404 status code?"
channel: "Google Search Central"
date: 2026-10-28
date_precision: exact
url: https://www.youtube.com/watch?v=zJcuRhx08ek
---

# Should we be scared of a 404 status code?

Google Search Central, published 2026-10-28. [Watch on YouTube](https://www.youtube.com/watch?v=zJcuRhx08ek)

Own summary in our words. No transcript is published.

## Summary

Halloween-themed Google Search Central episode (around late October/November 2026) on 404s: they cause no penalty and no effect on other pages, fixing them is a UX and business choice, a three-step framework (one-to-one redirect only with a true successor, otherwise 404/410, plus a helpful custom 404 page), and 404s do not drain crawl budget while 5xx and 429 slow crawling. Consistent with Google's current HTTP status code documentation.

## Points

- [1:00](https://www.youtube.com/watch?v=zJcuRhx08ek&t=60s) A 404 is normal: Google eventually drops the URL from the index, with no penalty, no manual action and no negative effect on the site's other pages. Leaving 404s in place is fine from Google's side. (evidence: official google)
- [3:00](https://www.youtube.com/watch?v=zJcuRhx08ek&t=180s) Fixing 404s is optional and a user-experience decision: redirect a dead URL one-to-one only if a true successor exists (newer model, updated article). Otherwise return 404 or 410. Redirecting all dead pages to the home page confuses users and muddies data. (evidence: official google)
- [5:02](https://www.youtube.com/watch?v=zJcuRhx08ek&t=302s) Make the 404 page helpful for humans: friendly message, a search box, and links to top categories or latest content, while still returning the 404 status. (evidence: official google)
- [6:11](https://www.youtube.com/watch?v=zJcuRhx08ek&t=371s) Thousands of 404s do not drain crawl budget or make Googlebot lose interest in the site. 5xx errors do reduce crawling because Google slows down to protect the server, and 429 is treated like a 5xx. (evidence: official google)
