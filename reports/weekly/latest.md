# OpenClaw Weekly Update

生成时间：2026-12-22T04:29:21.809708+08:00

## Window

- Start: 2026-12-21T04:29:21.809708+08:00
- End: 2026-12-22T04:29:21.809708+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 449
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396574
- Repo forks at scan time: 83249

## New Capability Signals

- Gemini Helium now supports streamed tool arguments on Google AI Ultra and keeps its thinking settings even with an older model catalog. (#227545) Thanks @VACInc. [v2026.12.18-beta.3]
- feat(openclaw-id): human-readable v2 recovery codes and 1Password kit save (#229753)
- feat(talk): support GPT-Live-1.2 camera input over WebRTC (#229693)
- feat(agents): add TTL-price-aware warm cache-busting tool-result eviction (#229690)
- feat(exec): condense and fold large noisy foreground output with spill recovery (#229402)
- feat(ui): search llmman models in the Settings > Models pull card (#228473)
- feat: set up or upgrade remote access from the Control UI without losing your address (#228982)
- feat: upgrade OpenClaw ID remote access without changing the claw address (#228979)
- feat(control-ui): record click-to-paint interaction timing to Prometheus (#228994)
- feat: add the handover record that lets a claw keep its address when upgrading remote access (#228977)

## Important Fixes And Hardening

- fix: offer another input when Talk cannot open the saved microphone (#229729)
- fix(sessions): recheck worker capacity before retrying reads (#229792)
- fix(android): stabilize Wear release reply checks (#229783)
- fix: let owners approve a new OpenClaw ID device before it confirms the code (#229765)
- fix(macos): leave the unused CUA driver SDK out of the app runtime (#229784)
- fix: keep Talk on the iPhone or iPad where you started it (#229737)
- fix: say when Discovery can't take an OpenClaw ID upgrade, and which setup step failed (#229752)
- fix(plugins): finish packing when temporary files are inside a skill (#229770)
- fix: use an installed patched Node for Windows CLI commands after updates (#229615)
- fix(gateway): explain project registration when create_issue is refused
- fix(tui): keep slash command completion helper private (#229777)
- fix(mcp): respect shared cooldowns between tool catalog pages (#229769)
- fix: let Talk on Watch start calls on the first-generation Apple Watch Ultra (#229716)
- perf(gateway): skip duplicate lookups when selecting all session rows (#229762)
- perf(gateway): bound live session row materialization (#229761)

## Releases This Week

- `v2026.12.18-beta.3` | beta | 2026-12-21T08:31:10Z | openclaw 2026.12.18-beta.3
- `v2026.12.17` | stable | 2026-12-21T11:27:51Z | openclaw 2026.12.17

## Most Active Change Scopes

- `fix`: 81
- `gateway`: 35
- `ui`: 35
- `ci`: 24
- `agents`: 22
- `test`: 19
- `qa`: 17
- `sessions`: 14
- `subagents`: 13
- `improve(ui)`: 10
- `release`: 10
- `improve`: 9

## Recent Commit Headlines

- 2026-12-21T20:29:08Z | fix: offer another input when Talk cannot open the saved microphone (#229729)
- 2026-12-21T20:26:46Z | fix(sessions): recheck worker capacity before retrying reads (#229792)
- 2026-12-21T20:24:45Z | refactor(agents): keep subagent cleanup indexed by current run aliases (#229757)
- 2026-12-21T20:22:45Z | fix(android): stabilize Wear release reply checks (#229783)
- 2026-12-21T20:20:24Z | fix: let owners approve a new OpenClaw ID device before it confirms the code (#229765)
- 2026-12-21T20:16:41Z | fix(macos): leave the unused CUA driver SDK out of the app runtime (#229784)
- 2026-12-21T20:14:57Z | fix: keep Talk on the iPhone or iPad where you started it (#229737)
- 2026-12-21T20:10:47Z | fix: say when Discovery can't take an OpenClaw ID upgrade, and which setup step failed (#229752)
- 2026-12-21T20:07:35Z | feat(openclaw-id): human-readable v2 recovery codes and 1Password kit save (#229753)
- 2026-12-21T20:03:37Z | fix(plugins): finish packing when temporary files are inside a skill (#229770)
- 2026-12-21T20:02:28Z | fix: use an installed patched Node for Windows CLI commands after updates (#229615)
- 2026-12-21T20:00:56Z | fix(gateway): explain project registration when create_issue is refused
- 2026-12-21T19:59:29Z | fix(tui): keep slash command completion helper private (#229777)
- 2026-12-21T19:57:37Z | feat(talk): support GPT-Live-1.2 camera input over WebRTC (#229693)
- 2026-12-21T19:56:45Z | fix(mcp): respect shared cooldowns between tool catalog pages (#229769)
- 2026-12-21T19:53:51Z | fix: let Talk on Watch start calls on the first-generation Apple Watch Ultra (#229716)
- 2026-12-21T19:49:04Z | perf(gateway): skip duplicate lookups when selecting all session rows (#229762)
- 2026-12-21T19:44:59Z | perf(gateway): bound live session row materialization (#229761)
- 2026-12-21T19:42:58Z | improve: refresh sessions with thousands of subagents without rebuilding their child list (#229763)
- 2026-12-21T19:39:19Z | fix: let chats resume normally after a progress update (#229759)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
