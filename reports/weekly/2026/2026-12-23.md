# OpenClaw Weekly Update

生成时间：2026-12-23T02:23:48.904529+08:00

## Window

- Start: 2026-12-22T02:23:48.904529+08:00
- End: 2026-12-23T02:23:48.904529+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 569
- Releases in window: 3
- Stable releases in window: 2
- Beta releases in window: 1
- Repo stars at scan time: 396621
- Repo forks at scan time: 83252

## New Capability Signals

- New Anthropic API and Claude CLI setups use Opus 5.6, and `opus` and `sonnet` now select 5.6 with always-on thinking. Explicit versions and custom aliases stay unchanged. Opus 5.6 requires 30-day retention unless your organization qualifies for zero retention. To keep automatic Anthropic image and PDF requests on 5.5, pin `agents.defaults.imageModel` and `agents.defaults.pdfModel` separately. (#229816) (#230241) Thanks @VACInc and @RomneyDa. [v2026.12.18]
- On iPhone, quote selected text in a new or existing chat, expand widgets to full screen, and open individual Swarm workers or waiting subagents from the conversation. (#219949) (#220340) (#220265) (#220190) Related #219948, #220339, #219957, #220098 Thanks @vincentkoc and @vyctorbrzezowski. [v2026.12.18]
- Talk and Gateway voice sessions support Gemini Live 1. Dictation can use Voxtral Realtime 3, and inbound Telnyx calls can use optional noise suppression. (#225689) (#222730) (#183266) Related #225680, #222717 Thanks @vincentkoc, @angristan, @vkang-us, and @daniel-lxs. [v2026.12.18]
- **Plugin SDK:** Adds the typed ProviderAuthFailure export on provider-auth. Existing one-argument OAuth parsing is unchanged; the validated overload is private to bundled callers. Thanks @RomneyDa and @vincentkoc. [v2026.11.34]
- **Telegram and Slack:** Telegram reads inbound media limits live. The hosted Bot API cap is 20 MB, honoring lower configured values; custom Bot API servers retain a configurable 100 MB default. Outbound upload limits are unchanged. Slack now names the limit when a forwarded image is too large. (#219690) Thanks @obviyus. [v2026.11.34]
- feat: add GPT-6.2 Cyber to the OpenAI model catalog (#230555)
- feat(tui): steer or queue messages, commands, and shell lines while busy (#229803)
- feat: name link-only chats after the first reply (#228484)
- feat(plugin-sdk): let composer plugins see when files are attached (#230346)
- feat(providers): add omp pass (Stencil Cloud) provider (#229331)
- feat: let agents page back through Matrix history with pageToken (#229304)
- feat(kimi): add Kimi K3.2 Flash to Kimi Code (#230112)
- feat: pause and resume a chat session’s automations with one click
- feat: let agents prepare PRs for you to publish with your own GitHub account (#210138)
- feat(android): open pending task desktops with explicit recheck controls (#211093)

## Important Fixes And Hardening

- fix: let the Gateway stop cleanly after memory search on Bun (#230606)
- fix(signal): preserve text style markers in incoming messages (#230612)
- fix: keep visible child chats active when archiving their parent (#230601)
- fix: keep completed Claude CLI answers from appearing twice in chat
- fix(ui): show the omitted history notice when a turn fails (#230604)
- fix(ci): update Mattermost read contract fixtures (#230608)
- fix(docker): prevent setup from hanging on the Gateway health probe (#230403)
- fix(onboard): fail setup when the requested Gateway service install fails (#230350)
- fix(ui): recover silent Gateway connections after a backward clock step (#230595)
- fix: say which config file has a syntax error and how to fix it (#230473)
- fix(ci): recognize cached PR lifetime consumers (#230596)
- fix(models): stop showing rejected setup keys as connected (#230447)
- fix: keep chats from hidden automation runs in place when opened (#230589)
- fix(ios): renew rejected push registrations when the phone reconnects
- fix: keep cold Gateway startup out of scheduled message test deadlines (#230575)

## Releases This Week

- `v2026.12.21-beta.1` | beta | 2026-12-22T16:56:09Z | openclaw 2026.12.21-beta.1
- `v2026.12.18` | stable | 2026-12-22T17:47:28Z | openclaw 2026.12.18
- `v2026.11.34` | stable | 2026-12-21T23:55:41Z | openclaw 2026.11.34

## Most Active Change Scopes

- `fix`: 174
- `ui`: 38
- `ci`: 33
- `gateway`: 28
- `improve`: 24
- `test`: 17
- `docs`: 16
- `cli`: 15
- `update`: 13
- `tui`: 13
- `agents`: 13
- `sessions`: 11

## Recent Commit Headlines

- 2026-12-22T18:22:35Z | fix: let the Gateway stop cleanly after memory search on Bun (#230606)
- 2026-12-22T18:15:57Z | fix(signal): preserve text style markers in incoming messages (#230612)
- 2026-12-22T18:13:37Z | fix: keep visible child chats active when archiving their parent (#230601)
- 2026-12-22T18:09:43Z | fix: keep completed Claude CLI answers from appearing twice in chat
- 2026-12-22T18:01:54Z | fix(ui): show the omitted history notice when a turn fails (#230604)
- 2026-12-22T18:01:19Z | fix(ci): update Mattermost read contract fixtures (#230608)
- 2026-12-22T17:58:56Z | fix(docker): prevent setup from hanging on the Gateway health probe (#230403)
- 2026-12-22T17:58:52Z | fix(onboard): fail setup when the requested Gateway service install fails (#230350)
- 2026-12-22T17:56:39Z | fix(ui): recover silent Gateway connections after a backward clock step (#230595)
- 2026-12-22T17:52:04Z | fix: say which config file has a syntax error and how to fix it (#230473)
- 2026-12-22T17:50:29Z | Gateway: constrain GitHub publication to intended HTTPS destinations (#230188)
- 2026-12-22T17:49:51Z | fix(ci): recognize cached PR lifetime consumers (#230596)
- 2026-12-22T17:44:04Z | fix(models): stop showing rejected setup keys as connected (#230447)
- 2026-12-22T17:42:07Z | fix: keep chats from hidden automation runs in place when opened (#230589)
- 2026-12-22T17:41:02Z | fix(ios): renew rejected push registrations when the phone reconnects
- 2026-12-22T17:39:22Z | fix: keep cold Gateway startup out of scheduled message test deadlines (#230575)
- 2026-12-22T17:39:05Z | fix: keep the agent deletion test isolated during Gateway reloads (#230574)
- 2026-12-22T17:38:48Z | fix: make the cron successor test independent of wall-clock timing (#230573)
- 2026-12-22T17:38:31Z | fix(qa): find the forked child task after a runtime prompt update (#230566)
- 2026-12-22T17:38:10Z | fix(ui): avoid false leak reports after disposing a chat transcript (#230565)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
