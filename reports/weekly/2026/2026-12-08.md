# OpenClaw Weekly Update

生成时间：2026-12-08T08:52:28.915439+08:00

## Window

- Start: 2026-12-07T08:52:28.915439+08:00
- End: 2026-12-08T08:52:28.915439+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 393
- Releases in window: 0
- Stable releases in window: 0
- Beta releases in window: 0
- Repo stars at scan time: 395814
- Repo forks at scan time: 83118

## New Capability Signals

- feat(worker): interactive approvals, cancellation, and parameter rewrites for placement tool admission (#214631)
- feat(worker): admit placement tool calls through Gateway before_tool_call hooks (#210947)
- feat(agents): opt-in idle compaction on return from a warm keep-warm summary (agents.defaults.compaction.idle, default off) (#214604)
- feat(context-engine): admit the assembled view, project the active turn and measure the tool-loop budget (#214743)
- feat(ios): dictate into the composer field with a waveform footer (#214238)
- improve: avoid repeated catalog scans in new session project search (#214156)
- feat: show what made the chat's context grow (#214375)
- feat(ui): render inline widgets during generation (#183395)
- feat(ios): comment on the open image in chat (#214199)

## Important Fixes And Hardening

- fix: extract text from legacy Office downloads (#215152)
- fix: explain unavailable model discovery without blaming the server (#212836)
- fix: keep Macs paired with their Gateway after a reboot (#215149)
- fix: preserve saved vLLM and SGLang limits when rerunning setup (#212814)
- fix: keep fractions intact when copying chat with the keyboard (#215166)
- perf(doctor): stop copying whole plugin dependency trees for Doctor contracts (#215126)
- perf(agents): let the attempt catalog reuse the hook wrappers tools already bound (#215259)
- fix: list ElevenLabs voices in large workspaces (#215124)
- fix(ci): retain native stacks for Telegram worker compiler crashes (#215044)
- fix: keep ClawRouter siblings usable after a model policy denial (#215142)
- fix: observe batched exec completions in process E2E tests (#215241)
- fix(update): let the next update replace a trial no Gateway has started (#215150)
- fix: isolate XDG config in Doctor platform-note tests (#215238)
- fix(gateway): exclude browser UI pairings from silent-prune clustering (#205500)
- perf(workers): connect sooner without blocking hello on turn imports (#215208)

## Releases This Week

- No GitHub releases were published in this window.

## Most Active Change Scopes

- `fix`: 194
- `workers`: 31
- `ui`: 25
- `agents`: 14
- `update`: 13
- `gateway`: 13
- `improve`: 9
- `ios`: 8
- `docs`: 5
- `sessions`: 5
- `ci`: 4
- `cli`: 4

## Recent Commit Headlines

- 2026-12-08T00:51:00Z | fix: extract text from legacy Office downloads (#215152)
- 2026-12-08T00:50:11Z | fix: explain unavailable model discovery without blaming the server (#212836)
- 2026-12-08T00:48:30Z | fix: keep Macs paired with their Gateway after a reboot (#215149)
- 2026-12-08T00:44:31Z | fix: preserve saved vLLM and SGLang limits when rerunning setup (#212814)
- 2026-12-08T00:27:15Z | fix: keep fractions intact when copying chat with the keyboard (#215166)
- 2026-12-08T00:13:11Z | perf(doctor): stop copying whole plugin dependency trees for Doctor contracts (#215126)
- 2026-12-08T00:10:23Z | perf(agents): let the attempt catalog reuse the hook wrappers tools already bound (#215259)
- 2026-12-07T23:55:59Z | docs: correct the PR count in the 2026.12.4 patch release notes (#215239)
- 2026-12-07T23:40:07Z | fix: list ElevenLabs voices in large workspaces (#215124)
- 2026-12-07T23:38:40Z | improve: let agents search the web without a discovery call
- 2026-12-07T23:37:52Z | fix(ci): retain native stacks for Telegram worker compiler crashes (#215044)
- 2026-12-07T23:36:33Z | improve(codex): reduce allocations when retaining request context (#215237)
- 2026-12-07T23:34:46Z | fix: keep ClawRouter siblings usable after a model policy denial (#215142)
- 2026-12-07T23:34:02Z | fix: observe batched exec completions in process E2E tests (#215241)
- 2026-12-07T23:30:56Z | fix(update): let the next update replace a trial no Gateway has started (#215150)
- 2026-12-07T23:27:09Z | fix: isolate XDG config in Doctor platform-note tests (#215238)
- 2026-12-07T23:17:29Z | fix(gateway): exclude browser UI pairings from silent-prune clustering (#205500)
- 2026-12-07T23:06:22Z | perf(workers): connect sooner without blocking hello on turn imports (#215208)
- 2026-12-07T23:02:34Z | fix: restore global Search in the mobile drawer (#215223)
- 2026-12-07T22:57:33Z | fix: align effort slider keys and fill in right-to-left layouts (#215136)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
