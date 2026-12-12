# OpenClaw Weekly Update

生成时间：2026-12-12T12:38:06.197388+08:00

## Window

- Start: 2026-12-11T12:38:06.197388+08:00
- End: 2026-12-12T12:38:06.197388+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 316
- Releases in window: 4
- Stable releases in window: 2
- Beta releases in window: 2
- Repo stars at scan time: 396026
- Repo forks at scan time: 83162

## New Capability Signals

- **Persistent reasoning:** Add a Persistent reasoning level for GPT-6.3 Astra in Codex and on the direct OpenAI Responses API, including worker environments. Fixed-effort routes keep their existing levels, and Astra follows GPT-6.2's context limits when the account lists only the model ID (#218602, #218613) Thanks @VACInc, @RomneyDa, and @vyctorbrzezowski. [v2026.12.10]
- Chat: Send selected passages from a conversation to Home as comments, start a live Talk conversation from New Session, and see when the prompt cache expires from the composer or /usage (#216705, #215745, #217351; related #216677, #215743) Thanks @vyctorbrzezowski, @jacobtomlinson, and @obviyus. [v2026.12.12-beta.1]
- Workers: Apply Gateway tool hooks to placement calls, including interactive approvals, cancellation, and trusted parameter changes (#210947, #214631) Thanks @freeqaz. [v2026.12.12-beta.1]
- Models: add Anthropic Sonnet 5.5 and Haiku 5.5 profiles, and let model profiles supply Tool Search defaults. (#211591, #211593, #210863) Thanks @vincentkoc. [v2026.12.9-beta.1]
- feat(ci): allow routine dependency updates by Maintain authors (#218817)
- feat: take a heap snapshot of one Gateway worker (#218442)
- feat: support Astra Persistent reasoning across OpenClaw runtimes (#218671)
- feat: switch chat dictation when installing a voice plugin that requests it (#218652)
- feat(plugin-sdk): expose international phone number formatting (#218679)
- feat: let plugins use the host’s utility model for completions (#218600)
- feat: retry at usage reset only in the active chat (#215085)
- feat(qa): compare Knowledge corrections across builds (#218507)
- feat: archive completed trajectories before retention trims them (#218329)
- feat(state): add the session inbox table for owed session deliveries (#218362)
- feat: link to plugin categories and shelves on the Plugins page (#218219)

## Important Fixes And Hardening

- Performance: Reuse the cached OpenAI prompt prefix across new sessions and retain less prompt memory after chat turns (#217746, #217684) Authored by @steipete. Thanks @obviyus. [v2026.12.12-beta.1]
- fix: keep the saved thinking level in New Chat when providers share a model ID
- fix: keep automations within their requester’s access (#215545)
- fix: account for managed media in the Feishu delivery test
- fix: warm dependencies after source-only sandbox starts (#218848)
- fix: show saved replies when a slow chat reconnects (#217655)
- fix(ui): recover from WebSocket errors while opening (#218104)
- perf(gateway): send compact tool progress to clients that opt in (#218257)
- fix(tts): use the configured fallback when a reply's speech model fails (#218800)
- fix(knowledge): retain recall catalogs across idle periods (#218834)
- fix(ios): avoid a Tools warning when opening a new chat (#218752)
- fix(qa): stop requiring duplicate goal-completion replies (#218596)
- fix(reply): tie queued follow-up typing to its reply operation lifecycle (#217321)
- fix(gateway): release session row JSON after event fanout (#218814)
- fix: deliver ClickClack replies to a message inside a thread (#217909)

## Releases This Week

- `v2026.12.10` | stable | 2026-12-12T03:48:37Z | openclaw 2026.12.10
- `v2026.12.12-beta.1` | beta | 2026-12-12T02:44:01Z | openclaw 2026.12.12-beta.1
- `v2026.12.9` | stable | 2026-12-11T21:59:42Z | openclaw 2026.12.9
- `v2026.12.9-beta.1` | beta | 2026-12-11T05:14:12Z | openclaw 2026.12.9-beta.1

## Most Active Change Scopes

- `fix`: 126
- `ui`: 20
- `gateway`: 14
- `agents`: 14
- `feat`: 9
- `improve`: 8
- `acpx`: 8
- `docs`: 7
- `release`: 6
- `ci`: 5
- `ios`: 5
- `sessions`: 5

## Recent Commit Headlines

- 2026-12-12T04:32:22Z | fix: keep the saved thinking level in New Chat when providers share a model ID
- 2026-12-12T04:30:55Z | fix: keep automations within their requester’s access (#215545)
- 2026-12-12T04:30:45Z | fix: account for managed media in the Feishu delivery test
- 2026-12-12T04:30:37Z | fix: warm dependencies after source-only sandbox starts (#218848)
- 2026-12-12T04:27:40Z | fix: show saved replies when a slow chat reconnects (#217655)
- 2026-12-12T04:26:30Z | fix(ui): recover from WebSocket errors while opening (#218104)
- 2026-12-12T04:26:20Z | perf(gateway): send compact tool progress to clients that opt in (#218257)
- 2026-12-12T04:21:34Z | chore(ci): check the payloads sent to ClawSweeper
- 2026-12-12T04:20:55Z | fix(tts): use the configured fallback when a reply's speech model fails (#218800)
- 2026-12-12T04:12:32Z | fix(knowledge): retain recall catalogs across idle periods (#218834)
- 2026-12-12T04:09:55Z | fix(ios): avoid a Tools warning when opening a new chat (#218752)
- 2026-12-12T04:07:43Z | feat(ci): allow routine dependency updates by Maintain authors (#218817)
- 2026-12-12T04:07:37Z | fix(qa): stop requiring duplicate goal-completion replies (#218596)
- 2026-12-12T04:05:28Z | fix(reply): tie queued follow-up typing to its reply operation lifecycle (#217321)
- 2026-12-12T04:02:39Z | fix(gateway): release session row JSON after event fanout (#218814)
- 2026-12-12T04:01:46Z | fix: deliver ClickClack replies to a message inside a thread (#217909)
- 2026-12-12T04:01:43Z | chore: check which run the Gateway saves between automation attempts
- 2026-12-12T04:01:39Z | fix: deliver an ACP child's completion to a busy parent after a progress burst (#217900)
- 2026-12-12T03:57:53Z | docs: add 2026.12.10 patch release notes and changelog (#218833)
- 2026-12-12T03:55:23Z | fix: clear stale exports from the main dependency check (#218341)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
