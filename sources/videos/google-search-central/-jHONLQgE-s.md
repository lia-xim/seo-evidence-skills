---
id: -jHONLQgE-s
kind: video
title: "What can you actually put in a robots.txt?"
channel: "Google Search Central"
date: 2026-10-21
date_precision: exact
url: https://www.youtube.com/watch?v=-jHONLQgE-s
---

# What can you actually put in a robots.txt?

Google Search Central, published 2026-10-21. [Watch on YouTube](https://www.youtube.com/watch?v=-jHONLQgE-s)

Own summary in our words. No transcript is published.

## Summary

Sketch-style episode from the Google Search Relations team on what a robots.txt file can contain. It covers the four rules Google's parser understands, how invalid lines are silently dropped, the character limits on user-agent tokens, percent-encoding of non-ASCII paths, and the fact that robots.txt controls crawling only, not later use of crawled data such as AI training. Upload date is approximate.

## Points

- [3:12](https://www.youtube.com/watch?v=-jHONLQgE-s&t=192s) Google follows the RFC 9309 robots.txt standard and its parser only acts on four rule types: user-agent, allow, disallow and sitemap. Comment lines starting with # are ignored entirely. (evidence: official google)
- [3:12](https://www.youtube.com/watch?v=-jHONLQgE-s&t=192s) Lines the parser cannot understand, including malformed or free-text rules, are silently discarded. A misspelled or invented directive therefore does not block anything and the intended private page may still be crawled. (evidence: official google)
- [4:13](https://www.youtube.com/watch?v=-jHONLQgE-s&t=253s) User-agent product tokens may only contain a restricted ASCII character set, so emojis or non-English characters in a user-agent line cannot match any crawler. (evidence: official google)
- [5:13](https://www.youtube.com/watch?v=-jHONLQgE-s&t=313s) Google's parser percent-encodes non-ASCII path characters (umlauts, CJK, emojis) itself, but older or other crawlers may not, so rule paths should be written in percent-encoded form to work for every bot. (evidence: official google)
- [7:17](https://www.youtube.com/watch?v=-jHONLQgE-s&t=437s) robots.txt is an access preference protocol: disallow only means do not fetch. It cannot express what a system does with content it has already crawled, so custom rules like 'no AI training' are thrown away. (evidence: official google)
- [2:10](https://www.youtube.com/watch?v=-jHONLQgE-s&t=130s) Robots.txt is fetched first by well-behaved crawlers, including AI training crawlers, before they access content; large comment blocks (e.g. ASCII art) are harmless to parsing but waste bandwidth. (evidence: official google)
