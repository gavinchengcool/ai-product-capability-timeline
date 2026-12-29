# OpenClaw Weekly Update

生成时间：2026-12-30T03:16:55.407336+08:00

## Window

- Start: 2026-12-29T03:16:55.407336+08:00
- End: 2026-12-30T03:16:55.407336+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 534
- Releases in window: 4
- Stable releases in window: 2
- Beta releases in window: 2
- Repo stars at scan time: 397027
- Repo forks at scan time: 83301

## New Capability Signals

- New A2A routes take effect without a Gateway restart, and Linux plugin reloads detect edits even when file size stays the same. Fixes #232579. (#232605) (#234000) Thanks @kitiyeung, @VACInc, and @vincentkoc. [v2026.12.24-beta.3]
- Abliteration adds Arlen-1 and Large Flash v2 without changing your default model. (#231675) Authored by @steipete. Thanks @jogunox. [v2026.11.35]
- feat: let users set operation timeouts, starting with automatic session titles
- feat: let automations stop themselves at a token budget (#234921)
- feat: start free during setup without an AI subscription (#231947)
- feat(ci): stage the POSIX Git owner from a pinned action (#234973)
- feat: keep your work running when you remove one of your devices (#234638)
- improve: guide new agents through the right opening question (#235287)
- feat: let a plugin panel open a saved chat reference
- feat(onnx): export GLiClass Instruct models without Python (#234988)

## Important Fixes And Hardening

- fix(linux): keep Quick Chat compact on first open and fit reply widgets (#235769)
- fix(agents): preserve earlier files when a host delete targets a directory (#235788)
- fix: keep ChatGPT prompt caching and Code Mode with configured model limits (#235689)
- fix: stop doctor from flagging a paired Mac's working device auth (#230277)
- fix: stop logging a naming failure when the Gateway closes (#235742)
- fix: stop Doctor asking agents with memory turned off to install a memory system (#226436)
- fix(ci): skip unused npm lookups in installer smoke tests (#235754)
- fix(android): keep brief gateway drops from covering the chat (#233448)
- fix(acp): notify parents when persistent ACP follow-ups finish (#230335)
- fix: give agents the full ID when they use a background command's short name (#235736)
- fix: show retained usage-cost totals when the Gateway runs out of time (#231267)
- fix: explain background Gateway service choice during setup and simplify dashboard prompt
- fix: keep a waiting turn from failing when a background command finishes (#233164)
- fix: show safe guidance when an automation alert cannot be sent (#235722)
- fix: stop cutting emoji and accents in half in long Telegram messages (#235743)

## Releases This Week

- `v2026.12.23` | stable | 2026-12-29T06:20:53Z | openclaw 2026.12.23
- `v2026.12.24-beta.3` | beta | 2026-12-28T20:38:42Z | openclaw 2026.12.24-beta.3
- `v2026.12.24-beta.2` | beta | 2026-12-28T19:23:37Z | openclaw 2026.12.24-beta.2
- `v2026.11.35` | stable | 2026-12-28T20:28:40Z | openclaw 2026.11.35

## Most Active Change Scopes

- `fix`: 157
- `test`: 44
- `ui`: 34
- `ci`: 28
- `agents`: 20
- `cli`: 19
- `docs`: 15
- `gateway`: 14
- `improve`: 11
- `sessions`: 11
- `refactor`: 11
- `perf`: 11

## Recent Commit Headlines

- 2026-12-29T19:12:14Z | fix(linux): keep Quick Chat compact on first open and fit reply widgets (#235769)
- 2026-12-29T19:08:52Z | fix(agents): preserve earlier files when a host delete targets a directory (#235788)
- 2026-12-29T18:53:51Z | fix: keep ChatGPT prompt caching and Code Mode with configured model limits (#235689)
- 2026-12-29T18:53:43Z | fix: stop doctor from flagging a paired Mac's working device auth (#230277)
- 2026-12-29T18:48:41Z | refactor(agents): skip unused controls and runtimes in tool search tests (#235687)
- 2026-12-29T18:43:38Z | fix: stop logging a naming failure when the Gateway closes (#235742)
- 2026-12-29T18:42:48Z | improve: show where trajectory cleanup stalls (#235766)
- 2026-12-29T18:42:08Z | chore: let the setup revocation test finish on time (#235765)
- 2026-12-29T18:41:03Z | fix: stop Doctor asking agents with memory turned off to install a memory system (#226436)
- 2026-12-29T18:38:29Z | fix(ci): skip unused npm lookups in installer smoke tests (#235754)
- 2026-12-29T18:29:29Z | fix(android): keep brief gateway drops from covering the chat (#233448)
- 2026-12-29T18:26:44Z | test: keep session reset ownership through file removal (#202154)
- 2026-12-29T18:23:44Z | docs: name the Approve this browser screen in the pairing guide (#235280)
- 2026-12-29T18:21:27Z | fix(acp): notify parents when persistent ACP follow-ups finish (#230335)
- 2026-12-29T18:17:08Z | fix: give agents the full ID when they use a background command's short name (#235736)
- 2026-12-29T18:14:25Z | fix: show retained usage-cost totals when the Gateway runs out of time (#231267)
- 2026-12-29T18:13:24Z | fix: explain background Gateway service choice during setup and simplify dashboard prompt
- 2026-12-29T18:09:02Z | docs(onboard): say which flags to drop when retrying non-interactive setup
- 2026-12-29T18:04:39Z | fix: keep a waiting turn from failing when a background command finishes (#233164)
- 2026-12-29T18:03:34Z | chore: stop a chat summary test from failing at random (#235714)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
