# OpenClaw Weekly Update

生成时间：2026-11-29T03:12:07.102799+08:00

## Window

- Start: 2026-11-28T03:12:07.102799+08:00
- End: 2026-11-29T03:12:07.102799+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 526
- Releases in window: 1
- Stable releases in window: 0
- Beta releases in window: 1
- Repo stars at scan time: 395370
- Repo forks at scan time: 83005

## New Capability Signals

- Trusted-proxy authentication: add opt-in Cloudflare Access JWT verification instead of relying only on forwarded identity headers. (#200376). Fixes #200361 Thanks @daniel-lxs. [v2026.12.1-beta.1]
- Automations: back off when a provider pushes back, allow up to eight extra runs when memory permits, and name new jobs from their prompts. (#197395, #197394, #201184) Thanks @daniel-lxs and @vyctorbrzezowski. [v2026.12.1-beta.1]
- Providers: add Nano Banana 2.1 image generation and route qualified Bedrock Converse streams through ClawRouter. (#200468, #192450) Thanks @markmcd, @obviyus, and @vincentkoc. [v2026.12.1-beta.1]
- feat: let the managed GitHub tool add PR assignees (#207377)
- feat: rename saved model accounts in Models (#203237)
- feat(ios): Talk lives in the composer card, with mute, camera, End and a language choice (#206685)
- feat(ios): one toast for the whole app, with Undo and Try again (#206682)
- feat(ios): connection problems show in one strip above the composer, named by host (#206678)
- feat(ios): chat details as a session profile with media, files and automations (#206676)
- feat(ios): search everything from a full screen with the field at the bottom (#206663)
- feat(ios): Settings pages for tools, chat display, your profile and notifications (#206656)
- feat(ios): approve a command from a card that answers its own request (#206655)
- feat(ios): a message sends at the tap and its state replaces its time (#206643)
- feat(ios): the composer's + opens a sheet with camera, recent photos, skills and connectors (#206621)
- feat(ios): pull request pills open a page with checks and Open on GitHub (#206640)

## Important Fixes And Hardening

- fix(ios): align unread dots and running indicators in the sidebar (#207474)
- fix(ci): reuse prepared modules in the Gateway watchdog test
- fix(ios): distinguish Ultrafast from Fast in chat (#207471)
- fix(ui): make browser checks reliable for legacy comments and returning to latest (#207664)
- fix: restore the glass circle around the iOS chat menu (#207467)
- fix: show agents the requester's verified GitHub profile (#196833)
- fix: restore Doctor’s archive interruption test coverage (#207648)
- fix(ui): open chat actions on the first tap in mobile WebKit (#207433)
- fix: keep plugin handover tests working after repeated tool calls (#207634)
- fix: show the terminal an agent opens instead of an empty-looking session list (#207654)
- fix(ci): check the current iOS Settings navigation in the screenshot guard
- fix(agents): run sessions_spawn children in one-shot agent --local (#207557)
- fix: show provider refusals after tool work
- fix(ios): restore the toast action typography token (#207629)
- fix(ci): remove the unused model setup test fixture

## Releases This Week

- `v2026.12.1-beta.1` | beta | 2026-11-28T00:21:04Z | openclaw 2026.12.1-beta.1

## Most Active Change Scopes

- `fix`: 132
- `agents`: 57
- `ios`: 40
- `ui`: 36
- `test`: 36
- `gateway`: 18
- `ci`: 18
- `improve`: 17
- `channels`: 15
- `improve(ui)`: 11
- `subagents`: 10
- `cli`: 9

## Recent Commit Headlines

- 2026-11-28T19:11:24Z | test(agents): isolate explicit silence preference (#207564)
- 2026-11-28T19:08:56Z | test(gateway): remove retired update error tests (#207556)
- 2026-11-28T19:07:23Z | fix(ios): align unread dots and running indicators in the sidebar (#207474)
- 2026-11-28T18:59:30Z | fix(ci): reuse prepared modules in the Gateway watchdog test
- 2026-11-28T18:57:40Z | fix(ios): distinguish Ultrafast from Fast in chat (#207471)
- 2026-11-28T18:54:16Z | fix(ui): make browser checks reliable for legacy comments and returning to latest (#207664)
- 2026-11-28T18:48:03Z | improve(ui): show OAuth providers first in the Models catalog (#207662)
- 2026-11-28T18:45:21Z | fix: restore the glass circle around the iOS chat menu (#207467)
- 2026-11-28T18:44:37Z | fix: show agents the requester's verified GitHub profile (#196833)
- 2026-11-28T18:43:47Z | fix: restore Doctor’s archive interruption test coverage (#207648)
- 2026-11-28T18:43:07Z | fix(ui): open chat actions on the first tap in mobile WebKit (#207433)
- 2026-11-28T18:30:51Z | test(gateway): move update admission tests to the current handler (#207545)
- 2026-11-28T18:28:55Z | fix: keep plugin handover tests working after repeated tool calls (#207634)
- 2026-11-28T18:28:06Z | fix: show the terminal an agent opens instead of an empty-looking session list (#207654)
- 2026-11-28T18:26:03Z | fix(ci): check the current iOS Settings navigation in the screenshot guard
- 2026-11-28T18:25:19Z | fix(agents): run sessions_spawn children in one-shot agent --local (#207557)
- 2026-11-28T18:12:55Z | fix: show provider refusals after tool work
- 2026-11-28T18:07:56Z | fix(ios): restore the toast action typography token (#207629)
- 2026-11-28T18:01:03Z | refactor(ui): parse each Settings search once (#207372)
- 2026-11-28T17:58:26Z | fix(ci): remove the unused model setup test fixture

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
