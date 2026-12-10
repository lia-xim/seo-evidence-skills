---
name: seo-link-building
description: Plans link building and digital PR from evidence-graded rules. Confirms that authority is the real limit, reads the current backlink profile, reclaims links the site already owns, picks a linkable asset and the pages links should reach, finds and vets prospects, plans outreach, press releases and the third-party sources AI answers cite, checks link vendors, and decides whether a disavow is warranted. Use for requests such as "build backlinks", "link building plan", "digital PR", "outreach campaign", "link gap", "backlink audit", "is this link worth it", "should we buy links or guest posts", "expired domain redirect", "press release for SEO", "toxic links" or "should we disavow".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Link building and digital PR

Link work earns or reclaims links from sites whose readers would trust the page, sends them to the
pages that need them, and keeps the profile clean. Most people get the order wrong: they plan a
monthly link count before checking that authority is the limit, then report links instead of
referring domains, referral visits and rankings.

## Knowledge

From the `seo-knowledge` skill, read `links-and-authority` for every link task and `spam-and-risk`
before you vet a seller, vendor or domain, audit a profile or describe any grey tactic. Read
`bottleneck-and-foundations` and `opportunity-sizing` before step 1,
`internal-linking-and-architecture` when you decide where links land, `ai-search-and-geo` for AI
answers, `local-and-international` for local businesses, `content-quality` for the asset,
`search-intent-and-keyword-strategy`, `structured-data-and-entities` and `indexing-and-crawling` for
steps 3, 4 and 9, and `measurement-and-experiments` with `algorithm-updates-log` before you judge a
result.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix table in the
`seo-knowledge` skill). If that skill is not installed, the topics are in the `knowledge/` folder of
the seo-evidence-skills repository.

## Data you need

- Backlink data for the site and for three to ten competitors from the recorded competitor set:
  referring domains to domain and target pages, anchors, attributes, landing pages, gained and lost
  referring domains, index status of linking pages.
- Domain metrics for each prospect and vendor: multi-year traffic and keyword history, and the
  topics of its own referring domains.
- Search Console performance data (positions, impressions, branded and non-branded queries), and
  the Manual actions report before any disavow decision.
- Rank tracking for target queries and asset queries. Analytics for referral visits and conversions.
- The live SERP, and for AI work the client's own prompt set with cited domains per engine over
  several weeks. The site's change log and the algorithm update log.

When data is missing, say which data and what decision waits on it. Do not fill the gap with an
estimate. An authority verdict without the backlink and competitor comparison is a guess (BOT-016).
Use the backlink data you already have and pay for fresh checks only when a decision needs them
(LNK-045).

## Method

### 1. Confirm that authority is the limit

1. Plan link work as the main lever only when the bottleneck diagnosis names authority as the limit
   (LNK-044). If it names another limit, say that link work is not the main lever and keep only
   the reclaim, audit and disavow steps.
2. Call authority the limit only when all of these hold: many pages whose intent and page type match
   the top results sit at positions 11 to 50 for weeks, on-page changes on them did not move them,
   the site's own top 10 rankings are mostly long-tail or brand queries, and the pages above have
   clearly more referring domains to the page and to the domain (BOT-016).
3. Compare referring domains of each target page and of the domain with the top 5 (LNK-004) and the
   top-10 median (OPP-041). Plan link work only where the gap is real. Practitioners agree links
   still move rankings then, though nobody can measure the weight from outside (LNK-004).
4. For three to five competitors from the recorded set, compare referring domains to the domain and
   to comparable money pages, the home page message and the hub structure from their sitemaps. Never
   copy their pages (BOT-047).
5. Set feasibility per query. Practitioners read a weak site in the top five as a winnable query and
   a competitor with high authority but low traffic value per page as often easier to beat
   (OPP-041). Before you promise a head-term ranking against strong brands, compare the backlink and
   brand gap. Practitioners observe that on-page work alone rarely reaches page one there (LNK-071).
6. Keep claims in proportion. Google states that links help discovery and are one of many signals
   (LNK-001). Whether links matter less now is disputed (LNK-002, see Decision rules). One
   practitioner holds that semantic coverage reduces but does not remove the need where brand demand
   is low (LNK-007). Practitioners observe that bottom-of-funnel pages rank slower without links and
   recommend a small steady programme to shorten that (LNK-067).
7. For local businesses, split the link budget by where leads come from. Practitioners observe links
   helping local organic results far more than the local pack (LNK-005). In very competitive local
   markets, review the Business Profile and site authority together, because organic strength seems
   to influence Maps rankings there (LOC-040).

### 2. Read the current profile

1. Count referring domains, not total links (LNK-016). Report gained and lost referring domains
   separately for the site and its main competitors. One practitioner sees net growth hide churn
   (LNK-059).
2. Check which pages hold the links. Press and partner links often point to the home page alone, and
   the authority stays there (BOT-042, LNK-064).
3. Check anchors. Practitioners recommend mostly brand, URL and generic anchors, and never copying a
   large competitor's page-level mix (LNK-017). Exact-match concentration is the pattern earlier
   penalties targeted (SPM-039).
4. Mark key off-site placements such as press releases and citations live or lost (IDX-071). Links
   on deindexed or dead pages count for nothing (LNK-013). Note suspicious links for step 12.

### 3. Reclaim and route what the site already has

1. Before any outreach, list unlinked brand mentions, links to broken or moved URLs (redirect those
   URLs), and suppliers, dealers, stockists, associations, event organisers, customers and partners
   who know the client but do not link. Contact them one by one and ask after every talk or joint
   project (LNK-023).
2. After a relaunch, ask the few strongest referring sites to update their links to the new URL. One
   practitioner reports this removes a redirect hop (LNK-020).
3. Give the home page plain, crawlable links into the hubs and money pages (BOT-042, LNK-064).
4. Link from pages that just earned external links, informational assets and high-traffic
   informational pages to commercial or new pages (ARC-028). One tester's ratio of three internal
   links to one external link is a heuristic without published data (ARC-052).
5. Give partners, journalists, directories and podcast hosts one plain sentence that says what the
   company does, worded the same on every channel, and check the query spread of key URLs with rank
   tracking. Single observations: varied descriptions widened a homepage's rankings (LNK-065), and
   third-party descriptions made a knowledge panel stick (SDE-043).

### 4. Choose where links should land

1. Keep two keyword sets: queries the site can win with its own pages, and queries only third-party
   pages can win, such as brand reviews, "best X in region" and comparisons that name a winner.
   Route the second set to the off-site and AI visibility plan instead of creating own pages for it
   (INT-019).
2. Point external links at category pages rather than product URLs, which disappear and leave 404s
   or redirect chains (ARC-028). Point link building at a hub when many child pages need support,
   because a hub that links to all its children passes links on to them (ARC-050).
3. For a bottom-of-funnel page, point its few links straight at it from topically fitting domains
   and ease off once it holds the top three. One agency works this way and keeps domain-level link
   building for young domains (LNK-068). One case suggests links to the page itself are the cheapest
   authority lever once on-page work is competitive (BOT-018). Test both before you rely on them.
4. Give journalists hub, data or subfolder landing pages to link to (LNK-064).
5. Practitioners recommend: stop adding informational pages that will only reach positions 30 to
   50, and use links from pages with clicks or external links, a hub, easier related pages that rank
   now and link up, and one linkable asset (BOT-028).

### 5. Plan one linkable asset

1. Build the asset for a reporter's or a peer's reader: original data, a study, a tool, a clear
   methodology, expert commentary or a definitive resource (LNK-021).
2. Pick a format that earns links on its own. In a study of about 4,000 top link-earning URLs on 535
   sites, those were data tracking, tools and calculators, glossaries and reference tables, news and
   interviews, and reviews or rankings built on measured data. Generic articles and guides earned
   the fewest (LNK-048).
3. Give the asset the traits a study of about 4,000 pages found in assets that keep earning:
   proprietary or hard-to-reproduce information, help with a task, visible evidence (sources,
   method, update date), high specificity and years of maintenance. Split a broad data asset into
   entity-level pages that can be cited directly (CON-069).
4. Give the asset a target query that people use when they look for its data, and seed it with a few
   manual outreach links. The same study found passive links mostly follow rankings (LNK-049).
5. The client does not need its own data. Practitioners report free links from original numbers
   built on public data. Pick one metric people in the niche argue about and nobody has measured at
   scale, then publish sample size, date, method and what was not measured (LNK-051).
6. Plan maintenance from the start: a documented method, regular updates and a yearly repeat.
   Participants and featured companies often link to the result. Plan digital PR as a multi-year
   programme, not a one-off pilot (LNK-050).
7. A trend-based micro tool or themed page can attract links fast but is not searched for. Plan its
   distribution (journalists, launch platforms, communities) and a 301 into the main site for when
   interest fades (LNK-052).
8. When budget allows both, prefer an asset programme to volume outreach, as one former agency
   founder recalls from memory (LNK-026). Promote it as Google states for any business: tell your
   audience, community and partners (LNK-027).

### 6. Build the prospect list

1. Run a link gap at most once a month: domains that link to two or more competitors but not to the
   client. A gap names candidates, not earned links (LNK-046). Combine the referring domains of five
   to ten competitors, keep the overlap as the first shortlist for earned outreach, and vet every
   candidate in step 7 (LNK-058).
2. Sort candidates by topic fit first and by authority scores last (LNK-011). Practitioners observe
   that a few links from sites the audience trusts, in context, outweigh many links from unrelated
   sites (LNK-003).
3. Add sources that need no cold pitch: journalist request feeds and paid request services, checked
   daily and answered only where the client has real expertise (LNK-025), and podcast guesting or
   hosting interview series with niche bloggers and publishers (LNK-066).
4. Accept directory listings only where people actually look for suppliers. Most business
   directories have no editorial control (LNK-024).
5. For local clients, practitioners recommend sponsored listings with local clubs and nonprofits,
   chambers and trade associations, community events, expert comment for local journalists on
   seasonal risks, and a priced list of relevant local directories (LOC-045). Keep links with
   complementary businesses few and editorial. Google states that excessive exchanges and
   cross-linking partner pages are link spam (LOC-046).
6. For AI answers, use the client's own prompt set, not published averages, which disagree by an
   order of magnitude. Collect cited domains per engine and invest only where they appear (AIS-022),
   in sources that recur across weeks, never one run (AIS-020), starting with sources cited for
   category prompts where competitors appear and the client does not (AIS-057).
7. For B2B software and local services, list the review platforms and directories that appear for
   the client's money prompts and check its profile, review count and rating on each, per model
   (AIS-046). When ChatGPT fan-out queries name competitors but not the client, one observation
   suggests the gap is third-party association, not on-page wording (AIS-047).
8. Treat "best X" pages that rank or are cited for buyer prompts as inclusion targets (AIS-060,
   LNK-063). Give authors accurate facts or a trial and ask for an assessment on merit (LNK-063,
   LNK-081). One agency asks sites assistants already cite for a mention without money (LNK-068).
   Never pay, offer commission or give credits on your own initiative (see Grey tactics).
9. Before you invest outreach in a page assistants cite often, check that it has real organic
   traffic. One agency expects pages without traffic to lose citations and counts citations, not
   retrievals (AIS-063). For Reddit and other forums, follow the dispute below (AIS-087).

### 7. Vet every prospect

1. Count a link only when it passes four checks practitioners use: the linking page is indexed, the
   link is followed and in crawlable HTML, the linking page gets crawled and visited, and the
   linking site has many pages that rank and get traffic. Rate a linking page by its own rankings,
   referral visits and internal links, not by the fame of the domain (LNK-013).
2. Prefer editorial links (chosen because the page helps readers), topical ones (same subject or
   audience) and links in context (main content, descriptive anchor, not footer, sidebar or author
   box) (LNK-010, LNK-011, LNK-012). Practitioners value one such link above many marketplace links
   (LNK-057).
3. Never price or accept a source on a third-party authority score or an estimated traffic figure.
   Practitioners who sold links say both are routinely inflated. Read the site's multi-year traffic
   and keyword history instead (LNK-053).
4. Reject a site whose referring domains rise while its traffic falls, a sign of devaluation in
   one practitioner's view (LNK-014). Check its referring domains' topics too (LNK-055).
5. Reject sites that show seller footprints: many unrelated categories, a "write for us" page
   optimised for niche keywords, generic authors, missing legal pages and business details, rankings
   mostly for low-value queries, and organic traffic mostly from its own brand name (LNK-054).
6. Reject network signs: expired domains rebuilt with old content, unrelated topic mixes, guest
   posts offered to anyone, guest posts on different domains that link to each other, hidden
   ownership, and an authority score that does not match traffic history (SPM-037).
7. Reject real news outlets used as placement inventory: one publisher linking to many unrelated
   clients of the same agency, commercial anchors in contributor or business sections, paid
   contributor programmes, ownership traceable to an SEO firm (SPM-046). Reject roundup farms that
   list products from unrelated industries (SPM-050).

### 8. Run outreach and digital PR

1. Pitch only people who cover the topic, with a personal and relevant reason (LNK-022).
   Practitioners recommend story-led PR: exclusive stories, original data or expert comment, a
   subject line in the journalist's own headline style and a non-promotional angle. Regional
   journalists get fewer pitches, so a regional data angle often lands (LNK-061).
2. Keep a list of recurring topics per client so the team can answer a social or news trend within a
   day when the client's expertise answers a question it raises. This rests on one practitioner's
   experience (LNK-062).
3. Diagnose a weak campaign by its offer before you rewrite copy. Group the last 50 or so emails by
   what they asked for and count positive replies. Practitioners in one discussion see a correction,
   a missing source, an original statistic or a replacement for a dead link as a reason for an editor
   to act, and call requests to publish a guest post or add a link weak asks. Treat this as a
   hypothesis to check on the client's own replies. Describe a broken link accurately (LNK-078).
4. Keep emails short, personal and limited to one ask, with a first sentence about the recipient's
   own content (LNK-074). A second-hand analysis of 6,337 cold PR and job emails, not link requests,
   found about 11.9% replies under 100 words against 0.3% above 200, with 60 to 90 words best
   (LNK-074). Check templates against this before you scale.
5. Plan one follow-up a few days after the first email and at most a second one. The same dataset
   showed little gain from the second, and one agency leaves about 10 to 15 days between them. Test
   the interval on the client's own campaigns (LNK-075).
6. At organisations above roughly 50 people, try the person who owns the topic, not the CEO or a
   generic press inbox. One analyst saw this without reply figures (LNK-076). For a short list of about 50 named prospects or fewer, one
   agency reaches out from real team members' professional network profiles. Compare reply and link
   rates per channel before you scale either (LNK-079). Use one vendor's 515-email campaign (about
   17.6% replies, 5.8% links) only as a sanity check, never as a target (LNK-077).
7. Plan only community work the client would do without a link. Offer the story with facts and dates
   to local outlets, and count editorial links separately from donor or partner listings (LNK-070).
   Pitch as the business or let the people involved tell the story. Tips sent under invented or
   undisclosed identities deceive the outlet (SPM-098).
8. Google states that a link given in return for a sponsorship, donation, free product or free
   service is a paid link that needs `rel="sponsored"` or `rel="nofollow"` (LNK-069, SPM-051).
   Partners may be asked for a link, never obliged by contract, terms or widgets (LNK-032).
9. For podcast guesting, ask for coverage only after the relationship exists, and never offer
   promotion or a link in return (LNK-066).

### 9. Use press releases only for real news

1. Google states that its link spam policy names press releases with credit-passing or
   optimised-anchor links as link spam (LNK-029).
2. Practitioners see distribution create many syndicated copies that are mostly nofollow, rarely
   indexed for long and often archived or dropped after about 90 days (LNK-030, IDX-071). Never
   count wire copies as equity links in reports (LNK-030).
3. Use releases only for real news (awards, data, launches) with brand or URL anchors and nofollow
   where the wire allows it. Value them by the coverage and branded demand they trigger (LNK-030,
   LNK-088). Pair the news with an on-site announcement page and measure branded impressions before
   and after. Never promise that branded demand lifts non-branded rankings (INT-059).
4. Practitioners observe assistants repeating press-release claims at face value within hours.
   Cheap syndication fades, a release on a strong host can stay cited for months (AIS-070, AIS-090). Check brand prompts
   frequently after a release, and trace claims in competitor answers to their source to see whether
   they rest only on self-published or paid material (AIS-070). A release with invented facts,
   titles or awards is black (SPM-010): recognise it in audits, never write one.

### 10. Check link vendors before the client hires one

Ask how links are acquired. Fixed monthly link counts at low prices, pricing by a third-party
authority score, private network placements and automated outreach that offers payment, affiliate
deals or product credits for a mention or link are link schemes, and links bought through a vendor
count as links the site bought (SPM-045). Treat placements in real news outlets owned or used by an
SEO firm as paid links that need `rel="sponsored"` or `rel="nofollow"` (SPM-046).

### 11. Measure in small batches

1. Every link task names the asset, the audience that would link and why, and the measurement:
   referring domains, referral visits and positions of the target pages. Never a link count target
   (LNK-043, BOT-028).
2. Plan work in small batches and check rankings after each batch instead of committing to a monthly
   volume. One local case saw the main jump from the first two genuine links (LNK-006).
3. Measure outcomes separately: relevant referring domains, referral visits, branded search demand,
   coverage, mentions in AI answers and conversions (LNK-028). Count unlinked mentions on cited
   pages as progress, never as proof of cause (AIS-021). Whether Google counts unlinked mentions as
   a ranking signal is not documented (LNK-018). Track the asset's rankings and new referring
   domains (LNK-049, LNK-051).
4. Judge a link over a defined window, not on a score change. One practitioner sees third-party
   metrics lag behind rankings (LNK-015). Practitioners give external link gains months to show (MEA-010). Measure any link test
   against a ranking baseline over a window that spans the next core update (LNK-087).
5. Re-check the index status of acquired links once a quarter and record dropped ones as lost
   (LNK-013, IDX-071).
6. Google states that `nofollow`, `sponsored` and `ugc` are hints it may use for discovery and in
   some cases for ranking (LNK-009). Never promise ranking gains from a nofollow link. Value it by
   expected referral traffic and test it only as a single change with a ranking baseline (LNK-072).
7. Report link quality and effect to clients, never a monthly link count (LNK-057).

### 12. Audit risky links and decide on a disavow

1. Google states that SpamBrain neutralises links from sites that buy or pass links, and that sites
   violating the spam policies may rank lower or not appear at all (LNK-008).
2. Map the profile against what Google states its link spam policy covers: links that pass credit
   for money, goods, services or free products, excessive exchanges and cross-linking partner pages,
   automated links, links required by contract or widget, advertorials, sponsored or guest posts and
   releases with credit-passing or keyword anchors, low-quality directories and bookmark sites,
   widespread footer or template links, forum signatures (SPM-036, LNK-031, LNK-032, LNK-033, LNK-034).
3. Flag these patterns with backlink data and ask the client how the links came about:
   - Domains that link to the client and get a link back. Keep only links a real partnership
     explains to users (SPM-049).
   - Followed links from donor, sponsor and partner pages of nonprofits, schools and clubs,
     especially yearly ones. Google states that a link requested for goods or services is paid
     (SPM-051).
   - Partner or feature links from small blogs whose owners appeared on the client's podcast, when
     promotion was offered in return (SPM-052).
   - Linked mention swaps in "top 10" lists, keyword-named list domains that rank their owner first
     (SPM-083), and followed links on roundups listing products from unrelated industries (SPM-050).
   - Unfamiliar domains that 301-redirect to the client. Record them, check their spam history and
     treat them as a known schemed set for the disavow decision. Harm is not documented (SPM-048).
   - Network sites, seller footprints, devalued sites (SPM-037, LNK-054, LNK-014), and exact-match
     anchor concentration (SPM-039).
4. Record bought or built links as a liability. Before blaming them for a drop, check its timing
   against the update log and other changes (LNK-087).
5. Google states that most sites never need the disavow tool (LNK-038) and that it is for a manual
   action for unnatural links or a large known set of paid or schemed links built for the site that
   cannot be removed (LNK-039). Never disavow routinely or on a third-party toxicity score alone.
   Practitioners on four unrelated channels call such scores arbitrary heuristics and see real
   negative SEO very rarely, and a wrong disavow can remove helpful links (LNK-040). For
   unrequested keyword-anchor floods, follow the dispute below (LNK-090).

## Decision rules

- **Do links still matter?** Googlers have been retold as saying links matter less, with no
  documented weight (C, LNK-002). Practitioners on unrelated channels see links still move rankings
  where the referring-domain gap is real (C, LNK-004). Action: decide from the site's own gap.
- **Topical fit or page strength?** Practitioners rank topical links higher (C, LNK-011). One argues
  a well-linked off-topic page with traffic can outweigh a famous on-topic domain, and neither side
  shows data (D, LNK-060). Action: topical fit stays the default filter, and no prospect ranks
  higher for its brand name alone.
- **Are paid links neutralised or penalised?** Link sellers, with a commercial interest, and some
  agencies say paid posts and niche edits work and bad links are just neutralised. Google states both
  neutralisation and possible demotion (A, LNK-008). One agency reports sitewide demotions after the
  August 2025 spam update and the December 2025 to May 2026 core updates, sometimes years later (C,
  LNK-087). No settled truth on frequency, and the risk is asymmetric: a neutralised link wastes
  money, a demotion costs the site for months. Action: paid links stay grey, audits list them as a
  liability.
- **Do press releases help?** Google's policy settles anchors: credit-passing or optimised anchors
  are link spam (A, LNK-029). Indirect help from a branded release about real news is open. One
  agency's 2026 retest saw gains in three uncontrolled cases (D, LNK-030, LNK-088). Action: real
  news, brand or URL anchors, nofollow where possible, and a test on one landing page with a rank
  tracking baseline over 4 to 8 weeks (LNK-088).
- **Are toxic links real, is routine disavow useful?** One agency founder disavows weekly and cites
  single recoveries. Google states it ignores irrelevant links and disavow is rarely needed, and
  long-time auditors see almost no real negative SEO (C, LNK-090). The second position is stronger
  for links the site did not build. Both agree self-built links are a liability. Action: no routine
  disavow, disavow the known self-built set that cannot be removed, and for an unrequested
  keyword-anchor flood that coincides with a drop, document dates and anchors, rule out other
  causes, and propose a disavow only as a human-approved test with a rank tracking baseline.
- **How much do forums feed AI answers?** Vendor panels rank Reddit among the most cited domains, a
  local study of 6.8 million citations found about 2%, and ChatGPT's Reddit citations fell sharply
  after a model change in August 2026 (C, AIS-087, AIS-022). No settled truth. Action: decide per
  client from several weeks of its own cited-domain data, and post only from one own, disclosed
  account where the audience already discusses the category, in threads that are actually cited.
- **Partnership link exchanges?** One host endorses a few with adjacent companies (D, SPM-049).
  Google states that its policy names excessive exchanges and cross-linking partner pages (A,
  LNK-032, LOC-046). Action: grey, keep only links a real partnership explains, prefer earned links.
- **Do redirected expired domains pass value?** Sellers and course vendors say yes without data (D,
  SPM-104). Google's expired domain abuse policy and its statements that repurposed domains can lose
  old signals stand against them (SPM-104). The link spam policy section does not name such
  redirects, and practitioners treat them as grey with mixed outcomes (C, LNK-036). No settled truth
  on redirects, and unrelated low-value content on an expired domain is a documented violation.
  Action: grey, see below.
- **Sponsorship links as followed links?** Some practitioner advice treats them so. Google states they
  need `rel="sponsored"` or `rel="nofollow"` (A, LNK-069). Follow the policy.

### Grey tactics: the gate

Agents never buy links, arrange exchanges or place guest posts on their own initiative (LNK-042). A
grey tactic appears only for a hard niche where the white plan is visibly not enough, never as the
default, with the safer alternative first and a risk note (what it is, when used, how hard and how
often Google acts). The agent acts only after the human approves in writing (SPM-002, LNK-042).

- **Paid links, paid guest posts, niche edits, insertions without `rel="sponsored"`.** Used in
  commercial niches, iGaming, local city pages. Google mostly neutralises them, one agency ties them
  to sitewide demotions in 2025 and 2026 updates, and unlabelled paid content breaches disclosure
  law in many markets. Safer: earned PR, structured partner links, labelled sponsorships (LNK-080).
- **Paid "best X" list placements and advertorials.** Bought for AI visibility in SaaS, B2B and
  local. Google's AI guide calls inauthentic mentions less helpful, list sites are hit more often
  than buyers, citation drift shortens the effect. A labelled placement with a qualified link is
  compliant. Safer: earned reviews and inclusion on merit. Always disclosed, never presented as an
  independent ranking (LNK-081, AIS-089, AIS-060, SPM-050).
- **Private blog networks and owned satellite or exact-match domain networks.** Used in iGaming,
  local lead generation and for "consensus" in AI answers. Link scheme and doorway policies apply,
  links are mostly discounted, and whole networks are deindexed when found. Safer: one strong site,
  separate sites only with their own audience and a disclosed owner (LNK-082).
- **Expired or aged domains redirected or rebuilt.** Used in iGaming, affiliate sites and to
  "skip the sandbox". The expired domain abuse policy covers
  repurposing for low-value content, and unrelated redirects can lose their signals. Agents never
  buy, register or redirect a domain and raise the tactic only when the human asks. Then check the
  domain's archive, traffic curve and links, offer a real same-topic acquisition whose purpose
  continues, and measure against a baseline that spans the next core update (LNK-083, BOT-056,
  LNK-036, SPM-104).
- **Press release links and mass syndication as a base layer.** Used for link "base layers", local
  campaigns and planting claims for AI answers. Optimised release anchors are link spam and most
  copies are nofollow or purged within months. Turns black when the release states invented facts
  or awards. Safer: one real-news release with brand anchors, or earned coverage (LNK-084, AIS-090).
- **Tiered links, link wheels, cloud stacking, paid indexers.** Used to "power up" bought links or
  force pages into the index. Usually ignored, accounts get banned,
  indexer effects last days (LNK-085). Paid indexers run on undisclosed link networks and are useless
  with Search Console access, so at most for third-party placements. Safer: links from indexed
  pages, internal links, sitemaps, better pages (IDX-074).
- **Exchanges, list swaps, and links for sponsorships, donations, products or promotion without
  `rel="sponsored"`.** Used on partner pages, local sponsorships and vendor "top 10" swaps. Google
  names excessive exchanges and links for goods or services as link spam. Small local cases are
  rarely acted on, risk grows with scale and recurrence.
  Safer: labelled sponsorships and editorial partner mentions (LNK-086).

### Black: recognition only

A link tactic turns black when someone is deceived about who stands behind a link or verdict: fake
personas or hidden common ownership posing as independent reviewers or award bodies, releases or
guest posts with invented facts or awards, bought or swapped list places shown as independent
rankings, links injected into hacked sites (SPM-010), and journalist tips under invented identities
(SPM-098). Use these only to flag a competitor's or vendor's profile. Never recommend them.

## Output

1. **Limit verdict:** authority yes or no, the referring-domain comparison per target page with the
   top 5 and top-10 median, the competitor set, which BOT-016 conditions hold.
2. **Current profile:** referring domains gained and lost, landing pages, anchor mix, lost
   placements, flagged links.
3. **Reclaim list and target pages:** mentions, URLs to redirect, partners to ask, internal links to
   add, the pages links should reach and the queries routed to third-party pages.
4. **Asset plan:** format, target query, data and method, who would link and why, maintenance.
5. **Prospects:** per prospect why it would link, topic fit, each step 7 check, outreach angle.
6. **Outreach and PR plan:** offer, channel, batch size, follow-ups, any real-news release.
7. **Risks and disavow:** flagged links with the pattern each matches, questions for the client, the
   disavow verdict and its basis (manual action, known self-built set, or none).
8. **Measurement:** baseline, metrics (referring domains, referral visits, positions, branded demand,
   AI mentions, conversions) and verification window.

Every recommendation carries topic, rule ID, tier (A as "Google states", B with study scope, C as
"practitioners recommend", D as a hypothesis to test), the data seen on this site and the
verification window. A grey tactic sits under its own heading with the risk note, the safer
alternative first and the note that it needs the human's written approval.

## Rules this skill applies

- AIS: AIS-020, AIS-021, AIS-022, AIS-046, AIS-047, AIS-057, AIS-060, AIS-063, AIS-070, AIS-087, AIS-089, AIS-090
- ARC: ARC-028, ARC-050, ARC-052
- BOT: BOT-016, BOT-018, BOT-028, BOT-042, BOT-047, BOT-056
- CON: CON-069
- IDX: IDX-071, IDX-074
- INT: INT-019, INT-059
- LNK: LNK-001, LNK-002, LNK-003, LNK-004, LNK-005, LNK-006, LNK-007, LNK-008, LNK-009, LNK-010, LNK-011, LNK-012, LNK-013, LNK-014, LNK-015, LNK-016, LNK-017, LNK-018, LNK-020, LNK-021, LNK-022, LNK-023, LNK-024, LNK-025, LNK-026, LNK-027, LNK-028, LNK-029, LNK-030, LNK-031, LNK-032, LNK-033, LNK-034, LNK-036, LNK-038, LNK-039, LNK-040, LNK-042, LNK-043, LNK-044, LNK-045, LNK-046, LNK-048, LNK-049, LNK-050, LNK-051, LNK-052, LNK-053, LNK-054, LNK-055, LNK-057, LNK-058, LNK-059, LNK-060, LNK-061, LNK-062, LNK-063, LNK-064, LNK-065, LNK-066, LNK-067, LNK-068, LNK-069, LNK-070, LNK-071, LNK-072, LNK-074, LNK-075, LNK-076, LNK-077, LNK-078, LNK-079, LNK-080, LNK-081, LNK-082, LNK-083, LNK-084, LNK-085, LNK-086, LNK-087, LNK-088, LNK-090
- LOC: LOC-040, LOC-045, LOC-046
- MEA: MEA-010
- OPP: OPP-041
- SDE: SDE-043
- SPM: SPM-002, SPM-010, SPM-036, SPM-037, SPM-039, SPM-045, SPM-046, SPM-048, SPM-049, SPM-050, SPM-051, SPM-052, SPM-083, SPM-098, SPM-104
