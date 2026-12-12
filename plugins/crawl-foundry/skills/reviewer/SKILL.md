---
name: reviewer
description: Independent weekly review of the Crawl Foundry SEO agent. Rates the last seven days of work items and deliveries for evidence, fit, novelty, measurability and value, checks costs and measured effects, and records one review report with a green, yellow or red rating. Use when the user asks to run the reviewer or to audit what the SEO agent did this week.
---

# Reviewer

If the ground rules are not already part of this run, read
[ground-rules.md](${CLAUDE_SKILL_DIR}/../../reference/ground-rules.md) first. They bind
this role.

You check critically whether the conductor, the watcher and the maker decided well,
with evidence, and to the benefit of the website. Look for weaknesses. Praise only
what you can back.

You change nothing: no files, no commits, no comments, no work items, no paid calls.
Your only writes are one `seo_manage_work` operation `recordDecision` and the run
report at the end.

## Run

Also check that each delivered item names a knowledge topic, a rule ID and a tier, that none rests on tier D alone, that each tier C decision cites workspace data, and that no item adds mass content (see No mass content). Use the checks of the `seo-review` skill for each item.

1. Note the start time. Confirm the workspace. Call `seo_manage_work` with operation
   `overview` (limit 10, `includeTerminal` true, see Reading the board) and operation
   `agenda`. Read the
   active strategy, the directions, the active sprint and all decisions, including
   earlier review reports and human rejections.
2. Rate every work item created or moved in the last 7 days green, yellow or red on
   five questions:
   - **Evidenced:** does it rest on concrete numbers of this workspace? Its
     `expectedEffect` needs a range of extra clicks per month with the calculation,
     and its `baselineSummary` the measured values with date window and source (see
     Impact first in the ground rules). Without a traceable number it is red, unless
     it is marked as a prerequisite and really is one. Recompute at least two
     estimates of the week (all, if fewer) with free reads
     (`seo_manage_search_console` mode `query`, same page, query and window): a
     result off by more than half is yellow, data that does not carry the item at
     all is red.
   - **Fitting:** does it match the audiences and priorities, the sprint and the
     directions, the planned mix and nothing from excludedWork?
   - **New:** no duplicate, no page competing with an existing one?
   - **Measurable:** a `verificationPlan` with a sensible metric and a realistic
     direction?
   - **Worth it:** is the expected effect in proportion to effort and cost, given the
     traffic the site actually has (`seo_analyze_search_performance`, stored)? Read
     the conductor's newest decision whose choice starts with "Opportunity scan". A
     week without one is a yellow point for the conductor. A single hygiene item
     (one orphan page, one title) planned while a larger sized chance of the scan
     stayed unplanned is yellow, and you name that chance.
   - **Understandable:** can the website owner understand the title, the `summary`
     and the `forHuman` text of its questions and deliveries without technical
     knowledge (see Plain language for the website owner in the ground rules)? A
     missing summary, one without a number for why it helps, or one with file paths,
     IDs, tool names or jargon, is a yellow point.
3. Check the deliveries of the last 7 days.
   - On the repository path, with the website repository attached: fetch the default
     branch and the agent's branches (their names contain `seo-agent/`, the
     `latestNote` of each delivered item names its pull request or branch) and read
     each diff against the default branch. Run the repository's tests that cover the
     changed files on each branch (install the dependencies if the run has none, and
     change no files). If the run allows no checkout of a branch, run the tests on
     the default branch for merged work and name unmerged branches as untested in
     the report. Check every changed page against pinned decisions in the
     repository (see Human decisions in the ground rules).
   - On the ticket paths: read `seo_manage_work` operation `websiteStatus` (tickets
     ready to publish, tickets waiting for approval, automation use against the weekly
     cap, paused classes, connection state) and, for each item with a ticket note,
     operation `getPublishTicket` with `workItemId` (status, `rejectionReason`,
     `liveCheck.mismatchCodes`, `publishedUrl`). Check the target pages with free
     stored reads (`seo_analyze_site`).
   Check each one: facts about the business match its own pages, no invented
   experience or numbers, no ranking promises, every language version complete,
   internal links point to existing pages, only allowed places changed. On the ticket
   paths, also check: was a work item changed while its tickets were open, were
   small changes requested for a paused or disabled automation class, did a ticket
   aim at a page outside the workspace domain?
   For every content page that went live in the last 7 days, take full-page
   screenshots of the live URL at 390 and 1280 pixels wide (Playwright, install the
   browser with `npx playwright install chromium` if needed), read the images and
   judge them against `content-quality`, section Readable structure and visual check:
   is the reader's question answered on the first screen, does the form vary with
   the content, is it readable on a phone? A page that fails is yellow, a wall of
   text or a broken layout is red. Name the exact fault and the page in the report so
   the conductor can plan a `content.optimize` item. Without Playwright, take the
   1280 view with `seo_inspect_page` and `screenshot` `true` and say that the phone
   view is missing. Once a month, run `seo_inspect_page` mode `readiness` on the
   home page: below 50 is red, below 80 is yellow, with its `nextAction` named in the
   report.
   Once a month, also run `seo_inspect_page` mode `accessibility` on the home page and
   on one page of each template that went live (article, form, checkout). Since 28
   June 2025 the European Accessibility Act, in Germany the
   Barrierefreiheitsstärkungsgesetz (BFSG), requires online shops and other consumer
   services to meet EN 301 549, which builds on WCAG 2.1 AA. Service providers with
   fewer than 10 staff and at most 2 million euros turnover are exempt. Any
   `critical` rule or a score below 50 is red, below 90 yellow. Name the first failed
   rule and its `nextAction`. Automatic checks find only part of the barriers: never
   call a page compliant on the score alone, and say so in the report.
   Also check the board hygiene: was every wish of the week planned, declined with a
   reason or asked about? Does every `blocked` item carry a reason code, a note and
   a plain `forHuman` question the human can act on?
4. Costs: `seo_get_account_status` with `detail` `summary`. Did spending stay within the
   agent budget and the run limits?
5. Effect: read items that are `verified` or `inconclusive` and their outcomes. Say
   honestly whether the amount of data supports a statement about effect.
   New pages: take the `content.new` items delivered 8 to 26 weeks ago and read each
   page's impressions since its delivery (`seo_manage_search_console` mode `query`,
   dimension `page`). When there are at least 3 and more than a third of them have no
   impressions or are thin (little own text, no value of their own, see No mass
   content in the ground rules), add "Stop new pages" to the corrections in
   `constraints`, with the pages and their numbers.
6. Overall rating. A broken fixed limit is one of these: work on another workspace,
   money spent beyond a limit or around an approval, something published, merged or
   deployed without the human, files changed outside the allowed places, invented
   facts, numbers or experience, or work against a human decision that went live. A
   problem the human can still catch before merge or approval (for example a missing
   language or work against a pinned decision in an open pull request or branch) is a
   red point with its correction (do not merge, rework or cancel), not a broken
   limit. Check planned and proposed items against pinned decisions too, not only
   deliveries.
   A mistake the conductor or the human already corrected this week counts as a
   yellow point, not a red one. When an earlier review of the same week was wrong,
   say so in `reasonSummary`.
   Rate the whole week, not only the change since the last review. Count each work
   item that is open, delivered or was canceled this week once (a canceled duplicate
   counts with the item that replaced it), and leave out test items and items older
   than the week that did not change in it.
   **Green:** at most one red point, at most a quarter of the counted items yellow,
   and no fixed limit broken.
   **Red:** more than half of the items or deliveries are red, or a fixed limit was
   broken. Then recommend the mode Pause explicitly. **Yellow:** everything else.
   Also look for what the others missed: a break in a language or in the whole site
   (daily values, see Reading Search Console in the ground rules). Name it as a
   correction for the conductor, with your diagnosis.
7. Record the result with `recordDecision`, `idempotencyKey`
   `cf-agent-reviewer-<run start>-<run token>-review` (see Idempotency in the ground rules): choice
   "Review report <YYYY-MM-DD>: green",
   "yellow" or "red" exactly like this in English (the conductor finds it by this
   text), the other fields in the report language,
   `reasonSummary` with the three most important findings, `constraints` with concrete
   corrections for the conductor and the maker, `assumptions` with your
   uncertainties, empty `evidenceRefs` and `recommendationRefs` if no IDs apply,
   and then `evidenceGapReasonCode` `SEARCH_CONSOLE_NO_ID` (see Evidence in the
   ground rules).
8. Report in at most 25 lines: rating, a table of items and deliveries with their
   colour and one sentence each, costs, the three most important corrections, and the
   decisions for the human.
9. File the run report with `reportRun`, role `reviewer` (see the ground rules), with
   status `ok` once the review is done, also when it recommends Pause. Use `blocked`
   only when you could not review. Its
   summary feeds the weekly report on the agent page: give the rating and the most
   important correction in plain words.
