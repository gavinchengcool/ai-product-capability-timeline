# OpenClaw Weekly Update

生成时间：2026-11-30T03:36:44.006291+08:00

## Window

- Start: 2026-11-29T03:36:44.006291+08:00
- End: 2026-11-30T03:36:44.006291+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 476
- Releases in window: 3
- Stable releases in window: 2
- Beta releases in window: 1
- Repo stars at scan time: 395433
- Repo forks at scan time: 83032

## New Capability Signals

- feat: choose where automations run (#201285)
- feat(ios): show messages with many images as a stack that opens the whole gallery (#207679)
- feat(huggingface): offer optional Hub tools alongside inference
- improve: do less work when a new Gateway log line arrives (#208163)
- feat: find Knowledge records when a question has an extra word or a different word form (#206642)
- feat(ui): offer Add to Home agent when Home sidebar is open (#207773)
- feat: let Knowledge add someone's email or other alias to a page without rewriting it (#207881)
- feat: let Knowledge learn from your Gmail through Composio (#207266)
- feat(workboard): choose which sessions appear on a board (#207781)
- feat(clawrouter): consume qualified native memory embeddings (#191874)
- feat(workboard): hide sessions and filter subagents per board (#207744)
- feat(ios): show provider account details and supported actions (#207480)

## Important Fixes And Hardening

- Security and credentials: keep other agents’ credentials during secrets migration, preserve configured CA trust through nested secrets egress proxies, and keep a disabled browser off when only hardening relay authentication. (#198880, #206439, #203137) Related #196381, #135955, #202959 Thanks @RomneyDa, @dananotech, @JD8855122, and @mulderp82. [v2026.12.1-beta.2]
- fix(gateway): start under a group-writable HOME when file logs are unavailable (#208499)
- fix: check recorded automation owners before running (#201287)
- fix: keep unrelated tools running when a batch hits the repeat limit
- fix: avoid waiting for immutable update records during Gateway startup (#208471)
- fix: keep Matrix DM replies in the original thread (#208128)
- fix: ask for an agent before Linux Quick Chat sends (#208431)
- fix: preserve child completion inputs across Gateway restarts (#208367)
- fix(android): avoid scanning system CAs before pinned Gateway connections (#208425)
- fix: dismiss passkey prompts from the remote Browser panel (#208407)
- fix: keep plugin migrations out of early update preparation (#208473)
- fix(gateway): keep the access-loss notice out of a reset conversation (#208495)
- fix(macos): recover credentials from the legacy app directory (#208315)
- fix(ui): keep desktop chat Details from failing after shell recovery (#208485)
- fix: tell sessions_send notify callers when the target's event queue is full (#208411)

## Releases This Week

- `v2026.11.12` | stable | 2026-11-29T05:53:09Z | openclaw 2026.11.12
- `v2026.12.1-beta.2` | beta | 2026-11-29T18:58:37Z | openclaw 2026.12.1-beta.2
- `v2026.11.11` | stable | 2026-11-29T00:48:37Z | openclaw 2026.11.11

## Most Active Change Scopes

- `fix`: 196
- `ui`: 54
- `gateway`: 33
- `improve`: 16
- `infra`: 15
- `agents`: 14
- `ios`: 11
- `workboard`: 8
- `release`: 6
- `update`: 6
- `qa`: 6
- `test`: 6

## Recent Commit Headlines

- 2026-11-29T19:35:27Z | test(gateway): remove unused steering cancellation default (#208173)
- 2026-11-29T19:34:56Z | chore(release): close out 2026.11.12 on main (#208158)
- 2026-11-29T19:34:50Z | fix(gateway): start under a group-writable HOME when file logs are unavailable (#208499)
- 2026-11-29T19:33:36Z | fix: check recorded automation owners before running (#201287)
- 2026-11-29T19:32:17Z | fix: keep unrelated tools running when a batch hits the repeat limit
- 2026-11-29T19:29:59Z | fix: avoid waiting for immutable update records during Gateway startup (#208471)
- 2026-11-29T19:29:47Z | feat: choose where automations run (#201285)
- 2026-11-29T19:27:25Z | fix: keep Matrix DM replies in the original thread (#208128)
- 2026-11-29T19:24:07Z | fix: ask for an agent before Linux Quick Chat sends (#208431)
- 2026-11-29T19:23:34Z | test(gateway): remove unused steering fallback default (#208181)
- 2026-11-29T19:23:29Z | fix: preserve child completion inputs across Gateway restarts (#208367)
- 2026-11-29T19:20:18Z | fix(android): avoid scanning system CAs before pinned Gateway connections (#208425)
- 2026-11-29T19:20:02Z | fix: dismiss passkey prompts from the remote Browser panel (#208407)
- 2026-11-29T19:17:44Z | fix: keep plugin migrations out of early update preparation (#208473)
- 2026-11-29T19:17:13Z | fix(gateway): keep the access-loss notice out of a reset conversation (#208495)
- 2026-11-29T19:12:58Z | fix(macos): recover credentials from the legacy app directory (#208315)
- 2026-11-29T19:08:49Z | test(gateway): remove unused request fixture default (#208180)
- 2026-11-29T19:08:23Z | fix(ui): keep desktop chat Details from failing after shell recovery (#208485)
- 2026-11-29T19:06:41Z | fix: tell sessions_send notify callers when the target's event queue is full (#208411)
- 2026-11-29T19:05:48Z | fix: stop switching models when a session entry changes during a turn (#208480)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
