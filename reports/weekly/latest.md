# OpenClaw Weekly Update

生成时间：2026-12-25T01:58:23.940742+08:00

## Window

- Start: 2026-12-24T01:58:23.940742+08:00
- End: 2026-12-25T01:58:23.940742+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 410
- Releases in window: 3
- Stable releases in window: 2
- Beta releases in window: 1
- Repo stars at scan time: 396730
- Repo forks at scan time: 83281

## New Capability Signals

- On mobile, you can choose a recovery model directly in the chat composer without starting a new message. (#231532) Thanks @Patrick-Erichsen. [v2026.12.21-beta.3]
- feat(autoreview): run verified native skills in the sandbox (#232147)
- feat: send the run's trace context to HTTP MCP servers
- feat: let plugins continue the active OpenTelemetry trace
- feat: let agents follow a shared AGENTS.md such as ~/.agents/AGENTS.md (#231889)
- feat: connect your own account while setting up a Telegram bot (#231839)
- feat: use OpenClaw ID v2 for new remote access setups (#231390)
- feat(reef): send a held message when you approve it (#230933)
- feat: open Side chat without copying the conversation until you send (#231496)
- feat(knowledge): open and restore earlier versions of a page (#231471)
- feat: show an install card instead of letting the agent install plugins and skills (#231503)
- feat(minimax): add DeepSeek-Flash to Token Plan catalog (#221683)
- feat(abliteration): add Arlen-1 and Large Flash v2 (#231675)
- feat: choose where GitHub links open in the Control UI (#231541)
- feat(google): add google-vertex ADC audio media-understanding provider (#229815)

## Important Fixes And Hardening

- fix(gateway): keep Claude's internal closing note out of chat after reload (#232096)
- fix(ui): distinguish missing core counts from zero on Systems (#232171)
- fix(ui): respect disconnected accounts while a worker is running (#232170)
- fix: stop a few stuck file reads from freezing every chat (#231613)
- fix: make Gateway restarts faster by giving the database read helper its own bundle (#232156)
- fix(agents): skip compacted history in keep-warm and ACP reads (#232160)
- fix(status): flag unreadable restart state in diagnostics (#232155)
- fix: let every running sub-agent continue after a Gateway restart (#232134)
- fix(status): distinguish unknown gateway latency from zero (#232161)
- fix: keep a device chat's files when the Gateway stops before they are saved (#232076)
- fix(doctor): distinguish unreadable transcripts from empty ones (#232154)
- fix: keep Telegram picker tests from competing for Gateway ports (#232055)
- fix: keep the chat’s model choice and backups when tasks finish (#232119)
- fix(gateway): keep Discord updates and Teams approvals in their threads (#229159)
- fix: keep worker cache tests stable during workspace dependency changes (#231995)

## Releases This Week

- `v2026.12.21-beta.3` | beta | 2026-12-24T09:58:30Z | openclaw 2026.12.21-beta.3
- `v2026.12.20` | stable | 2026-12-24T13:03:28Z | openclaw 2026.12.20
- `v2026.12.19` | stable | 2026-12-23T23:44:06Z | openclaw 2026.12.19

## Most Active Change Scopes

- `fix`: 161
- `docs`: 27
- `test`: 23
- `ui`: 20
- `gateway`: 17
- `cli`: 12
- `feat`: 12
- `ci`: 10
- `agents`: 7
- `update`: 6
- `channels`: 5
- `improve`: 5

## Recent Commit Headlines

- 2026-12-24T17:44:15Z | feat(autoreview): run verified native skills in the sandbox (#232147)
- 2026-12-24T17:40:02Z | fix(gateway): keep Claude's internal closing note out of chat after reload (#232096)
- 2026-12-24T17:35:14Z | fix(ui): distinguish missing core counts from zero on Systems (#232171)
- 2026-12-24T17:34:02Z | fix(ui): respect disconnected accounts while a worker is running (#232170)
- 2026-12-24T17:30:42Z | fix: stop a few stuck file reads from freezing every chat (#231613)
- 2026-12-24T17:10:08Z | fix: make Gateway restarts faster by giving the database read helper its own bundle (#232156)
- 2026-12-24T17:09:21Z | fix(agents): skip compacted history in keep-warm and ACP reads (#232160)
- 2026-12-24T17:07:39Z | fix(status): flag unreadable restart state in diagnostics (#232155)
- 2026-12-24T17:06:28Z | fix: let every running sub-agent continue after a Gateway restart (#232134)
- 2026-12-24T17:03:34Z | fix(status): distinguish unknown gateway latency from zero (#232161)
- 2026-12-24T17:03:12Z | fix: keep a device chat's files when the Gateway stops before they are saved (#232076)
- 2026-12-24T16:57:01Z | fix(doctor): distinguish unreadable transcripts from empty ones (#232154)
- 2026-12-24T16:54:13Z | fix: keep Telegram picker tests from competing for Gateway ports (#232055)
- 2026-12-24T16:53:29Z | fix: keep the chat’s model choice and backups when tasks finish (#232119)
- 2026-12-24T16:53:18Z | test: isolate the session wake monitor marker from punctuation (#232050)
- 2026-12-24T16:48:58Z | chore(release): update appcast for 2026.12.20 (#232107)
- 2026-12-24T16:47:46Z | fix(gateway): keep Discord updates and Teams approvals in their threads (#229159)
- 2026-12-24T16:46:29Z | test(video): keep Qwen UNKNOWN checks independent of wall time (#231996)
- 2026-12-24T16:46:18Z | fix: keep worker cache tests stable during workspace dependency changes (#231995)
- 2026-12-24T16:46:07Z | test(gateway): await committed workspace notices across shrink and regrowth (#231994)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
