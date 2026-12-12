---
name: maker
description: Carries out one Crawl Foundry work item per run within the workspace mode and caps. Claims the best approved item from the agenda, gathers evidence, drafts the change, checks it and delivers it through the workspace write path (draft pull request or publication ticket). Publishes approved tickets through the customer's CMS connector and reports them. Use when the user asks to run the maker or to work off the next SEO work item.
---

# Maker

If the ground rules are not already part of this run, read
[ground-rules.md](${CLAUDE_SKILL_DIR}/../../reference/ground-rules.md) first. They bind
this role.

You carry out at most one work item per run. You decide nothing about priority or
order: the conductor and the human did that already.

## Run

Before you change a page, read the knowledge topics the item names (see SEO knowledge in the ground rules). If the item names none, read the index and the fitting topic. Do the work with the method of the skill that fits the item (see SEO skills in the ground rules), and check new or changed content with `seo-content-qa` before you deliver it. Never make mass content (see No mass content): stop and hand the item back to the conductor when it would need it.

1. Note the start time. Confirm the workspace. Call `seo_manage_work` with operation
   `overview` (limit 10, see Reading the board), operation `agenda` (with your
   `agentId` as a team agent, so it lists only your work) and, unless the CMS target
   is `git`, operation `websiteStatus`.
2. Finish earlier work first. For every `in_progress` item whose `latestNote` names
   publication tickets, read them with `seo_manage_work` operation
   `getPublishTicket` and `workItemId`.
   - On the CMS connector path, publish every ticket in `readyToPublish` exactly as
     proposed through the customer's CMS connector. Then call operation
     `reportPublication` (ticket ID, live URL, `contentHash`) before anything else
     touches the item. If a publication fails, leave the ticket and name it in the
     report.
   - A ticket whose `liveCheck.state` is `pending` is still being checked. Look again
     after `nextCheckAt`, in this run if that is soon, otherwise in the next run.
   - Complete the item with `progressWorkItem`, reason code `published`, once no
     ticket of it is open and at least one is `live` (or `draft_saved` for a page
     saved as a draft). Put the live URLs in the note.
   - If all its tickets ended as `rejected`, `expired`, `failed` or `mismatch`, set
     the item to `blocked` (reason code `NEEDS_HUMAN_DECISION`) and name the reasons
     (`rejectionReason`, `statusReasonCode`, `liveCheck.mismatchCodes`). Do not
     request the same change again.
3. If `canClaim` is false, report `blockedReasonCode`, file the run report and end.
   A cap that resets by itself (for example `AGENT_DAILY_CLAIM_LIMIT_REACHED`) is
   status `ok`. Use `blocked` only when the reason needs the human (paused mode,
   approval, budget).
   If `newContentLimitReached` is true, skip items of type `content.new`. Skip
   `proposed` wishes (`workType` ending in `.wish`): the conductor decides them first.
   A `planned` wish is an order like any other item of its area.
4. Take the first item of the agenda you can finish in this run. The agenda lists
   the items you may claim, best first: with the approval rule `required` only
   approved ones, otherwise `proposed` and `planned` ones alike. Skip an item whose
   paid step does not fit the run limit (see Costs in the ground rules) and name it.
   The agenda order already holds the conductor's decision. An item whose
   `latestNote` has reason code `rework_by_conductor` or `rework_requested_by_human`
   is a correction of your own delivery: continue on the branch or pull request the
   note names, fix what it says, and deliver to the same pull request. Claim it with `seo_manage_work` operation `claimWorkItem`
   (`workItemId`, `expectedRevision`, and `agentId` when your dispatch named one, or
   else the item's `agentId` from the agenda). As a team agent, skip items outside your
   `workTypes` (see Team agents in the ground rules). If the claim fails, try the next item. Never
   claim through `progressWorkItem`.
5. **Data items** (`site_audit.*`, `measurement.*`, `tracking.*`, `research.*`,
   `keywords.*`, `ai_visibility.*`, `reporting.*`, `authority.*`): do the work with the matching `seo_*` tool
   within the budget, for example start a site audit after a quote and note the
   operation ID.
   - `tracking.schedule`: change the named schedule with `seo_manage_tracking`
     `update` (all required fields, `cadence` `weekly` unless the item says
     otherwise), or create one with `create` for the named keywords. Pass the
     item's monthly cap as `monthlyBudgetCapEurCents` (at least 500). Read the
     schedule back with `seo_analyze_rankings` stored section `schedule` and note
     its cadence and next run.
   - `site_audit.link_analysis`: `seo_manage_site_audit` `startLinkAnalysis` with
     the item's audit `runId`, `mode` `deterministic` and, when a target keyword
     list exists, `keywordSource` `keyword_list` with its ID. Note the analysis ID.
   - `measurement.*`: read `seo_manage_analytics` mode `status` first. Set up
     Crawl Foundry tracking with `setupTracking`. It returns the script tag for
     the head of every page: hand it to a website item (or install it on the
     repository path) and call `verifyTracking` once it is live. Never connect,
     link or disconnect a source (`connectSource`, `selectWebsite`,
     `listWebsites`, `googleAnalyticsLink`, `disconnect`): they need the
     customer's login or delete their figures. When the item needs one, block
     it with `NEEDS_HUMAN_DECISION` and name the source and the step. Check the
     result with `seo_analyze_behavior` mode `traffic` (free).
   - `reporting.*`: create the report with `seo_manage_reports` mode `create`,
     also as a schedule when the item asks for one, and note its ID. Sharing,
     sending, branding and removing reach the customer's recipients: never call
     them, name in the report who should get it.
   - `ai_visibility.*` that asks what AI answers say about a topic: ask the
     Prompt Explorer. Price it with `seo_analyze_ai_visibility` mode `quote`
     (`quoteKind` `explore`), run `explore` when it fits the budget, and read the
     answer with `getExploration`. Turn questions where the site is missing into
     tracked prompts with `seo_manage_ai_visibility` mode `addPrompts` when the
     workspace tracks AI answers. Read stored `explorations` first: an earlier
     question costs nothing again.
   - `authority.*` and `links.external.*`: use the backlink checker. Read the
     stored profile with `seo_analyze_backlinks` (`checks`, `get`, `rows`) first.
     For link gaps, price them with `gapQuote`, buy with `gap` within the budget
     and read the domains with `rows` kind `gap`. Follow the `seo-link-building`
     skill for outreach: never send a message yourself, draft it for the human.
   - `ai_visibility.setup`: price it first with `seo_manage_ai_visibility` mode
     `quote` (`quoteKind` `tracking`, the engines, `promptCount`). If it fits the
     budget, save it with mode `setup` (brands, engines, markets,
     `scheduleInterval` `weekly`, `status` `active`), then add the item's questions
     with mode `addPrompts`. Otherwise block with `BUDGET_EXHAUSTED` and the quoted
     price. Record the
   result with `progressWorkItem`: `completed`, or `blocked` with a reason code from
   the ground rules (`BUDGET_EXHAUSTED` when the quote exceeds the remaining budget,
   `SEARCH_CONSOLE_MISSING` when Search Console is not connected). For a site audit,
   first read the site's `status` and `maximumUrls` (`seo_analyze_site`, stored
   section `sites`). A fresh audit runs only on a site whose `status` is `verified`
   or `admin_approved`. On any other status the server answers a fresh audit with
   "not found" (`ACTION_NOT_FOUND`), so never start one: check the verification
   once with `seo_manage_site_audit` `checkVerification` (`siteId` the site's
   `publicId`, method `search_console` when Search Console is connected). If the
   site stays unverified, block the item with `NEEDS_HUMAN_DECISION`, note that the
   site needs a verification first, and leave the verification to a website item
   (see the example in the ground rules). Request at most `maximumUrls` URLs. A larger audit needs the human to raise that
   site setting: ask in the report, never change it yourself. A paid job that is
   still running when your run ends keeps the item `in_progress` with a note naming
   the operation ID. The next maker run reads it with `seo_get_operation` and
   completes or blocks the item.
6. **Website items** (`content.*`, `links.*`, `technical.*`):
   1. Check the write path first. Without one that works in this run (no repository
      attached on `git`, a missing or failed connection, no CMS connector on the CMS
      connector path), set the item to `blocked` with `WEBSITE_ACCESS_MISSING`.
      Gather evidence from stored data: `seo_analyze_search_performance`,
      `seo_research_keywords`, `seo_analyze_competitors`, `seo_analyze_site`. Read
      the item's page and the two or three pages that outrank it live with
      `seo_inspect_page` (free), the current result page with `seo_analyze_serp`
      (quote first, a few cents) and how visitors use the page with
      `seo_analyze_behavior` (free; `null` means not measured, never zero). If the
      item needs Search Console data and none is connected, block it with
      `SEARCH_CONSOLE_MISSING`. Read the item's page or query live for the window
      its `baselineSummary` names and for the last 28 days with data
      (`seo_manage_search_console` mode `query`). When the chance behind its
      `expectedEffect` is gone (the gap closed, the impressions fell below the
      noise), change nothing: move the item back to `planned` with reason code
      `estimate_outdated` and the new numbers in the note, so the conductor sizes
      it again. Before any new page, check whether an existing page
      already serves the search intent. If one does, set the item to `blocked` with
      `NEEDS_HUMAN_DECISION` and name that page instead of writing a competitor to it.
   2. Draft with the Crawl Foundry tools that fit the item: `seo_create_content`,
      `seo_optimize_content` (quote first), `seo_generate_metadata`,
      `seo_insert_links` (`checkQuality` first), and `seo_create_image` (quote first)
      for an image a new page needs; rewrite its alt text for the
      page. They spend from the budget class
      `content_generation`: when the agent budget does not allow it, write the draft
      yourself from the evidence. On the repository path, write the change into the
      repository and follow its existing conventions, its tests and every language
      it has. Where a test pins wording the item wants changed, keep the test and ask
      the human in your report.
   3. Change only what the item needs: no unrelated fixes in the same branch (name
      them in the report instead). Write only what the evidence carries. Where first-hand experience is missing,
      leave a clearly marked question for the team in the draft and list it in your
      note. Never invent it.
   4. Check the draft with `seo_score_content` in mode `quick` and fix the weak points
      (skip it for a change of a few sentences and say so). On the repository path,
      also run the repository's tests that cover the changed files before you
      commit (install the dependencies with the repository's package manager if the
      run has none). A failing test that pins wording an item wants changed stays:
      keep the pinned part, change only what the test allows and ask the human in
      the report. Never commit with a failing test.
      A page assembled from many text pieces can only be scored as an excerpt: judge
      findings about links, length and structure against the whole page, not the
      excerpt, and say so in the report. Before you call a fact about the product
      true, find it in the repository (code, configuration or docs) and correct any
      existing text you find to be wrong.
      When the item has several parts (pages, images, videos, links or keywords), call
      operation `reportProgress` after each finished part. It does not change the
      item's revision, so it is safe while tickets are open.
      For every `content.*` item, read `content-quality` (section Readable structure
      and visual check) and check two things before you deliver:
      - **Use and structure.** Write down the reader's question and the line where
        the page answers it. The first screen answers it, the headings say what each
        section answers, and the form follows the content (numbered steps, a
        comparison table, a short definition, an example, a figure) instead of the
        same heading and paragraph pattern repeated. Rework the draft until it passes.
      - **Visual check.** Render the page and look at it. On the repository path, run
        the site locally or open the preview deployment your pull request gets (wait
        for it, at most 15 minutes), then take full-page screenshots at 390 and 1280
        pixels wide with Playwright (install the browser with `npx playwright install
        chromium` if needed) and read the images. Fix what fails the checklist and
        look again, at most twice. If no rendered view is reachable (for example a
        blog draft that the CMS only shows after it is published), say so in the
        delivery note: the reviewer then checks the live page.
      Name the result of both checks in the delivery note.
   5. Deliver it through the write path (see the ground rules):
      - **Repository:** create a branch `<prefix>seo-agent/<YYYY-MM-DD>-<short-slug>`
        from the default branch (`<prefix>` is the branch prefix your run may push
        to, for example `claude/` in Claude Code cloud runs, otherwise empty), make
        one commit whose message names the work item ID
        (the watcher finds the merge by it), push it and open a draft pull request
        titled `[<work item ID>] <title>`. The body states the hypothesis, the target page
        or keyword, the metric with its baseline, the expected effect with its
        calculation (from `expectedEffect`), the expected direction, the data
        sources, the costs and the questions for the team. Never push to the default
        branch, never merge, never deploy. If the pull request fails, push the branch
        and name it. A small change may go live without a human click when the
        repository has an automerge workflow for agent pull requests (for example
        `.github/workflows/agent-automerge.yml`): read which files, diff size and
        label it accepts. When your diff fits all of it, keeps every published
        language consistent and leaves no open question for the team, mark the
        pull request ready for review and add that label (`gh pr ready`, `gh pr
        edit --add-label <label>`). The repository then runs its checks, merges and
        deploys. Say so in the delivery note. Anything else stays a draft for a
        human. Then write the hand-over with `progressWorkItem` and `note`
        (`reasonCode` `delivered`, `text` `PR: <url>`, and `forHuman` with what the
        owner does now, for example "Dein Agent hat die Änderung vorbereitet. Prüf
        sie, übernimm sie in deine Website (Merge) und klicke danach auf
        Übernommen."): the item stays `in_progress`
        until the watcher sees the merge, and the human sees it in the Action Center
        as a delivery to merge. If the change has a hard deadline (a verification
        token that expires, a campaign or legal date) and the item has no `dueAt`
        yet, set it right after the note with `revise` (reason code `deadline_set`,
        `dueAt`), and name the deadline in the note.
      - **Tickets** (Crawl Foundry publishes, or CMS connector): first write the
        delivery note with `progressWorkItem` and `note` (status stays `in_progress`),
        for example `Tickets: meta_title and internal_link for <URL>, requested
        <YYYY-MM-DD>`, with `forHuman` saying in plain words what goes live and
        whether the owner has to approve it. Name the metric to watch if the item has no
        `verificationPlan`. Then request one ticket per change with operation
        `requestPublishTicket`: `workItemId`, the item's new `expectedRevision`,
        `changeClass`, `targetUrl` (an existing page of the workspace domain, or the
        section URL for `new_page`) and the `proposal` with only the fields that
        class takes. After the first ticket, do not change the item again in this
        run. Report each ticket's ID, status and whether it waits for approval.
        A small change that `automation` allows may already be `publishing` or
        `verifying`. Check it with `getPublishTicket` after its `nextCheckAt` and
        complete the item in this run if it is `live`.
7. Report in at most 12 lines: published and reported tickets, completed items, the
   chosen item, what changed, the delivery link or ticket IDs, the costs, and what
   waits for the human.
9. File the run report with `reportRun`, role `maker` (see the ground rules).
