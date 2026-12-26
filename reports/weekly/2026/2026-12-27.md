# OpenClaw Weekly Update

生成时间：2026-12-27T01:00:55.766082+08:00

## Window

- Start: 2026-12-26T01:00:55.766082+08:00
- End: 2026-12-27T01:00:55.766082+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 272
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396855
- Repo forks at scan time: 83310

## New Capability Signals

- Remote access: new setups use OpenClaw ID v2, and admins signed in through Tailscale or Cloudflare Access can set it up from their account. (#231390) (#231518) Thanks @jalehman. [v2026.12.24-beta.1]
- Models: choose MiniMax-M4, or DeepSeek-Flash when your MiniMax Token Plan account lists it. Abliteration adds Arlen-1 and Large Flash v2. (#211479) (#221683) (#231675) (Related #211478) Authored by @steipete. Thanks @SaladDay, @fuller-stack-dev, and @jogunox. [v2026.12.24-beta.1]
- Plugin SDK: add actions to individual assistant answers, detect attached files and queued input, or display a plugin board across the session dashboard. (#229819) (#230346) (#231859) (#231112) (Related #229674) Thanks @PollyBot13, @Patrick-Erichsen, @vyctorbrzezowski, @obviyus, and @daniel-lxs. [v2026.12.24-beta.1]
- macOS: a temporary arrow marks Peekaboo clicks without moving your pointer. On macOS 27 or later, Peekaboo can click controls in individually approved apps. New profiles leave Option-Space available until you enable Quick Chat. (#230654) (#231498) (#230763) Thanks @daniel-lxs. [v2026.12.24-beta.1]
- Updates: check the installed version and release gap on Mac, update an older device from New Session, and see manual steps if the device refuses the update. (#223776) (#231263) (#231369) (#231408) Thanks @TheRealUnknownSoldier and @obviyus. [v2026.12.24-beta.1]
- improve(ios): put search beside New Chat and the Gateway button at the top of the sidebar (#233475)
- feat(telegram): show whether a message was queued or joined the run (#233237)
- feat: let replies wait out an internet outage and continue by themselves (#232337)
- feat: read local audio with the existing Labs recording opt-in (#230585)

## Important Fixes And Hardening

- fix: release the Telegram test account when Telegram refuses a creation (#233502)
- fix(acp): tell the parent agent when a stalled agent was stopped (#233517)
- fix(ci): use the same Ruff version locally and in CI (#233504)
- fix(ui): keep the selected chat when a search ends in a space (#219125)
- fix(deps): update Babel's semver lock to 6.3.2 (#232792)
- fix: report incomplete session cleanup and confirmed removals (#232600)
- fix(ui): let Talk speak the answer when the final chat event arrives without text (#233061)
- fix(doctor): keep people written as a bare number in allowlists (#233488)
- fix: keep messages sent as a reply finishes from going unanswered (#231138)
- fix(deps): update the Control UI Zag packages together (#232815)
- fix(cron): keep open child sessions reachable when an isolated run finishes (#232384)
- fix: keep the first chat message sending after saving preferences (#231565)
- fix: stop the reader-floor check from being killed after it passes (#233499)
- fix: keep Close clicks and taps while dialogs open (#232889)
- fix(ios): show the chat sooner when opening the app (#230836)

## Releases This Week

- `v2026.12.24-beta.1` | beta | 2026-12-25T19:32:36Z | openclaw 2026.12.24-beta.1
- `v2026.12.21` | stable | 2026-12-25T23:17:27Z | openclaw 2026.12.21

## Most Active Change Scopes

- `fix`: 100
- `test`: 22
- `ui`: 19
- `deps`: 10
- `agents`: 8
- `sessions`: 7
- `gateway`: 7
- `ci`: 6
- `cli`: 5
- `doctor`: 4
- `ios`: 4
- `update`: 4

## Recent Commit Headlines

- 2026-12-26T16:56:39Z | fix: release the Telegram test account when Telegram refuses a creation (#233502)
- 2026-12-26T16:54:45Z | fix(acp): tell the parent agent when a stalled agent was stopped (#233517)
- 2026-12-26T16:53:35Z | fix(ci): use the same Ruff version locally and in CI (#233504)
- 2026-12-26T16:52:35Z | fix(ui): keep the selected chat when a search ends in a space (#219125)
- 2026-12-26T16:51:30Z | fix(deps): update Babel's semver lock to 6.3.2 (#232792)
- 2026-12-26T16:46:59Z | fix: report incomplete session cleanup and confirmed removals (#232600)
- 2026-12-26T16:46:00Z | fix(ui): let Talk speak the answer when the final chat event arrives without text (#233061)
- 2026-12-26T16:45:06Z | fix(doctor): keep people written as a bare number in allowlists (#233488)
- 2026-12-26T16:39:18Z | fix: keep messages sent as a reply finishes from going unanswered (#231138)
- 2026-12-26T16:36:35Z | fix(deps): update the Control UI Zag packages together (#232815)
- 2026-12-26T16:27:35Z | fix(cron): keep open child sessions reachable when an isolated run finishes (#232384)
- 2026-12-26T16:27:03Z | fix: keep the first chat message sending after saving preferences (#231565)
- 2026-12-26T16:19:47Z | chore: verify Desktop clipboard updates before dropping the noVNC patch (#233505)
- 2026-12-26T16:18:19Z | docs: clarify when to retire dependency patches (#233503)
- 2026-12-26T16:16:43Z | fix: stop the reader-floor check from being killed after it passes (#233499)
- 2026-12-26T16:13:20Z | improve(ios): open All models at full height in the model picker (#233481)
- 2026-12-26T16:11:07Z | fix: keep Close clicks and taps while dialogs open (#232889)
- 2026-12-26T16:06:10Z | fix(ios): show the chat sooner when opening the app (#230836)
- 2026-12-26T15:53:28Z | improve(ios): put search beside New Chat and the Gateway button at the top of the sidebar (#233475)
- 2026-12-26T15:53:11Z | fix(sandbox): keep sandboxed chats responsive while another Podman sandbox stops (#233463)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
