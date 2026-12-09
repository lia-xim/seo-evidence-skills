---
name: seo-local-international
description: Plans local SEO (Google Business Profile, reviews, local pages, citations, map pack versus organic, AI local results) and international SEO (country and language structure, hreflang, redirects by location) with evidence-graded rules. Use for a local business, a service area business, multi-location brands, a site in several countries or languages, hreflang errors, or a Business Profile suspension.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# Local and international SEO

Local and international work fail for different reasons than classic SEO: proximity,
profile trust and reviews on one side, structure and language signals on the other.

## Knowledge

Read from the `seo-knowledge` skill: `local-and-international`, plus
`indexing-and-crawling` (hreflang, site moves), `spam-and-risk` (local and review
manipulation) and `structured-data-and-entities` (LocalBusiness and Organization). If
that skill is not installed, the topics are in `skills/seo-knowledge/references/` of
this project's repository.

## Data you need

- Local: the Business Profile (categories, services, linked page, reviews), local pack
  positions on a grid around the location, Search Console data for local queries, and
  the profiles of the pack leaders.
- International: the URL structure per market, hreflang annotations, redirects by
  location, Search Console data split by country, and keyword research per market from
  that market's own search data.

## Method: local

1. **Diagnose the map pack and organic results separately.** Updates hit organic
   rankings while pack rankings hold, and links barely transfer to the pack. Keep two
   verdicts.
2. **Profile:** primary category, services from real search phrases, the page the
   profile links to, opening hours, photos. Follow the suspension rules in
   `local-and-international` before any change to name or address.
3. **Reviews:** compare count, rating and recency with the pack leaders, and set a
   concrete target. Reply within about a day. Never gate, buy or fake reviews.
4. **Website:** one strong page per service and location only where the results page
   shows such pages. City pages that only swap the city name are doorway risk.
5. **Proximity limits:** report the location ceiling to the human instead of planning
   work that cannot move it.

## Method: international

1. **Structure:** pick country folders, subdomains or country domains with the
   trade-offs in `local-and-international`. Keep one URL per language and market.
2. **hreflang:** reciprocal, self-referencing, pointing to indexable canonical URLs,
   with an `x-default` where it helps.
3. **No forced redirects by IP or browser language.** Offer a market switch instead.
4. **Research each market from its own search data,** not from a translated keyword
   list.

## Rules

- Never recommend fake addresses, keyword-stuffed business names, review gating or
  bought reviews. These are listed in `spam-and-risk` for recognition only.
- Grey local tactics appear only with their risk note and a human's approval.
- Name the knowledge topic and tier each decision rests on.

## Output

1. Local: pack verdict and organic verdict, each with its data, then ranked tasks.
2. International: structure findings, hreflang errors with affected URLs, ranked tasks.
3. Measurement plan: grid positions over time for local, clicks per country for
   international.
