# OpenClaw Weekly Update

生成时间：2026-12-19T00:58:36.247592+08:00

## Window

- Start: 2026-12-18T00:58:36.247592+08:00
- End: 2026-12-19T00:58:36.247592+08:00
- Repo: `openclaw/openclaw`

## At A Glance

- Commits in window: 696
- Releases in window: 2
- Stable releases in window: 1
- Beta releases in window: 1
- Repo stars at scan time: 396401
- Repo forks at scan time: 83251

## New Capability Signals

- On iPhone, quote selected text in a new or existing chat, expand widgets to full screen, and open individual Swarm workers or waiting subagents from the conversation. (#219949) (#220340) (#220265) (#220190) Related #219948, #220339, #219957, #220098 Thanks @vincentkoc and @vyctorbrzezowski. [v2026.12.18-beta.1]
- Talk and Gateway voice sessions support Gemini Live 1. Dictation can use Voxtral Realtime 3, and inbound Telnyx calls can use optional noise suppression. (#225689) (#222730) (#183266) Related #225680, #222717 Thanks @vincentkoc, @angristan, @vkang-us, and @daniel-lxs. [v2026.12.18-beta.1]
- Google adds Lyria 4 music generation, lists Nano Banana 3, and supports Gemini Decision 2 for typed evaluations. (#225678) (#225311) Related #225651, #225294 Thanks @vincentkoc. [v2026.12.18-beta.1]
- Getting started: return to your saved welcome chat after setup. On Mac, it can suggest plugins for apps you already use. (#222679) Thanks @RomneyDa and @Patrick-Erichsen. [v2026.12.15]
- Models: use GPT-6.3 Astra and Persistent reasoning in Codex and OpenClaw. ClawRouter offers Persistent reasoning on routes that support 24-hour retention. (#218671) (#224167) Thanks @VACInc and @hannesrudolph. [v2026.12.15]
- Voice: press your AirPods to mute Live Voice on iPhone. Android Talk adds audible status cues. (#218308) (#205623) Related #217963 Thanks @sudo-eugene, @vyctorbrzezowski, @davelutztx, @xena68, and @obviyus. [v2026.12.15]
- feat(models): recognize NemoChonk Nano and Flash across providers
- feat: let one trusted agent message its workers as you (#223843)
- feat(gateway): let session lists skip workers without losing ordinary chats (#221873)
- improve(ui): skip redundant revision checks for new Activity recaps (#227118)
- feat: create a person without external sign-in (#226572)
- feat(agents): hint background: true during pending auto-update restarts (#226874)
- feat(agents): compact embedded context for small models (#225070)
- feat: play video previews on published session links (#226949)
- feat(meta): profile embedded reasoning for max-capable Muse models (#226925)

## Important Fixes And Hardening

- Security audit: `openclaw security audit --fix` now repairs nested open group policies and permissions on custom agent storage. (#217969) (#218037) Related #217940, #218003 Thanks @anmol0b and @jesse-merhi. [v2026.12.15]
- fix: remove unused Gateway code blocking CI (#227269)
- perf(sessions): skip unused parent maps when resolving compaction boundaries (#227106)
- fix(gateway): reset an expired session even when its last run failed or was killed (#227153)
- fix(worktrees): defer scratch scans during Btrfs metadata pressure (#227231)
- fix(ci): preserve source provenance in remote test captures (#227188)
- perf(agents): skip unused transcript presence reads (#227259)
- fix(knowledge): recover an interrupted edit after a device number change (#227227)
- fix(knowledge): show longer claim titles when the index has room (#227252)
- fix(process): recheck session idleness and deadline before reclaim (#227122)
- fix(doctor): read provider policies in the cache that prepared them (#227237)
- fix(db): identify slow statements during session archive reads (#227222)
- fix(gateway): wait for agent database preparation before BOOT.md (#216975)
- perf(exec): limit Git pack mappings for shared revision reads (#227174)
- fix(codex): pace hook relay writes from registration and confirmed expiry (#227202)

## Releases This Week

- `v2026.12.18-beta.1` | beta | 2026-12-18T07:57:16Z | openclaw 2026.12.18-beta.1
- `v2026.12.15` | stable | 2026-12-18T08:53:34Z | openclaw 2026.12.15

## Most Active Change Scopes

- `fix`: 114
- `agents`: 43
- `gateway`: 40
- `ci`: 31
- `sessions`: 30
- `test`: 28
- `refactor`: 24
- `improve(ui)`: 22
- `ui`: 21
- `tests`: 19
- `worktrees`: 18
- `docs`: 14

## Recent Commit Headlines

- 2026-12-18T16:57:01Z | fix: remove unused Gateway code blocking CI (#227269)
- 2026-12-18T16:55:46Z | perf(sessions): skip unused parent maps when resolving compaction boundaries (#227106)
- 2026-12-18T16:52:11Z | fix(gateway): reset an expired session even when its last run failed or was killed (#227153)
- 2026-12-18T16:48:17Z | fix(worktrees): defer scratch scans during Btrfs metadata pressure (#227231)
- 2026-12-18T16:43:38Z | fix(ci): preserve source provenance in remote test captures (#227188)
- 2026-12-18T16:42:53Z | perf(agents): skip unused transcript presence reads (#227259)
- 2026-12-18T16:42:47Z | refactor(docs-i18n): share acceptance and rejection checks across document validation tests (#227263)
- 2026-12-18T16:38:25Z | chore(ci): add a hosted Control UI worker pilot (#227251)
- 2026-12-18T16:36:37Z | fix(knowledge): recover an interrupted edit after a device number change (#227227)
- 2026-12-18T16:35:11Z | fix(knowledge): show longer claim titles when the index has room (#227252)
- 2026-12-18T16:27:43Z | chore(test): remove unused catalog fixture default (#227245)
- 2026-12-18T16:25:16Z | fix(process): recheck session idleness and deadline before reclaim (#227122)
- 2026-12-18T16:23:06Z | fix(doctor): read provider policies in the cache that prepared them (#227237)
- 2026-12-18T16:19:51Z | fix(db): identify slow statements during session archive reads (#227222)
- 2026-12-18T16:18:32Z | refactor(docs-i18n): share chunk translation fixtures and error checks (#227243)
- 2026-12-18T16:17:30Z | improve(agents): break down run-start history waits (#227236)
- 2026-12-18T16:15:46Z | chore(perf): retire completed developer comparisons (#227212)
- 2026-12-18T16:03:56Z | improve(ui): reuse session keys when checking queued Activity recaps (#227158)
- 2026-12-18T16:02:57Z | improve(ui): skip hidden worker sessions when loading older chats (#215876)
- 2026-12-18T15:59:46Z | chore(test): remove redundant app reason length assertion (#227228)

## Sources

- https://github.com/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw
- https://api.github.com/repos/openclaw/openclaw/releases?per_page=100
- https://api.github.com/repos/openclaw/openclaw/commits
