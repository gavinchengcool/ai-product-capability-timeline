# OpenClaw Weekly Update

生成时间：2026-12-21T00:23:55.642068+08:00

## Window

- Start: 2026-12-20T00:23:55.642068+08:00
- End: 2026-12-21T00:23:55.642068+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 352
- Releases in window: 0
- Stable releases in window: 0
- Beta releases in window: 0
- Repo stars at scan time: 396525
- Repo forks at scan time: 83253

## New Capability Signals

- feat: let operators turn off paired nodes without stopping the Gateway (#228743)
- feat(talk): let Gemini Duplex see your camera in browser calls (#228777)
- feat(google): support caller-first audio with Gemini Live Duplex 1 (#228691)
- feat: let operators turn off Portals without stopping the Gateway (#228644)
- feat(google): evaluate audio, video and PDFs with Gemini Decision 2 (#228684)
- feat(google): default new AI Ultra plan setup to Gemini Helium (#228682)
- feat(crabbox): support available-provider fallback, Fleet provider switcher, and session-mode UI controls (#228523)
- feat(ui): open a saved plugin page without overriding links or setup (#228446)
- feat(chat): send a recorded clip to an audio-capable model (#227004)
- feat: accept /think persist as shorthand for /think persistent (#228334)
- feat(gateway): let operators opt into OpenClaw ID v2 (#227612)
- feat: invite members and connect tool nodes to an OpenClaw ID v2 claw (#226543)

## Important Fixes And Hardening

- fix(qa): catch incomplete plugin installation sweeps (#228837)
- fix(tooling): catch hidden reload changes and conflicting video cues (#228834)
- fix(ui): catch stale wiki previews after switching context (#228832)
- fix(providers): catch buffering while a stream consumer pauses (#228828)
- fix(trajectory): catch duplicate writes after a lost SQL reply (#228826)
- fix(gateway): catch Side chat and child startup regressions (#228824)
- fix(memory): catch overlapping writes after backfill failures (#228823)
- fix(automations): catch conflicting completion reports (#228813)
- fix: keep stopped screenshots in Claude CLI forks (#228843)
- fix(google): default Gemini 4 Hydrogen and Helium to high thinking across Google providers (#228465)
- perf(worktrees): write indexed pack directly to skip index-pack on fresh local checkout (#228841)
- fix(ci): align excluded-medium Google expectations (#228856)
- fix(cron): reject automation edits that remove tools their conditions need (#228811)
- fix(ui): keep a reconnecting chat ahead of background work until its reply appears
- fix(acpx): emit execution phases so typing starts during ACP harness turns (#228808)

## Releases This Week

- No GitHub releases were published in this window.

## Most Active Change Scopes

- `fix`: 67
- `test`: 55
- `improve(ui)`: 27
- `ci`: 24
- `gateway`: 23
- `sessions`: 17
- `improve`: 14
- `ui`: 10
- `google`: 7
- `crabbox`: 7
- `agents`: 6
- `trajectory`: 6

## Recent Commit Headlines

- 2026-12-20T16:20:34Z | docs(agents): require preserving prior effective behavior on persisted option changes (#228874)
- 2026-12-20T16:15:22Z | improve(ui): share unread counts across the open sidebar menu and chip (#228883)
- 2026-12-20T16:07:57Z | refactor(agents): share OpenRouter request capture in model route tests (#228880)
- 2026-12-20T16:03:46Z | test(ui): install clock before gateway startup (#228878)
- 2026-12-20T15:46:34Z | improve(ui): read the unread snapshot once per sidebar chip scan (#228865)
- 2026-12-20T15:40:23Z | refactor: remove implied blocked-event assertion (#228868)
- 2026-12-20T15:39:11Z | fix(qa): catch incomplete plugin installation sweeps (#228837)
- 2026-12-20T15:39:05Z | fix(tooling): catch hidden reload changes and conflicting video cues (#228834)
- 2026-12-20T15:38:59Z | fix(ui): catch stale wiki previews after switching context (#228832)
- 2026-12-20T15:38:53Z | fix(providers): catch buffering while a stream consumer pauses (#228828)
- 2026-12-20T15:38:47Z | fix(trajectory): catch duplicate writes after a lost SQL reply (#228826)
- 2026-12-20T15:38:40Z | fix(gateway): catch Side chat and child startup regressions (#228824)
- 2026-12-20T15:38:33Z | fix(memory): catch overlapping writes after backfill failures (#228823)
- 2026-12-20T15:38:27Z | fix(automations): catch conflicting completion reports (#228813)
- 2026-12-20T15:35:32Z | refactor(ui): share foreground reply setup in chat reconnect tests (#228860)
- 2026-12-20T15:30:15Z | fix: keep stopped screenshots in Claude CLI forks (#228843)
- 2026-12-20T15:26:07Z | fix(google): default Gemini 4 Hydrogen and Helium to high thinking across Google providers (#228465)
- 2026-12-20T15:23:05Z | perf(worktrees): write indexed pack directly to skip index-pack on fresh local checkout (#228841)
- 2026-12-20T15:21:01Z | improve: skip participant lookups when listing session statuses (#228833)
- 2026-12-20T15:20:43Z | refactor: remove implied prompt byte-length assertion (#228857)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
