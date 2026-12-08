# OpenClaw Weekly Update

生成时间：2026-12-09T06:41:09.516660+08:00

## Window

- Start: 2026-12-08T06:41:09.516660+08:00
- End: 2026-12-09T06:41:09.516660+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 425
- Releases in window: 3
- Stable releases in window: 1
- Beta releases in window: 2
- Repo stars at scan time: 395867
- Repo forks at scan time: 83126

## New Capability Signals

- **Local model setup:** Use a separate Ollama vision server with a text-only chat model; discover vLLM and SGLang models using configured headers while preserving reasoning support (#212099, #212388, #212420; related #212088, #212378, #212407) Thanks @daniel-lxs, @anmol0b, @VACInc, and @vyctorbrzezowski. [v2026.12.6-beta.2]
- feat(knowledge): search supplied conversation files when no saved record matches (#215415)
- feat(ui): redesign the Sessions list with bulk archive and group/person filters (#214452)
- feat: start live Talk from New Session
- feat(ui): preview browser tab and Home Screen icons
- feat: show response time in custom usage footers (#211802)
- feat: let OpenClaw ID claws select among configured relays (#215581)
- feat(release): notify security after extended-stable publication (#215420)
- feat: let agents participate selectively in group conversations (#159478)

## Important Fixes And Hardening

- fix(knowledge): keep searches focused on saved records (#216262)
- fix: deliver deferred notices before quiet intervals reopen (#216360)
- fix: reduce memory use in large Forget and Recent operations (#216342)
- fix: recover after oMLX prefill memory pressure
- fix: launch Agent Plugins tools from their configured working directory
- fix: keep large session stores readable during plugin cleanup (#216341)
- fix: stop a delayed TUI launch message from landing in Home after its chat is deleted (#216334)
- fix: use the new channel’s account for automation failure alerts
- fix: recover Quick Chat side answers after reconnecting
- fix: accept bundled AI in systemd release checks (#216351)
- fix: stop Control UI tabs freezing by upgrading to stable Solid 2.0.5 (#215200)
- fix: keep linked-number WhatsApp group edits current (#216336)
- fix(ui): route click-time chunk imports through stale-chunk recovery (#216301)
- fix(ui): clarify Skills browser errors and status (#216252)
- fix: honor the thinking level on the first agent turn (#215210)

## Releases This Week

- `v2026.12.6-beta.3` | beta | 2026-12-08T07:59:03Z | openclaw 2026.12.6-beta.3
- `v2026.12.5` | stable | 2026-12-08T10:31:27Z | openclaw 2026.12.5
- `v2026.12.6-beta.2` | beta | 2026-12-08T05:37:21Z | openclaw 2026.12.6-beta.2

## Most Active Change Scopes

- `fix`: 242
- `ui`: 27
- `improve`: 17
- `docs`: 12
- `release`: 11
- `gateway`: 9
- `ios`: 9
- `ci`: 8
- `agents`: 8
- `workers`: 6
- `knowledge`: 5
- `whatsapp`: 5

## Recent Commit Headlines

- 2026-12-08T22:40:51Z | fix(knowledge): keep searches focused on saved records (#216262)
- 2026-12-08T22:23:36Z | fix: deliver deferred notices before quiet intervals reopen (#216360)
- 2026-12-08T22:22:22Z | fix: reduce memory use in large Forget and Recent operations (#216342)
- 2026-12-08T22:21:44Z | fix: recover after oMLX prefill memory pressure
- 2026-12-08T22:21:39Z | fix: launch Agent Plugins tools from their configured working directory
- 2026-12-08T22:17:39Z | fix: keep large session stores readable during plugin cleanup (#216341)
- 2026-12-08T22:17:18Z | fix: stop a delayed TUI launch message from landing in Home after its chat is deleted (#216334)
- 2026-12-08T22:13:10Z | fix: use the new channel’s account for automation failure alerts
- 2026-12-08T22:08:56Z | chore(ui): refresh control ui locales (#216365)
- 2026-12-08T22:02:43Z | fix: recover Quick Chat side answers after reconnecting
- 2026-12-08T22:00:36Z | fix: accept bundled AI in systemd release checks (#216351)
- 2026-12-08T21:50:49Z | fix: stop Control UI tabs freezing by upgrading to stable Solid 2.0.5 (#215200)
- 2026-12-08T21:47:41Z | fix: keep linked-number WhatsApp group edits current (#216336)
- 2026-12-08T21:38:05Z | fix(ui): route click-time chunk imports through stale-chunk recovery (#216301)
- 2026-12-08T21:36:20Z | chore(ui): refresh control ui locales (#216337)
- 2026-12-08T21:35:31Z | fix(ui): clarify Skills browser errors and status (#216252)
- 2026-12-08T21:34:58Z | fix: honor the thinking level on the first agent turn (#215210)
- 2026-12-08T21:33:04Z | fix(ci): stop release checks filling shared cache with branch-local downloads (#215638)
- 2026-12-08T21:27:03Z | fix: let speech personas use their configured model fallback (#216309)
- 2026-12-08T21:24:14Z | fix: keep screenshots when a Claude CLI plugin fork retries (#216240)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
