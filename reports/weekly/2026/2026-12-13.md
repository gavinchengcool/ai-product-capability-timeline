# OpenClaw Weekly Update

生成时间：2026-12-13T11:23:35.274424+08:00

## Window

- Start: 2026-12-12T11:23:35.274424+08:00
- End: 2026-12-13T11:23:35.274424+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 523
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396079
- Repo forks at scan time: 83865

## New Capability Signals

- feat(ios): open the sidebar by swiping across Usage (#219832)
- feat: pull a local model from Settings > Models with llmman or Ollama (#212713)
- feat(ios): show site icons beside links in chat replies (#219531)
- feat: label announced cron results with the job that produced them (#211616)
- feat(android): add Talk status chimes (#205623)
- feat(gateway): publish fallback-named sessions to a readable branch (#218870)
- feat(agents): let selected workers keep tools outside their requester's allowlist (#218452)
- feat: open plugin pages directly from Inbox notifications (#218747)
- feat: show Google plan monthly allowance (#218836)
- feat(ci): allow routine dependency updates by Maintain authors (#218817)

## Important Fixes And Hardening

- Security checks: Report configured suppressions and current post-repair findings; improve plugin audit collection and warnings for model tool access, HTTP tools, Gateway auth limits, inline sandbox credentials, and public Funnel exposure (#186838, #216450, #217866, #217298, #217039, #216952, #217388, #217075; related #186836, #216428, #217276, #217019, #216932, #217359, #217066) Thanks @seriouslysean, @jesse-merhi, @anmol0b, @obviyus, and @etzelm. [v2026.12.12-beta.2]
- perf(ios): read incoming reply text once per update (#218950)
- perf(ios): skip grouping when a chat has no work to fold (#219331)
- perf(ios): skip unused paragraph measurements while scrolling a long reply (#219159)
- fix(standalone): build the same executable inside and outside the checkout (#219889)
- fix: restore cron, plugin, and Control UI CI checks (#219905)
- fix: keep file-only child turns working on older paired nodes (#219849)
- fix: keep commands running when an agent yields to a helper (#219508)
- fix: stop busy Telegram groups from pausing every chat on the bot (#219896)
- fix: keep browser push responsive during event bursts (#219902)
- fix: report missed gateway and storage credentials in secrets audit (#218113)
- fix(android): back off when the Gateway closes right after connecting (#193285)
- fix(gateway): identify work holding up shutdown (#219729)
- fix: stop interrupting chats with unconfirmed reply warnings (#219464)
- fix: keep chat recipients when cancelling a goal edit after reload (#219503)

## Releases This Week

- `v2026.12.12-beta.2` | beta | 2026-12-12T21:04:23Z | openclaw 2026.12.12-beta.2
- `v2026.12.10` | stable | 2026-12-12T03:48:37Z | openclaw 2026.12.10

## Most Active Change Scopes

- `fix`: 123
- `ui`: 45
- `gateway`: 35
- `refactor`: 34
- `ios`: 29
- `docs`: 16
- `cli`: 15
- `perf`: 14
- `cron`: 14
- `agents`: 13
- `test`: 12
- `ci`: 10

## Recent Commit Headlines

- 2026-12-13T03:22:08Z | feat(ios): open the sidebar by swiping across Usage (#219832)
- 2026-12-13T03:19:51Z | perf(ios): read incoming reply text once per update (#218950)
- 2026-12-13T03:17:48Z | perf(ios): skip grouping when a chat has no work to fold (#219331)
- 2026-12-13T03:15:45Z | perf(ios): skip unused paragraph measurements while scrolling a long reply (#219159)
- 2026-12-13T03:10:10Z | test(cli): share Gateway readiness callbacks and failure capture (#219918)
- 2026-12-13T03:02:52Z | test(telegram): simplify message processor setup and isolated replays (#219919)
- 2026-12-13T03:00:39Z | fix(standalone): build the same executable inside and outside the checkout (#219889)
- 2026-12-13T02:58:49Z | fix: restore cron, plugin, and Control UI CI checks (#219905)
- 2026-12-13T02:58:08Z | refactor: simplify music generation tool test fixtures (#219916)
- 2026-12-13T02:55:15Z | refactor(doctor): use real catalog discovery in the stale Codex repair test (#219915)
- 2026-12-13T02:53:23Z | fix: keep file-only child turns working on older paired nodes (#219849)
- 2026-12-13T02:51:51Z | refactor(cli): simplify template and skill command tests (#219911)
- 2026-12-13T02:51:23Z | fix: keep commands running when an agent yields to a helper (#219508)
- 2026-12-13T02:48:04Z | refactor: simplify the disabled channel inventory test fixture (#219907)
- 2026-12-13T02:45:08Z | fix: stop busy Telegram groups from pausing every chat on the bot (#219896)
- 2026-12-13T02:42:37Z | fix: keep browser push responsive during event bursts (#219902)
- 2026-12-13T02:40:10Z | chore: retire the obsolete minizlib patch (#217162)
- 2026-12-13T02:40:01Z | fix: report missed gateway and storage credentials in secrets audit (#218113)
- 2026-12-13T02:39:17Z | fix(android): back off when the Gateway closes right after connecting (#193285)
- 2026-12-13T02:29:58Z | fix(gateway): identify work holding up shutdown (#219729)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
