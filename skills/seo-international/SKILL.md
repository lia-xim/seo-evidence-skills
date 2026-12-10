---
name: seo-international
description: Plans and audits SEO for sites that serve several countries or languages, with evidence-graded rules. Covers market research before translation, the choice between country-code domains, subdirectories and subdomains, hreflang and x-default, canonicals across language versions, redirects by IP or browser language, same-language regional versions, machine translation, per-market keyword research and titles, and AI answers that cite the wrong country page. Use for "international SEO", "hreflang errors", "ccTLD or subfolder", "launch the site in a new country", "translate the website", "wrong country version ranking", "en-GB versus en-US pages", "language switcher or auto-redirect" or "Search Console shows alternate pages not indexed".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# International SEO for several countries or languages

International SEO decides which version of a page each market sees and whether each market
gets a page worth seeing. The common mistake is to treat it as translation plus hreflang:
hreflang only swaps in the right version, it does not make a weak or untranslated page rank,
and a translated keyword list misses what locals search.

## Knowledge

Read from the `seo-knowledge` skill: `local-and-international` before any multi-market
work, `indexing-and-crawling` before you add or fix hreflang or canonicals,
`search-intent-and-keyword-strategy` before you name categories or build a market's keyword
list, `titles-and-snippets` before title tests per market, `ai-search-and-geo` for AI answers
per market, and `spam-and-risk` when a section hosts partner or sponsored content.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data split by country, per query and page, and the Page
  indexing report per language or country folder.
- URL Inspection for sample URLs of each version (selected canonical, alternates).
- A crawler that reads hreflang from HTML, HTTP headers and sitemaps, with status codes,
  canonicals and robots directives of every alternate.
- Keyword research data from each target market's own search data.
- The live SERP searched from each target country in its language.
- Server logs or redirect rules to see what happens by IP and browser language.
- AI visibility tracking per market and language.
- Which search engine leads each market.

When data is missing, say which data and which decision waits on it. Without country-split
Search Console data you cannot say which version shows in which market, so do not prioritise
hreflang fixes by guesswork (LOC-070).

## Method

### 1. Research each market before building

1. Market research comes before translation. Practitioners report that same-language
   countries use different words, topics fail across climates and cultures, and one
   consultant found the real market differed from the assumed one in over half of his
   projects (LOC-073).
2. Check which search engine leads each market before forecasting organic traffic. One
   older enterprise case saw Naver results in South Korea largely paid. Treat it as a
   prompt to check, not a finding (LOC-074).
3. Google states that search features and results differ by region. Check the SERP in the
   target country and language before planning (LOC-064).
4. Build each market's keyword list from that market's search data, not from a translated
   list (LOC-071). Name categories and products the way locals search: generic searched
   terms over fantasy names, the model numbers people type, subcategories that stand alone
   as pages. Map each name to a researched query before launch or rename (INT-017).
5. Launch one market fully, then the next. Practitioners saw indexing break when a folder
   was created for every country sharing a language without localised content (one machine
   builder's URL count grew about thirty-fold), and when too many languages launched at
   once (LOC-063).
6. Google's position: never propose a country page without real, distinct content and a
   business presence for that market (LOC-077).

### 2. Choose the URL structure

1. Google supports country-code domains, subdirectories and subdomains and calls ccTLDs its
   strongest country signal. A Google analyst said ccTLDs get a slight local boost he expects
   to fade (LOC-056).
2. Practitioners recommend one generic domain with country or language folders by default,
   because they share the domain's authority and one link effort. Choose ccTLDs only when
   the business can earn local links per market or must for legal reasons (LOC-057).
3. Google states: do not use URL parameters for language or country versions (LOC-058).

### 3. Make each version a real version

1. Google asks for one language per page with the main content translated, not just the
   navigation. It judges language from visible content and ignores the HTML lang attribute.
   Keep the attribute for browsers, accessibility and other engines (LOC-059).
2. Machine translation: practitioners report that machine-translated content without human
   review can count as scaled low-value content and name unreviewed, templated translations
   among the patterns hit in the November 2026 core update. Keep machine-translated versions
   on noindex until a human has reviewed them. Reddit's machine-translated threads prove
   nothing for bulk translation (LOC-062).
3. Same-language regional versions: Google states it clusters near-identical versions
   (only price, VAT or currency differ) and swaps in the matching alternate. Search Console
   then reports the alternates as not indexed, and title and snippet can come from the
   canonical, including another country's price or shipping details (LOC-068). Do not read
   those "not indexed" rows as an error on their own.
4. When markets need their own snippets, practitioners recommend making same-language pages
   genuinely different (currency, prices, contact details, legal information, local terms)
   or supplying prices through Merchant Center (LOC-069).

### 4. Handle visitors by location without blocking Googlebot

1. Google states: do not redirect users automatically by IP or browser language, because
   Googlebot crawls mostly from the US and may never see other versions. Offer a language
   or country switcher instead (LOC-060).
2. One practitioner has seen automatic redirects knock whole language sections out of the
   index several times a year (LOC-061). This is a single source, but it points the same
   way as Google's statement, so remove automatic redirects.

### 5. Build hreflang

1. Google states that hreflang tells it which language or regional version to show. Each
   version lists all other versions in HTML link elements, HTTP headers or sitemaps, and
   the links must be reciprocal, or Google ignores the annotation (IDX-059, LOC-065).
2. Use ISO 639-1 language codes with optional ISO 3166-1 alpha-2 regions (`de`, `de-AT`,
   `en-GB`) and `x-default` for the fallback or selector page (IDX-060, LOC-066). A Google
   engineer called `x-default` a fairly important signal for canonical selection within a
   cluster, so set it deliberately (LOC-066).
3. Each language version is canonical to itself. Never canonicalise one language version to
   another (IDX-061, LOC-067).
4. Self-references: see Decision rules (IDX-059, LOC-065).

### 6. Audit and fix hreflang

1. Remember what hreflang does. Practitioners report it chooses which version is shown and
   does not make a weak page rank (LOC-070).
2. Check alternates in this order, as practitioners recommend: alternates that redirect,
   return 404, are noindexed or canonicalised elsewhere (often generated by plugins), then
   missing return links (LOC-070).
3. Prioritise markets where Search Console shows impressions on the wrong country version
   (LOC-070).
4. Sample the annotations of each language pair and check return links before you report a
   fix (LOC-078).

### 7. Audit each locale

Practitioners recommend checking, per locale (LOC-071):

1. Visible language of navigation, checkout and legal pages.
2. A complete hreflang cluster.
3. Navigation and footer links that stay in the same market.
4. Titles in the local vocabulary (trainers in the UK, sneakers or running shoes in Canada).

Practitioners report that title test results often do not transfer across sites and markets.
In one retailer's tests, "best deals" in titles
gained about 9% on the UK site and lost on the Spanish site. Test per market and per template
(TTL-034).

### 8. AI answers per market

1. Practitioners see AI answer engines ignore hreflang, mix same-language markets, cite the
   wrong country page with wrong prices, and fan out German prompts into English queries.
   Keep key fact pages (pricing, specs, contact) correct in every market and in English, and
   keep the brand description identical per market (LOC-072).
2. Test AI answers from each target market and language. Practitioners report assistants
   citing the wrong regional URL and leaning on English sources, so a strong position in a
   smaller language may not carry over. This is a hypothesis to check with AI visibility
   tracking per market, not a finding (AIS-051, LOC-072).

### 9. Sections with partner or sponsored content

1. Google states that since 30 August 2026 a site reputation manual action no longer affects
   results for searchers in the European Economic Area. The section may instead be separated
   in Google's systems and rank on its own. Outside the EEA the action still lowers it. The
   post does not say whether algorithmic handling applies in the EEA. This is not a licence
   for parasite content in Europe (SPM-063).
2. Watch such sections separately for EEA and non-EEA visibility in country-split Search
   Console data. Practitioners read the change as a shift from penalties to ranking systems,
   so the section loses the borrowed authority either way (SPM-064).

## Decision rules

- **Structure.** Practitioners recommend folders on one generic domain by default (C, LOC-057). Google states ccTLDs
  are its strongest country signal (LOC-056). Pick ccTLDs only for per-market link earning or
  legal reasons. Never parameters (LOC-058).
- **Self-reference in hreflang (IDX-059 versus LOC-065).** Google's documentation asks each
  version to list itself. A Google analyst said the self-reference is probably not needed.
  Action: add it, but rank a missing self-reference as low priority. Missing return links
  stay high priority because Google ignores the annotation without them.
- **Does hreflang pass authority between versions? (LOC-089, dispute).** One consultant says
  hreflang shares PageRank and history and that same-language regional versions need 30%
  (elsewhere 70%) different content, thresholds inconsistent within the source. Google and
  several practitioners say hreflang swaps URLs and does not rank, and same-language regional
  duplicates are acceptable with hreflang. Verdict: the second side is stronger. The
  consultant's cases show that close same-language markets compete, not that authority
  transfers. Action: when two same-language markets swap rankings, localise the competing
  pages and measure clicks per country in Search Console performance data for eight weeks.
- **Same-language duplicates.** Acceptable with hreflang (LOC-089), and Google clusters them
  (LOC-068). Make them different only when the market needs its own snippet (LOC-069). Do not
  invent a minimum difference percentage, no rule sets one.
- **Machine translation (LOC-062).** Noindex until a human reviewed it. Practitioner evidence,
  not a Google rule.
- **Automatic redirects (LOC-060, LOC-061).** Google states not to use them. Replace with a
  switcher.
- **New markets (LOC-063, LOC-077).** One market fully, then the next. No country folder or
  page without localised content and a real presence.
- **Search engine share (LOC-074).** Single older case. Check the market, do not assume.

## Output

Hand back:

1. A market table: market, language and region code, URL pattern, leading search engine,
   localisation status (keywords from local data, translated main content, human review),
   indexing status.
2. hreflang findings in fix order (redirecting, 404, noindexed or canonicalised-away
   alternates, then missing return links, then missing self-references), each with sample
   URLs, the language pair and the Search Console country data seen.
3. Each recommendation carries: what changes and where, topic, rule ID, tier with tier wording
   ("Google states", "practitioners recommend", "hypothesis to test"), the data seen, and the
   verification step. For a same-language ranking swap the window is eight weeks of clicks per
   country (LOC-089). For hreflang fixes, verify by sampling each language pair (LOC-078) and
   by impressions moving to the right country version (LOC-070).
4. A per-market AI answer check, kept apart from search findings.
5. Missing data and the decisions it blocks.

## Rules this skill applies

- AIS: AIS-051
- IDX: IDX-059, IDX-060, IDX-061
- INT: INT-017
- LOC: LOC-056, LOC-057, LOC-058, LOC-059, LOC-060, LOC-061, LOC-062, LOC-063, LOC-064, LOC-065, LOC-066, LOC-067, LOC-068, LOC-069, LOC-070, LOC-071, LOC-072, LOC-073, LOC-074, LOC-077, LOC-078, LOC-089
- SPM: SPM-063, SPM-064
- TTL: TTL-034
