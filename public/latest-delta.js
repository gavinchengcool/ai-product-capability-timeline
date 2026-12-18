window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-19T00:58:36.247592+08:00",
  "window": {
    "start_local": "2026-12-18T00:58:36.247592+08:00",
    "end_local": "2026-12-19T00:58:36.247592+08:00",
    "start_utc": "2026-12-17T16:58:36Z",
    "end_utc": "2026-12-18T16:58:36Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 396401,
    "forks": 83251,
    "open_issues": 10604,
    "pushed_at": "2026-12-18T16:57:16Z"
  },
  "summary": {
    "commitCount": 696,
    "releaseCount": 2,
    "stableReleaseCount": 1,
    "betaReleaseCount": 1,
    "stars": 396401,
    "forks": 83251,
    "openIssues": 10604
  },
  "releases": [
    {
      "tag_name": "v2026.12.18-beta.1",
      "published_at": "2026-12-18T07:57:16Z",
      "name": "openclaw 2026.12.18-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.18-beta.1"
    },
    {
      "tag_name": "v2026.12.15",
      "published_at": "2026-12-18T08:53:34Z",
      "name": "openclaw 2026.12.15",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.15"
    }
  ],
  "featureItems": [
    "On iPhone, quote selected text in a new or existing chat, expand widgets to full screen, and open individual Swarm workers or waiting subagents from the conversation. (#219949) (#220340) (#220265) (#220190) Related #219948, #220339, #219957, #220098 Thanks @vincentkoc and @vyctorbrzezowski. [v2026.12.18-beta.1]",
    "Talk and Gateway voice sessions support Gemini Live 1. Dictation can use Voxtral Realtime 3, and inbound Telnyx calls can use optional noise suppression. (#225689) (#222730) (#183266) Related #225680, #222717 Thanks @vincentkoc, @angristan, @vkang-us, and @daniel-lxs. [v2026.12.18-beta.1]",
    "Google adds Lyria 4 music generation, lists Nano Banana 3, and supports Gemini Decision 2 for typed evaluations. (#225678) (#225311) Related #225651, #225294 Thanks @vincentkoc. [v2026.12.18-beta.1]",
    "Getting started: return to your saved welcome chat after setup. On Mac, it can suggest plugins for apps you already use. (#222679) Thanks @RomneyDa and @Patrick-Erichsen. [v2026.12.15]",
    "Models: use GPT-6.3 Astra and Persistent reasoning in Codex and OpenClaw. ClawRouter offers Persistent reasoning on routes that support 24-hour retention. (#218671) (#224167) Thanks @VACInc and @hannesrudolph. [v2026.12.15]",
    "Voice: press your AirPods to mute Live Voice on iPhone. Android Talk adds audible status cues. (#218308) (#205623) Related #217963 Thanks @sudo-eugene, @vyctorbrzezowski, @davelutztx, @xena68, and @obviyus. [v2026.12.15]",
    "feat(models): recognize NemoChonk Nano and Flash across providers",
    "feat: let one trusted agent message its workers as you (#223843)"
  ],
  "fixItems": [
    "Security audit: `openclaw security audit --fix` now repairs nested open group policies and permissions on custom agent storage. (#217969) (#218037) Related #217940, #218003 Thanks @anmol0b and @jesse-merhi. [v2026.12.15]",
    "fix: remove unused Gateway code blocking CI (#227269)",
    "perf(sessions): skip unused parent maps when resolving compaction boundaries (#227106)",
    "fix(gateway): reset an expired session even when its last run failed or was killed (#227153)",
    "fix(worktrees): defer scratch scans during Btrfs metadata pressure (#227231)",
    "fix(ci): preserve source provenance in remote test captures (#227188)",
    "perf(agents): skip unused transcript presence reads (#227259)",
    "fix(knowledge): recover an interrupted edit after a device number change (#227227)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 114
    },
    {
      "scope": "agents",
      "count": 43
    },
    {
      "scope": "gateway",
      "count": 40
    },
    {
      "scope": "ci",
      "count": 31
    },
    {
      "scope": "sessions",
      "count": 30
    },
    {
      "scope": "test",
      "count": 28
    },
    {
      "scope": "refactor",
      "count": 24
    },
    {
      "scope": "improve(ui)",
      "count": 22
    }
  ],
  "headlineCommits": [
    "fix: remove unused Gateway code blocking CI (#227269)",
    "perf(sessions): skip unused parent maps when resolving compaction boundaries (#227106)",
    "fix(gateway): reset an expired session even when its last run failed or was killed (#227153)",
    "fix(worktrees): defer scratch scans during Btrfs metadata pressure (#227231)",
    "fix(ci): preserve source provenance in remote test captures (#227188)",
    "perf(agents): skip unused transcript presence reads (#227259)",
    "refactor(docs-i18n): share acceptance and rejection checks across document validation tests (#227263)",
    "chore(ci): add a hosted Control UI worker pilot (#227251)"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
