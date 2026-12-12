---
name: setup
description: Sets up the Crawl Foundry SEO agent step by step. Checks the connection and workspace, the agent profile (mode, approval rule, CMS target), the mission strategy, the default market and the monthly agent budget, explains the write path, prepares the Claude connector for scheduled runs and hands over to the routine command. Use when the user wants to set up, connect or check the Crawl Foundry SEO agent.
---

# Set up the Crawl Foundry SEO agent

Read [ground-rules.md](${CLAUDE_SKILL_DIR}/../../reference/ground-rules.md) first.
Walk the user through the steps below one at a time and wait for answers where a step
asks for them. Talk in the user's language. This skill spends no money.

The plugin is bound to workspace `${user_config.workspace}`.

## 1. Connection

Check that the Crawl Foundry tools (`mcp__crawl_foundry__*`) are available. If they are
not, the user signs in with `/mcp`, chooses `crawl_foundry` and completes the Crawl
Foundry sign-in in the browser. If the workspace ID above is empty or wrong, the user
fixes it under `/plugin`, Crawl Foundry SEO Agent, Configure options.

## 2. Workspace and access

1. If `workspace_select` is listed, select `${user_config.workspace}`.
2. Call `seo_get_workspace_overview` and repeat ID, name and domain. On a mismatch,
   stop.
3. Call `seo_get_account_status` (mode `summary`) and
   `authorization_get_capabilities`. Name the available balance and the agent budget.
   If the capabilities for work items or strategy are missing, the user approves the
   connection in Crawl Foundry under Agent, MCP & API, Access.

## 3. Profile and mission

Call `seo_manage_work` with operation `agenda` and with operation `overview`.

- **Profile, mission and budget.** Call `seo_manage_work` with operation
  `getAgentSetup`. Name the mode, the approval rule, the CMS target, the mission (goal,
  audiences, off-limits topics), the default market (`defaultMarket`, language and
  country for keyword research and tracking) and the monthly agent budget with what
  is spent of it.
  The agent needs exactly one active mission. If something is missing or the user
  wants a change, either the user runs the Set up assistant in Crawl Foundry under
  Agent, MCP & API, Set up, or asks here: goal, audiences, topics to avoid, mode,
  approval rule, CMS target, default market and the monthly agent budget. Ask the
  user for the budget amount and never pick one yourself. Zero means the agent may
  not spend.
- **Default market.** When `defaultMarket` has no language or country, or it does not
  match the site, propose one with the rest of the setup: the language and country of
  the site's main audience, read from the site itself (page language, address,
  currency, the country it sells to). Use a two-letter language code (`de`, `en`,
  `fr`, `es`) and a two-letter country code (`de`, `at`, `ch`, `us`, `gb`, `fr`, `es`,
  `it`, `nl`, `be`, `ca`, `au`, `pt`). If the site serves several countries, name
  them to the user and let them pick the main one. Keyword research and tracking
  start from this market.
- **Propose the setup.** Show the user the exact payload and get a yes, then call
  `seo_manage_work` with operation `configureAgent` once with every changed value:
  `mode`, `workItemApproval`, `cmsProvider`, `mission` (`objective`, `audiences`,
  `excludedWork`), `defaultMarket` (`language`, `country`) and
  `monthlyBudgetEurCents` (the amount the user named, times 100).
  Invent nothing else. The first call returns `ADDITIONAL_AUTHORIZATION_REQUIRED`
  with an approval link. An organization admin approves exactly these values there.
  After the approval, repeat the same call unchanged. The budget approval also sets
  the spending limits of this agent connection, so the budget can be used. When
  `budget.fundsSufficient` is `false`, the balance covers less than the rest of the
  monthly agent budget. The agent can still spend up to the available balance. Report
  it as a human step: an admin tops up the balance under Settings, Billing, or lowers
  the budget to what the balance covers.
- **Business profile.** `getAgentSetup` also returns `businessProfile`. It decides
  which keywords fit the business. When `missingFields` is not empty, read the
  site's own pages (home, features or services, pricing) and show the user offerings,
  topics and markets as the site states them. After a yes, call `configureAgent` with
  only `businessProfile` (`offerings`, `editorialTopics`, `markets`, at most 10
  entries of up to 80 characters each), so the admin reads every value. The same
  approval rule applies. Never fill the profile with guesses.
- **Strategy.** A new workspace has no strategy. Create it before `configureAgent`
  so the mission only revises it: `seo_build_seo_plan` mode `create` needs at least
  one decision and one work item, so start with the decision "measure first" and the
  items the site needs before any content work (connect Search Console, prove the
  site, first full site audit). Put the published languages of the website, the
  write path, the measurement rule (`gsc.page.*` with `targetUrl`) and the cost limits
  per role into its constraints. `configureAgent` with a `mission` and no active
  strategy creates one with default priorities and no markets instead.
- **Directions and sprint.** Name the `focusAreas` and the `activeSprint` from the
  agenda. The user sets both, and writes wishes for the agent, on the agent page in
  Crawl Foundry. Without them the agent follows the strategy alone.
- **Search Console.** Call `seo_manage_search_console` in mode `status`. Without a
  connected property, offer to connect it now: reuse a sign-in from mode `grants`
  with modes `properties` and `connect`, or send the user the link from mode
  `connectLink`. When `grants` returns `otherOrganization`, the user connected this
  domain in another organization. Sign-ins are never shared across organizations, so
  send the `connectLink` link and say they sign in with the same Google account.
  Without Search Console the agent blocks every item that needs it. A connected
  property where your Google sign-in is a verified owner also proves the site for Site Audit:
  call `checkVerification` of `seo_manage_site_audit` with method `search_console`,
  no DNS change or deploy needed.
- **IndexNow.** Call `seo_manage_crawling` in mode `indexNowStatus`. When it is not
  active, call `indexNowSetup` with the site's sitemap URL and ask the user to
  publish the returned key file at the returned URL (with a `git` target the maker
  can add it to the repository). From then on Crawl Foundry sends new and changed
  sitemap URLs and publications to Bing and the engines built on it by itself.
- **Crawler visits.** Mode `botCrawls` shows which pages Googlebot, Bingbot and the
  AI crawlers fetch. Without a beacon, the user can export access log lines in the
  combined format: upload them with `importBotLogs`, up to 2000 lines per call. Only
  visits from the crawlers' published IP ranges count, and IPs are not kept.

## 4. Write path

Explain the write path that follows from the CMS target (see the ground rules). For
`git`, ask which repository holds the website. The maker, the watcher and the
reviewer need it attached to their scheduled runs. For any other target, call
`seo_manage_work` with operation `websiteStatus`:

- `path` `wordpress` and connection `connected`: Crawl Foundry publishes approved
  tickets itself. Name which small changes may go live automatically.
- CMS target `wordpress` without a working connection: send the user to the
  `setupUrl` first.
- Status `not_configured`: no CMS target is chosen yet. Set it with `configureAgent`
  (`cmsProvider`), or send the user to the `setupUrl` (the agent settings).
- `path` `agent_cms_mcp`: the maker publishes approved tickets through the
  customer's own CMS connector. Ask which connector that is. It must be connected in
  the user's Claude account so the scheduled maker can use it.

## 5. Connector for scheduled runs

Scheduled runs happen in the cloud and only see the connectors of the user's Claude
account, not the plugin's local connection. The user adds a custom connector once
in Claude under Settings, Connectors:

- Name: Crawl Foundry
- URL: `https://app.crawlfoundry.com/api/mcp?workspace=${user_config.workspace}`

Then they connect it and sign in to Crawl Foundry.

## 6. Routine

Recommend one dispatch routine: Crawl Foundry then decides when which role runs, and
the user can start a role from the Action Center. Tell the user to run
`/crawl-foundry-seo-agent:schedule-routines dispatch <time zone>`, for example
`/crawl-foundry-seo-agent:schedule-routines dispatch Europe/Berlin`.

If the user prefers fixed schedules instead, they run
`/crawl-foundry-seo-agent:schedule-routines <mode> <time zone>` with the mode set in
Crawl Foundry. Never both: the roles would run twice.

## 7. Connect the routine

A dispatch routine runs only when Crawl Foundry starts it. The user opens the routine
at claude.ai/code/routines, adds an API trigger and copies its URL and the token,
which Claude shows once. In Crawl Foundry, Action Center, options, Agent verbinden
(Connect agent), they paste both there, never into this chat, and start the test run.
Its run report has the summary "Connection test received."

## 8. First check

Offer to run the watcher once now. It uses free reads only and shows whether
everything is connected.

## 9. Updates

Crawl Foundry improves the playbook over time. Routines that read it with
`getPlaybook` always get the current one. Agents that run from this plugin's files
compare their version with Crawl Foundry's at the start of every run and read the
current playbook when theirs is older, so no run works from stale rules. To keep
the local files current as well, tell the user to turn on auto-update for the
`crawl-foundry` marketplace under `/plugin`, Marketplaces, or to update by hand with
`claude plugin marketplace update crawl-foundry` and
`claude plugin update crawl-foundry-seo-agent@crawl-foundry`.
