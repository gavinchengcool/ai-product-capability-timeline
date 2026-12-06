# OpenClaw Weekly Update

生成时间：2026-12-07T03:33:26.416599+08:00

## Window

- Start: 2026-12-06T03:33:26.416599+08:00
- End: 2026-12-07T03:33:26.416599+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 483
- Releases in window: 1
- Stable releases in window: 1
- Beta releases in window: 0
- Repo stars at scan time: 395737
- Repo forks at scan time: 83097

## New Capability Signals

- feat(ui): show backups in Settings instead of Systems (#200274)
- feat: attribute outbound HTTP bodies in Gateway diagnostics (#214134)
- improve: avoid rechecking every row when opening New worktree (#213392)
- feat(context-engine): measured budget, runtime context and compaction requests in tool-loop assembly (#213850)
- feat(usage): compute the report p95 at read time from sampled transcript turns (#213718)
- feat: verify whether an archived app’s connector can be reinstalled (#213866)
- feat(ui): add Talk status chimes (#204355)
- feat(portals): show a permanent portal's config icon on its rail pin
- feat(deepseek): source V4 Flash defaults from a profile (#213634)
- feat: expand portals beside the rail, pin them to it, and keep permanent apps open across restarts (#213324)
- feat: support profile-based Qwen4 Max thinking defaults (#213614)
- feat(cron): offer to run qualifying recurring automations as scripts (#212538)
- feat: use the sender’s local time for reminders in shared chats (#212451)
- feat(ui): render LaTeX in Control UI markdown (#144324)
- feat(qwen): use a profile for Qwen 3.8 Max reasoning (#211825)

## Important Fixes And Hardening

- Security hardening for agent progress narration. Thanks @obviyus. [v2026.10.35]
- fix: return to the selected message after retrying earlier history (#213958)
- fix: link missing coding apps to setup instructions (#203709)
- fix: mask known MCP credentials without changing unrelated diagnostics (#213651)
- fix: let readers scroll wide inline math in chat (#213903)
- fix: show answers to /btw questions in Android chat (#214068)
- fix(gateway): preserve cloud dispatch during first-turn initialization (#214186)
- perf(gateway): avoid repeat source lookups for ready cloud sessions (#214185)
- fix(ui): sidebar loads older sessions when a session list is collapsed (#197587)
- fix: open Saved accounts from the chat model picker (#208723)
- fix: distinguish command palette inventory failures from no matches (#213969)
- fix(gateway): keep WebChat requests responsive while session projections rebuild (#213820)
- fix: keep fractions intact when copying selected chat text (#214025)
- fix(workers): admit attested turns without provider inspection (#214181)
- fix: allow safe recovery of CrabBox staging after the wrapper is killed (#214129)

## Releases This Week

- `v2026.10.35` | stable | 2026-12-06T00:11:19Z | openclaw 2026.10.35

## Most Active Change Scopes

- `fix`: 248
- `ui`: 32
- `workers`: 16
- `gateway`: 14
- `improve`: 14
- `agents`: 14
- `docs`: 8
- `refactor`: 8
- `codex`: 8
- `android`: 7
- `sessions`: 7
- `ci`: 6

## Recent Commit Headlines

- 2026-12-06T19:32:47Z | fix: return to the selected message after retrying earlier history (#213958)
- 2026-12-06T19:31:47Z | fix: link missing coding apps to setup instructions (#203709)
- 2026-12-06T19:31:37Z | fix: mask known MCP credentials without changing unrelated diagnostics (#213651)
- 2026-12-06T19:30:03Z | feat(ui): show backups in Settings instead of Systems (#200274)
- 2026-12-06T19:29:55Z | fix: let readers scroll wide inline math in chat (#213903)
- 2026-12-06T19:28:18Z | fix: show answers to /btw questions in Android chat (#214068)
- 2026-12-06T19:19:31Z | fix(gateway): preserve cloud dispatch during first-turn initialization (#214186)
- 2026-12-06T19:18:28Z | perf(gateway): avoid repeat source lookups for ready cloud sessions (#214185)
- 2026-12-06T19:14:36Z | fix(ui): sidebar loads older sessions when a session list is collapsed (#197587)
- 2026-12-06T19:10:38Z | fix: open Saved accounts from the chat model picker (#208723)
- 2026-12-06T19:08:54Z | fix: distinguish command palette inventory failures from no matches (#213969)
- 2026-12-06T19:07:35Z | fix(gateway): keep WebChat requests responsive while session projections rebuild (#213820)
- 2026-12-06T19:05:54Z | fix: keep fractions intact when copying selected chat text (#214025)
- 2026-12-06T19:04:33Z | fix(workers): admit attested turns without provider inspection (#214181)
- 2026-12-06T19:03:58Z | fix: allow safe recovery of CrabBox staging after the wrapper is killed (#214129)
- 2026-12-06T19:02:14Z | fix(acp): show tools that ran while the editor was disconnected (#214149)
- 2026-12-06T19:01:00Z | fix: keep background handoffs out of chat reply errors (#203303)
- 2026-12-06T18:55:14Z | fix: keep MCP event automations receiving new optional fields after renewal (#214030)
- 2026-12-06T18:53:21Z | fix(whatsapp): explain failed media replies without logging private errors (#212725)
- 2026-12-06T18:49:30Z | fix: explain how to retry a foreground Gateway update (#214110)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
