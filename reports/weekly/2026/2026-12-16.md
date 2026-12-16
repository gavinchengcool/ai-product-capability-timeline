# OpenClaw Weekly Update

生成时间：2026-12-16T13:17:27.618494+08:00

## Window

- Start: 2026-12-15T13:17:27.618494+08:00
- End: 2026-12-16T13:17:27.618494+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 785
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396269
- Repo forks at scan time: 83215

## New Capability Signals

- Getting started: return to your saved welcome chat after setup. On Mac, it can suggest plugins for apps you already use. (#222679) Thanks @Patrick-Erichsen. [v2026.12.15-beta.1]
- Voice: press your AirPods to mute Live Voice on iPhone. Android Talk adds audible status cues. (#218308) (#205623) Related #217963 Thanks @sudo-eugene, @vyctorbrzezowski, @davelutztx, @xena68, and @obviyus. [v2026.12.15-beta.1]
- feat(profiles): bind MiMo 2.6 Pro reasoning on both Xiaomi plans (#224128)
- feat(beam): share a reviewed PDF alongside a screenshot (#224129)
- feat(vercel-ai-gateway): apply the embedded Opus 4.6 profile (#223577)
- feat(qwen): prepare Token Plan Max profile and transport coverage (#224026)
- feat(minimax): bind the adaptive M3 reasoning profile (#223551)
- feat(elevenlabs): source realtime transcription segmentation from a profile (#223939)
- feat(google): source the batch transcription prompt from a profile (#223936)
- feat(openai): source the Astra transcription instruction from a profile (#223938)
- feat(anthropic): bind high reasoning for embedded Opus and Sonnet 5 (#223590)
- feat(qwen): use the Token Plan profile for Qwen4 Max (#223625)
- feat(profiles): bind the native Muse Wonder reasoning default (#223693)
- feat(qwen): carry Token Plan thinking-only defaults through profiles (#223594)
- feat(profiles): project bounded speech speed and provider classes (#223849)

## Important Fixes And Hardening

- Security audit: `openclaw security audit --fix` now repairs nested open group policies and permissions on custom agent storage. (#217969) (#218037) Related #217940, #218003 Thanks @anmol0b and @jesse-merhi. [v2026.12.15-beta.1]
- fix(acpx): resolve npx harness launches outside the session workspace (#224156)
- fix(state): release idle pool slots when database cleanup fails (#157693)
- fix: keep goal edits when canceling dictation (#224169)
- fix(agents): explain how to continue after a project move (#223750)
- fix(gateway): scope force startup probe to the requested bind (#224112)
- fix(channels): send join introductions without reply media (#224180)
- fix(models): preserve configured reasoning limits across discovery and route changes (#223831)
- fix(agents): keep escaped control text on native permission cards (#224109)
- fix(gateway): name OpenClaw in access refusals (#223852)
- fix: make the local models option provider-neutral in Mac setup (#224083)
- fix(macos): clarify test notification failures (#223671)
- fix: refuse message controls that loosen exec settings for the tapper (#224134)
- fix(geolocation): load the database reader on demand (#224164)
- fix(profiles): validate provider support for authored reasoning defaults (#224133)

## Releases This Week

- `v2026.12.15-beta.1` | beta | 2026-12-15T13:53:21Z | openclaw 2026.12.15-beta.1
- `v2026.12.12` | stable | 2026-12-15T13:08:53Z | openclaw 2026.12.12

## Most Active Change Scopes

- `fix`: 120
- `ui`: 109
- `ci`: 66
- `ios`: 39
- `test`: 35
- `improve(ci)`: 32
- `agents`: 25
- `gateway`: 25
- `profiles`: 21
- `refactor`: 19
- `process`: 16
- `sessions`: 12

## Recent Commit Headlines

- 2026-12-16T05:16:14Z | refactor(openai): resolve realtime transcription and interruption from the conversation profile (#224152)
- 2026-12-16T05:15:29Z | chore(i18n): refresh native locales (#224205)
- 2026-12-16T05:14:42Z | fix(acpx): resolve npx harness launches outside the session workspace (#224156)
- 2026-12-16T05:12:49Z | fix(state): release idle pool slots when database cleanup fails (#157693)
- 2026-12-16T05:10:25Z | refactor(xai): source conversation transcription from the realtime profile (#224106)
- 2026-12-16T05:10:04Z | test(ui): table-drive stale approval and agent route canonicalization cases (#224191)
- 2026-12-16T05:07:54Z | test(cron): consolidate duplicate delivery preview coverage (#224187)
- 2026-12-16T05:07:23Z | refactor(ui): consolidate task detail style scopes (#224176)
- 2026-12-16T05:07:18Z | refactor(ui): consolidate sidebar control styles (#224178)
- 2026-12-16T05:07:12Z | refactor(ui): consolidate person reference styles (#224177)
- 2026-12-16T05:07:08Z | refactor(azure-speech): read the SSML language from the speech profile (#224150)
- 2026-12-16T05:05:53Z | fix: keep goal edits when canceling dictation (#224169)
- 2026-12-16T05:00:16Z | refactor(policy): share Doctor test fixtures and partial finding checks (#224175)
- 2026-12-16T04:59:42Z | fix(agents): explain how to continue after a project move (#223750)
- 2026-12-16T04:59:39Z | feat(profiles): bind MiMo 2.6 Pro reasoning on both Xiaomi plans (#224128)
- 2026-12-16T04:58:05Z | fix(gateway): scope force startup probe to the requested bind (#224112)
- 2026-12-16T04:57:43Z | fix(channels): send join introductions without reply media (#224180)
- 2026-12-16T04:55:24Z | fix(models): preserve configured reasoning limits across discovery and route changes (#223831)
- 2026-12-16T04:54:30Z | feat(beam): share a reviewed PDF alongside a screenshot (#224129)
- 2026-12-16T04:54:15Z | fix(agents): keep escaped control text on native permission cards (#224109)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
