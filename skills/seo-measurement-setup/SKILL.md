---
name: seo-measurement-setup
description: Sets up and audits the measurement stack before SEO work starts, so that later results can be judged. Covers Search Console data lag and the bulk export, analytics key events, UTMs and alerts, modelled versus observed users, AI referral and self-reported AI leads, server or CDN logs for crawlers and assistants, call tracking for local businesses, and a dated change log. Use when onboarding a new site or client, before a baseline or test, after a release, or when asked "is our tracking set up right", "why does analytics show no AI bots", "how do we measure AI traffic" or "what should we track before we start".
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# SEO measurement setup

Measurement setup decides which questions a site can answer later. Most of it cannot be fixed in hindsight: a key event that never fired, a tag that broke after a release or an export that was never switched on leaves a gap no report can fill. The common mistake is to start SEO work first and discover the gap when the client asks whether it worked.

## Knowledge

Read the `measurement-and-experiments` topic of the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). Most rules here have the prefix MEA. Read `image-and-video-search` (MED) when Image, Video, Discover or Web multimodal traffic is in scope. If that skill is not installed, the topic is in the `knowledge/` folder of the seo-evidence-skills repository. Use the seo-reporting and seo-experiment skills once the stack is in place.

## Data you need

- Access to the site's Search Console property and its performance data.
- Access to the web analytics property: key events, consent setup, reporting identity, alerts.
- Server or CDN logs, or a person who can pull them.
- For local businesses: call tracking and Business Profile data.
- The site's change log, or whoever ships content, template and technical changes.
- The release calendar, so tag checks can follow each release.
- The client's definition of a conversion.

When an access is missing, list it as a blocker with the question it blocks. Do not start a baseline on a source you cannot read. When the client has no conversion definition, agree one before you check events (MEA-070).

## Method

1. **Search Console: know its limits and keep its history.**
   - Google states that Search Console data runs about two to three days behind and is kept for 16 months. A baseline that ends today is incomplete, so end it at the last complete day (MEA-005).
   - Google states that the bulk data export to BigQuery runs daily, keeps data until you set an expiry and has no backfill. Set it up on day one. History older than the setup day only comes from the API or the reports, within the 16-month limit, so pull that history now and store it (MEA-056).

2. **Analytics: confirm the conversion exists and fires.**
   - Define the conversion with the client. Practitioners recommend checking that the site tracks at least one key event, that it still fires after releases, and that campaign UTMs are in place before any conversion work. In one 100-site sample, 45 sites tracked no key event at all (MEA-070).
   - Test each key event yourself in the analytics property and record the date and result (MEA-070).

3. **Analytics: set alerts, because lost data cannot be recovered.**
   - Data a broken or removed tag never sent is gone. GA4 custom insights can flag anomalies and email named recipients, and suggested insights work only once someone creates them (MEA-081).
   - Propose two alerts: an anomaly insight on daily event count, and a separate alert for a steep week-over-week drop in users. One analytics author uses a drop of about 80% for the second, because anomaly emails that fire several times a week get ignored. Agree the threshold and the recipients with the client (MEA-081).
   - Add a tag check to the release routine: after each release, confirm the tag and the key events still fire (MEA-070, MEA-081).

4. **Analytics: know how much of the data is modelled.**
   - GA4's reporting identity decides how users are counted: Blended uses User-ID, then device ID, then modelling. Observed uses User-ID and device ID without modelling. Device-based uses the device ID only. Google states the choice does not change data collection and can be switched back at any time. With advanced consent mode, tags send cookieless pings after a visitor declines, which Google uses for modelling (MEA-080).
   - To tell the client how much of its user count is modelled, compare the same report under Blended and under Observed, then switch back. The setting changes the reports of every user of the property, so agree the moment with the client first and never leave it changed (MEA-080).
   - Record the consent setup and the modelled share in the setup notes, so later reports can say which numbers are observed and which are modelled (MEA-080).

5. **AI traffic: capture what referrers miss.**
   - Practitioners report that referrer data misses most AI influence, which lands as direct or dark traffic. GA4's default AI Assistant channel exists only since 2026-05-13 and excludes Google's AI Overviews and AI Mode, ChatGPT links carry a utm_source, and assistants inside office apps or in-assistant checkouts often pass no referrer. Set up reporting so AI referrals read as a lower bound (MEA-066).
   - Recommend a "how did you hear about us" field on lead and checkout forms, with an AI assistant option and a free-text field for the prompt. Report self-reported AI leads next to AI referral sessions (MEA-066).
   - Set up a segment for sessions with implausible session counts or zero engagement, so they can be reported apart from human trends. One analytics author saw assistants that render JavaScript, and browser extensions that drive a tab, show up in GA4 as human sessions. Treat this as a hypothesis to check on the site (MEA-079).

6. **Logs: count crawlers where analytics cannot see them.**
   - Google states that Google Analytics excludes known bots and spiders automatically, that this cannot be disabled and that the excluded volume cannot be seen. Analytics is therefore no source for crawler activity, AI crawlers included. Arrange access to server or CDN logs and count crawler visits there (MEA-078).
   - Do not read missing analytics hits as proof that assistants never read a page. One analytics author found an assistant fetching a page without running JavaScript and through a cloud proxy, so client-side analytics recorded nothing. User agent strings do not separate these cases reliably. Test it: ask the assistant to fetch a page and find the request in the server or CDN log (MEA-079).
   - The same author uses an outside traffic reference that sees requests at the proxy layer to compare AI crawl volume. That is one person's practice, not a requirement (MEA-079).

7. **Local businesses: track calls.**
   - Practitioners recommend call tracking with first-time callers as the outcome metric for local businesses, because click data in Search Console and the Business Profile is noisy. Set it up before local work starts, so ranking changes can be read against calls and leads (MEA-069).

8. **Start the change log on day one.**
   - Practitioners recommend a dated log of every content, template and technical change per URL, with the reason and the starting position. Log internal links and newly won external links too. One practitioner who runs automated title rewrites admits he cannot tell whether a gain came from the rewrite, a new link or freshness when such changes go unrecorded (MEA-057).
   - Review each entry after about three months and read ranking charts against the log (MEA-057).
   - In larger companies, watch the titles and H1s of top pages, because other teams change them for promotions. Attach the clicks or revenue at risk when you escalate a change (MEA-057).

## Decision rules

- **No key event tracked.** Stop conversion work and fix tracking first. Conversion optimisation without a working event cannot be judged (MEA-070, C).
- **Bulk export not running.** Switch it on now. Every day without it is history that later depends on the 16-month limit (MEA-056, A).
- **Analytics shows no AI crawler or assistant visits.** Not evidence of absence. Google states known bots are excluded from analytics (MEA-078, A). Check server or CDN logs. The assistant-fetch observation is one author's report (MEA-079, D).
- **Low AI referral numbers (dispute, MEA-066, C).** One side of practitioners reads them as proof that AI search is a minor channel. The other reads assistants as a brand channel whose influence referral data cannot show. Action: measure both. Keep AI referrals as a lower bound and add the self-reported source field.
- **Changing the GA4 reporting identity.** Only with the client's agreement, only to measure the modelled share, and always switched back (MEA-080, C).
- **Alert thresholds.** The 80% week-over-week drop is one author's choice (MEA-081, C). Pick a threshold the team will act on and that does not fire several times a week.
- **Local outcome metric.** Calls and leads over clicks while click data is noisy (MEA-069, C).

## Output

Hand back a setup audit with one row per component: Search Console access and data lag, bulk export, key events and UTMs, alerts, reporting identity and consent, AI referral reporting and self-reported source field, server or CDN log access, call tracking (local only), change log.

Each row carries: status (working, broken, missing, not applicable), the rule ID and its tier in tier wording ("Google states" for A, "practitioners recommend" for C, "one author's report, a hypothesis to test" for D), the evidence seen with date (for example "key event form_submit fired in a test on 2026-12-10"), the fix with an owner, and the date of the next check, which for tags and key events is the next release (MEA-070, MEA-081).

End with the blockers for the first baseline: what must work before any SEO change can be judged, and the date the first complete baseline can start, given the Search Console delay (MEA-005).

## Rules this skill applies

- MEA: MEA-005, MEA-056, MEA-057, MEA-066, MEA-069, MEA-070, MEA-078, MEA-079, MEA-080, MEA-081
- MED: MED-056, MED-085, MED-086, MED-087
