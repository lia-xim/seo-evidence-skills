---
id: k2FDKHAbJvA
kind: video
title: "JavaScript product page problems"
channel: "Google Search Central"
date: 2023-03-02
date_precision: exact
url: https://www.youtube.com/watch?v=k2FDKHAbJvA
---

# JavaScript product page problems

Google Search Central, published 2023-03-02. [Watch on YouTube](https://www.youtube.com/watch?v=k2FDKHAbJvA)

Own summary in our words. No transcript is published.

## Summary

SEO Fairy Tales episode: an automotive site lost about 3 million product listing pages (36 percent) from the index in three months because they were classed as soft 404s. Causes were a robots.txt-blocked inventory script, robots.txt copies on several CDNs not updating, and a JavaScript design where any one of 29 failing API endpoints replaced the whole page with an error message. Some tools named (cache view, robots.txt tester) have since been retired by Google.

## Points

- [2:05](https://www.youtube.com/watch?v=k2FDKHAbJvA&t=125s) Pages that render fine in a browser can be classed as soft 404 when Googlebot's render fails, e.g. because a script needed to load content is blocked by robots.txt; the live URL test's page resources list reveals blocked resources. (evidence: case study)
- [5:20](https://www.youtube.com/watch?v=k2FDKHAbJvA&t=320s) A robots.txt served through several CDNs may not update everywhere at once, so a removed disallow can still be in effect for Googlebot. (evidence: case study)
- [7:10](https://www.youtube.com/watch?v=k2FDKHAbJvA&t=430s) JavaScript pages built from many API calls can fail completely for Googlebot if any single endpoint fails and the page falls back to a generic error message; render the rest of the page and drop only the failed component instead. (evidence: case study)
- [9:30](https://www.youtube.com/watch?v=k2FDKHAbJvA&t=570s) Recovery was measured by manually resubmitting sample URLs and then watching the valid indexed count and revenue recover. (evidence: case study)
