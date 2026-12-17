# OpenClaw Weekly Update

生成时间：2026-12-18T01:22:19.494498+08:00

## Window

- Start: 2026-12-17T01:22:19.494498+08:00
- End: 2026-12-18T01:22:19.494498+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 876
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396356
- Repo forks at scan time: 83235

## New Capability Signals

- feat: let group chats show model fallback notices (#225977)
- feat(gateway): report work composition in stall warnings (#226116)
- feat(computer): batch clicks and text entry with a fresh view between fields (#225425)
- feat(cron): use the same admitted tools for conditions and scheduled runs (#218990)
- feat: let an agent post in another chat and have that chat's session answer (#221755)
- feat(ci): trust maintainer patch removals and first-party releases (#225650)
- feat(google): support Gemini Live 1 in Talk and gateway voice sessions (#225689)
- feat(google): list Nano Banana 3 and support Lyria 4 music generation (#225678)
- feat: add a note when approving or denying a command (#225450)
- feat(google): support Gemini Decision 2 for typed evaluations (#225311)
- feat: show which HTTP headers to fill in when importing a template (#219514)
- feat(agents): carry admitted grants into tool execution and remote workers (#218988)
- feat(mistral): let users select Voxtral Realtime 3 for dictation (#222730)
- feat(config): make context handoff byte and window-share caps configurable (#225509)
- feat(knowledge): schedule weekly consolidation by default (#224448)

## Important Fixes And Hardening

- fix: honor parent cgroup limits when sizing Gateway services (#225378)
- fix: reuse the compiled fixture in subprocess tests (#226160)
- perf(sessions): skip unused sharing copies during entry publication (#226176)
- fix: explain timeout stage and duration in failure details (#225527)
- fix(ci): recognize generated sandbox relay source (#226181)
- fix: distinguish connection failures from request timeouts (#225531)
- fix: give fresh model requests their full idle window (#225526)
- fix(status): retain measured cache coverage across session reads (#226167)
- fix: use the saved voice model for Talk replies (#226158)
- fix: count archived sessions once in Usage (#223741)
- fix(reply): calculate cache hits from measured input across retries (#226150)
- fix: recognize local auth markers after partial UI builds (#226125)
- perf(audit): skip the temporary list for one decision eviction (#226164)
- fix(sessions): keep warm model-context entries in current-path order (#217749)
- fix: skip unchanged conversations on scheduled Knowledge imports (#223880)

## Releases This Week

- `v2026.12.15-beta.3` | beta | 2026-12-17T04:36:11Z | openclaw 2026.12.15-beta.3
- `v2026.12.14` | stable | 2026-12-17T07:45:32Z | openclaw 2026.12.14

## Most Active Change Scopes

- `fix`: 132
- `agents`: 91
- `gateway`: 37
- `improve`: 35
- `release`: 34
- `ci`: 33
- `ui`: 25
- `test`: 24
- `sessions`: 21
- `codex`: 17
- `infra`: 14
- `doctor`: 13

## Recent Commit Headlines

- 2026-12-17T17:19:33Z | fix: honor parent cgroup limits when sizing Gateway services (#225378)
- 2026-12-17T17:18:44Z | docs: add OpenClaw 2026.12.14 patch release notes and Markdown changelog (#226188)
- 2026-12-17T17:14:50Z | fix: reuse the compiled fixture in subprocess tests (#226160)
- 2026-12-17T17:14:28Z | perf(sessions): skip unused sharing copies during entry publication (#226176)
- 2026-12-17T17:13:23Z | fix: explain timeout stage and duration in failure details (#225527)
- 2026-12-17T17:12:46Z | fix(ci): recognize generated sandbox relay source (#226181)
- 2026-12-17T17:10:59Z | fix: distinguish connection failures from request timeouts (#225531)
- 2026-12-17T17:10:21Z | refactor(tests): remove redundant script fixture inputs (#226182)
- 2026-12-17T17:10:09Z | fix: give fresh model requests their full idle window (#225526)
- 2026-12-17T17:08:49Z | fix(status): retain measured cache coverage across session reads (#226167)
- 2026-12-17T17:05:01Z | fix: use the saved voice model for Talk replies (#226158)
- 2026-12-17T17:04:39Z | feat: let group chats show model fallback notices (#225977)
- 2026-12-17T17:03:05Z | improve: reduce the npm download before recording the release digest (#225753)
- 2026-12-17T17:02:52Z | docs(automation): trim cron job pages (part 2) (#225082)
- 2026-12-17T17:01:13Z | fix: count archived sessions once in Usage (#223741)
- 2026-12-17T16:58:51Z | fix(reply): calculate cache hits from measured input across retries (#226150)
- 2026-12-17T16:58:30Z | improve(ui): avoid comparing unchanged session rows twice (#226171)
- 2026-12-17T16:52:31Z | fix: recognize local auth markers after partial UI builds (#226125)
- 2026-12-17T16:50:44Z | perf(audit): skip the temporary list for one decision eviction (#226164)
- 2026-12-17T16:49:58Z | refactor(tests): simplify script fixtures (#226172)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
