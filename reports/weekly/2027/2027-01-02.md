# OpenClaw Weekly Update

生成时间：2027-01-02T03:08:46.308897+08:00

## Window

- Start: 2027-01-01T03:08:46.308897+08:00
- End: 2027-01-02T03:08:46.308897+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 660
- Releases in window: 4
- Stable releases in window: 3
- Beta releases in window: 1
- Repo stars at scan time: 397247
- Repo forks at scan time: 83365

## New Capability Signals

- **Before upgrading direct Gateway clients:** If your HTTP `/tools/invoke` or WebSocket `tools.invoke` client needs `sessions_create`, add it to `gateway.tools.allow` without removing existing entries. `sessions_spawn` is separate. If a new child needs both, allow both before spawning it; later changes do not lift saved restrictions. [Upgrade guide](https://docs.openclaw.ai/gateway/tools-invoke-http-api#upgrading-direct-session-clients). (#236499) Thanks @eleqtrizit. [v2027.1.1-beta.1]
- **Waiting messages.** Clients can reorder queued messages or use Stop to hold the existing queue across restarts. New messages can still run while the older ones wait. (#237798) (#238062) Thanks @obviyus. [v2027.1.1-beta.1]
- **Telegram.** Find commands and skills beyond the first 100 entries, stop a running task with a button and see whether a new message joined the task or went into the queue. (#232597) (#232910) (#233237) Thanks @obviyus. [v2027.1.1-beta.1]
- feat: let operators bound how long user turns wait for a Claude CLI session
- feat: let Linux operators count part of free swap toward the Claude CLI memory floor
- feat(models): support private Astra verbosity ancestors (#238583)
- feat: keep queued web chat messages in the Gateway instead of the browser (#238363)
- feat: let operators pin the Claude CLI live-session cap
- feat: opt-in recovery request after the tool-repeat guard stops a turn
- feat(ci): require another maintainer to approve a database reader floor raise (#236455)
- feat(agents): prepare an optional model-profile editor preference (#238161)
- feat: let a client change the order of waiting messages (#238062)
- feat(chat): preview managed attachments with viewer plugins (#237151)
- feat(openai): accept Codex v3 GPT-Live voices (#174084)
- feat: return to your last side chat and switch between them (#237529)

## Important Fixes And Hardening

- fix(gateway): keep chats started by an automation in a chat running (#238592)
- fix(update): preview going back by what the older version can read (#238638)
- fix(ui): keep the text of a copied automation when you leave the editor (#238654)
- fix: owners keep their tools in a group's helper chats (#238588)
- fix(codex): deliver command results when a subagent pauses in the same step (#238525)
- fix: resume a chat after a crash when a plugin checks each message (#238081)
- fix: show the new order of waiting messages in every open window (#238637)
- fix: keep your Gateway's accent color on Android when the connection drops (#237500)
- fix(cli): reject malformed secrets.reload replies before reporting success (#236682)
- fix(update): log JSON mode progress as information (#238620)
- fix(cli): say when openclaw agent could not deliver the reply (#238632)
- fix: keep a chat's history on its own account after you replace an API key (#238615)
- fix: keep messages sent during a turn when the disk is full (#238621)
- fix: keep requests to start a turn in another chat as text when speech is on (#233207)
- fix: allow uninstall when Ubuntu only has a systemd container marker (#237586)

## Releases This Week

- `v2027.1.1-beta.1` | beta | 2027-01-01T12:19:28Z | openclaw 2027.1.1-beta.1
- `v2026.12.27` | stable | 2027-01-01T15:43:47Z | openclaw 2026.12.27
- `v2026.12.26` | stable | 2027-01-01T05:54:53Z | openclaw 2026.12.26
- `v2026.11.36` | stable | 2026-12-31T22:33:07Z | openclaw 2026.11.36

## Most Active Change Scopes

- `fix`: 261
- `ui`: 41
- `docs`: 32
- `agents`: 28
- `ios`: 28
- `test`: 27
- `cli`: 18
- `gateway`: 17
- `doctor`: 11
- `cron`: 9
- `feat`: 8
- `sessions`: 8

## Recent Commit Headlines

- 2027-01-01T19:07:35Z | fix(gateway): keep chats started by an automation in a chat running (#238592)
- 2027-01-01T19:05:22Z | fix(update): preview going back by what the older version can read (#238638)
- 2027-01-01T19:03:38Z | fix(ui): keep the text of a copied automation when you leave the editor (#238654)
- 2027-01-01T19:02:50Z | fix: owners keep their tools in a group's helper chats (#238588)
- 2027-01-01T19:01:48Z | fix(codex): deliver command results when a subagent pauses in the same step (#238525)
- 2027-01-01T18:59:08Z | docs: explain registered project access for agents (#236987)
- 2027-01-01T18:57:24Z | fix: resume a chat after a crash when a plugin checks each message (#238081)
- 2027-01-01T18:56:35Z | fix: show the new order of waiting messages in every open window (#238637)
- 2027-01-01T18:53:43Z | improve(android): jump to the latest reply without reaching for the header (#236937)
- 2027-01-01T18:51:10Z | fix: keep your Gateway's accent color on Android when the connection drops (#237500)
- 2027-01-01T18:48:55Z | refactor: change Android chat rows and the drawer without conflicts (#237572)
- 2027-01-01T18:46:03Z | refactor: change one Android settings screen without conflicting with the others (#237512)
- 2027-01-01T18:42:15Z | fix(cli): reject malformed secrets.reload replies before reporting success (#236682)
- 2027-01-01T18:41:57Z | feat: let operators bound how long user turns wait for a Claude CLI session
- 2027-01-01T18:41:02Z | refactor(agents): reuse OpenCode replay test inputs (#238581)
- 2027-01-01T18:38:59Z | fix(update): log JSON mode progress as information (#238620)
- 2027-01-01T18:38:52Z | fix(cli): say when openclaw agent could not deliver the reply (#238632)
- 2027-01-01T18:37:43Z | fix: keep a chat's history on its own account after you replace an API key (#238615)
- 2027-01-01T18:36:56Z | fix: keep messages sent during a turn when the disk is full (#238621)
- 2027-01-01T18:36:48Z | fix: keep requests to start a turn in another chat as text when speech is on (#233207)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
