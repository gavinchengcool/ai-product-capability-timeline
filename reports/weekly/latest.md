# OpenClaw Weekly Update

生成时间：2026-12-14T10:44:02.032530+08:00

## Window

- Start: 2026-12-13T10:44:02.032530+08:00
- End: 2026-12-14T10:44:02.032530+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 1695
- Releases in window: 0
- Stable releases in window: 0
- Beta releases in window: 0
- Repo stars at scan time: 396129
- Repo forks at scan time: 83233

## New Capability Signals

- feat(ios): notify the iPhone that started a chat when the agent finishes (#219536)
- feat: show Home activity pills above the Home dock composer (#219685)
- feat(ios): add a native Notifications page to Settings (#219873)
- feat: name Linux Gateway worker threads by role (#221124)
- feat(control-ui): edit allowed hosts without re-entering a protected secret (#219357)
- feat(gateway): measure turn object retention (#219996)
- feat(ios): open the sidebar by swiping across Usage (#219832)

## Important Fixes And Hardening

- perf(ui): load the microphone meter only on voice activity (#220949)
- fix: deliver deferred webhooks at the next paced check (#219244)
- fix: explain why SQLite page reclamation cannot run (#218087)
- fix: keep stalled lease renewals from blocking other SQLite writes indefinitely (#221906)
- fix: stop early retries when a server wait exceeds the retry limit
- fix: let Fedora Atomic users install the bundled runtime from the Linux app (#211036)
- fix(state): update rolls back on PostgreSQL when agent schemas declare memory.vector (#217611)
- fix(sessions): reject unrepresentable --agent ids instead of falling back to main (#221761)
- fix(acp): let discard-close proceed past owner-repair verdicts (#152131)
- fix(ios): keep earlier side answers visible in Apple Watch Chat (#219404)
- fix: check the full Sessions transcript search scope in browser tests (#222011)
- fix: preserve native exits when test cleanup fails (#222013)
- fix: keep sandbox sessions working when a file is too large (#218455)
- fix: clear finished restart recovery when a waiting send is canceled (#221898)
- fix: skip copying chat history when Knowledge recall has expired (#221895)

## Releases This Week

- No GitHub releases were published in this window.

## Most Active Change Scopes

- `ui`: 168
- `gateway`: 154
- `fix`: 139
- `agents`: 127
- `ios`: 124
- `scripts`: 66
- `infra`: 52
- `sessions`: 50
- `plugins`: 42
- `perf`: 41
- `test`: 39
- `commands`: 35

## Recent Commit Headlines

- 2026-12-14T02:43:53Z | improve: reduce work when dismissing multiple Inbox mentions (#221213)
- 2026-12-14T02:43:49Z | improve: reduce work when choosing agents for notifications (#220897)
- 2026-12-14T02:41:53Z | refactor: simplify how OpenClaw checks model access and reuses saved logins (#222051)
- 2026-12-14T02:39:41Z | perf(ui): load the microphone meter only on voice activity (#220949)
- 2026-12-14T02:32:32Z | improve: reduce work when sessions reorder in Activity (#221234)
- 2026-12-14T02:26:40Z | improve: reduce repeated work when switching bulk label modes in Workboard (#221515)
- 2026-12-14T02:06:24Z | chore: drop explanatory source comments from recent fixes (#222021)
- 2026-12-14T02:02:56Z | fix: deliver deferred webhooks at the next paced check (#219244)
- 2026-12-14T02:01:48Z | refactor: streamline embedded reply delivery and recovery (#221613)
- 2026-12-14T01:59:37Z | fix: explain why SQLite page reclamation cannot run (#218087)
- 2026-12-14T01:53:36Z | fix: keep stalled lease renewals from blocking other SQLite writes indefinitely (#221906)
- 2026-12-14T01:52:58Z | fix: stop early retries when a server wait exceeds the retry limit
- 2026-12-14T01:51:46Z | fix: let Fedora Atomic users install the bundled runtime from the Linux app (#211036)
- 2026-12-14T01:50:24Z | fix(state): update rolls back on PostgreSQL when agent schemas declare memory.vector (#217611)
- 2026-12-14T01:46:34Z | fix(sessions): reject unrepresentable --agent ids instead of falling back to main (#221761)
- 2026-12-14T01:46:03Z | fix(acp): let discard-close proceed past owner-repair verdicts (#152131)
- 2026-12-14T01:45:27Z | fix(ios): keep earlier side answers visible in Apple Watch Chat (#219404)
- 2026-12-14T01:42:10Z | chore: drop explanatory source comments per comment policy (#221996)
- 2026-12-14T01:41:49Z | chore(i18n): refresh native locales (#222024)
- 2026-12-14T01:27:48Z | fix: check the full Sessions transcript search scope in browser tests (#222011)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
