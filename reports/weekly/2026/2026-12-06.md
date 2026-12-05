# OpenClaw Weekly Update

生成时间：2026-12-06T03:36:41.176299+08:00

## Window

- Start: 2026-12-05T03:36:41.176299+08:00
- End: 2026-12-06T03:36:41.176299+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 573
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 395684
- Repo forks at scan time: 83099

## New Capability Signals

- **Model and media providers:** Add GLM-5.4 for Z.AI Coding Plan, native MiniMax H3 image and H3 V2 video generation, and MiniMax Music 3.0; Hugging Face can optionally expose Hub tools alongside inference (#204522, #210123, #210127, #210117, #197387). [v2026.12.6-beta.1]
- **Install options:** Android offers smaller architecture-specific APKs; Linux desktop adds managed shortcut sessions (#154942, #158554). [v2026.12.6-beta.1]
- feat(usage): record applied seq and session facts on usage sources (#213300)
- feat(qa): compare update, onboarding, and Doctor with the last release (#213194)
- feat(memory): let workspaces exclude generated files from search (#188294)
- feat: attach a plugin's page context to the dock composer for the next message (#212865)
- feat(knowledge): prioritize the eight most-used tools within the shared 8 KB budget
- feat(plugins): let plugins keep marked tools loaded under Tool Search within a shared budget
- feat(control-ui): reference a session by dropping it into a chat draft (#211981)
- feat: find commands, failures, and file activity in session history
- feat: continue the original chat after plugin sign-in (#212943)
- feat: flag matching CI test failures across independent PRs (#212931)
- feat: continue chat when a plugin installed from its card is ready (#212869)
- feat(ios): pull past the end of a chat to open Sessions (#209905)
- feat(ui): show update history, timing breakdown and a debug report (#212472)

## Important Fixes And Hardening

- fix: restore compaction and rewind coverage for bounded chat history (#213390)
- fix: reject blank memory search queries (#209908)
- fix(wear): let you send again after missing a silent reply (#213338)
- fix: keep Unicode separators visible in approval details (#212996)
- fix: report missing voice-call latency logs (#210748)
- fix(memory): keep dreaming reports out of memory search by default (#213385)
- fix: name the learned skill that blocks Skill Workshop (#210756)
- fix(agents): preserve messageThreadId in CLI command tool authority for topic steering (#213371)
- fix: list model aliases and fallbacks without provider credentials (#209936)
- fix: let Windows UI cache tests wait for the build result (#213367)
- fix: show Custodian change History only to admins (#209292)
- fix: enforce manual device pairing permissions in chat commands (#213129)
- fix(codex): handle /codex computer-use in the host-inspection command set (#213360)
- fix: show loading when Meetings first connects (#210777)
- fix: make the Windows handoff test exercise missing commands correctly

## Releases This Week

- `v2026.12.3` | stable | 2026-12-05T02:39:46Z | openclaw 2026.12.3
- `v2026.12.6-beta.1` | beta | 2026-12-05T03:15:52Z | openclaw 2026.12.6-beta.1

## Most Active Change Scopes

- `fix`: 300
- `ui`: 30
- `refactor`: 22
- `ios`: 20
- `agents`: 18
- `gateway`: 12
- `usage`: 11
- `improve`: 11
- `feat`: 8
- `qa`: 7
- `docs`: 7
- `improve(ios)`: 7

## Recent Commit Headlines

- 2026-12-05T19:35:51Z | fix: restore compaction and rewind coverage for bounded chat history (#213390)
- 2026-12-05T19:34:10Z | fix: reject blank memory search queries (#209908)
- 2026-12-05T19:32:50Z | refactor(codex): centralize native attempt input types (#213376)
- 2026-12-05T19:32:42Z | fix(wear): let you send again after missing a silent reply (#213338)
- 2026-12-05T19:30:31Z | chore(ui): refresh control ui locales (#213393)
- 2026-12-05T19:29:57Z | fix: keep Unicode separators visible in approval details (#212996)
- 2026-12-05T19:28:03Z | refactor: reuse strict request fixtures in session list tests
- 2026-12-05T19:27:35Z | fix: report missing voice-call latency logs (#210748)
- 2026-12-05T19:25:09Z | fix(memory): keep dreaming reports out of memory search by default (#213385)
- 2026-12-05T19:20:48Z | fix: name the learned skill that blocks Skill Workshop (#210756)
- 2026-12-05T19:20:11Z | fix(agents): preserve messageThreadId in CLI command tool authority for topic steering (#213371)
- 2026-12-05T19:15:17Z | fix: list model aliases and fallbacks without provider credentials (#209936)
- 2026-12-05T19:10:16Z | feat(usage): record applied seq and session facts on usage sources (#213300)
- 2026-12-05T19:09:54Z | fix: let Windows UI cache tests wait for the build result (#213367)
- 2026-12-05T19:07:20Z | fix: show Custodian change History only to admins (#209292)
- 2026-12-05T19:06:54Z | improve: load invitation text only when opening the mention dialog (#213368)
- 2026-12-05T19:05:11Z | fix: enforce manual device pairing permissions in chat commands (#213129)
- 2026-12-05T19:05:02Z | test: trace Clear filters input in Meetings phone failures (#213370)
- 2026-12-05T19:02:07Z | fix(codex): handle /codex computer-use in the host-inspection command set (#213360)
- 2026-12-05T19:01:11Z | feat(qa): compare update, onboarding, and Doctor with the last release (#213194)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
