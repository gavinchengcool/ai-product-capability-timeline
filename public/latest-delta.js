window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-27T01:00:55.766082+08:00",
  "window": {
    "start_local": "2026-12-26T01:00:55.766082+08:00",
    "end_local": "2026-12-27T01:00:55.766082+08:00",
    "start_utc": "2026-12-25T17:00:55Z",
    "end_utc": "2026-12-26T17:00:55Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 396855,
    "forks": 83310,
    "open_issues": 10318,
    "pushed_at": "2026-12-26T16:58:38Z"
  },
  "summary": {
    "commitCount": 272,
    "releaseCount": 2,
    "stableReleaseCount": 1,
    "betaReleaseCount": 1,
    "stars": 396855,
    "forks": 83310,
    "openIssues": 10318
  },
  "releases": [
    {
      "tag_name": "v2026.12.24-beta.1",
      "published_at": "2026-12-25T19:32:36Z",
      "name": "openclaw 2026.12.24-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.24-beta.1"
    },
    {
      "tag_name": "v2026.12.21",
      "published_at": "2026-12-25T23:17:27Z",
      "name": "openclaw 2026.12.21",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.21"
    }
  ],
  "featureItems": [
    "Remote access: new setups use OpenClaw ID v2, and admins signed in through Tailscale or Cloudflare Access can set it up from their account. (#231390) (#231518) Thanks @jalehman. [v2026.12.24-beta.1]",
    "Models: choose MiniMax-M4, or DeepSeek-Flash when your MiniMax Token Plan account lists it. Abliteration adds Arlen-1 and Large Flash v2. (#211479) (#221683) (#231675) (Related #211478) Authored by @steipete. Thanks @SaladDay, @fuller-stack-dev, and @jogunox. [v2026.12.24-beta.1]",
    "Plugin SDK: add actions to individual assistant answers, detect attached files and queued input, or display a plugin board across the session dashboard. (#229819) (#230346) (#231859) (#231112) (Related #229674) Thanks @PollyBot13, @Patrick-Erichsen, @vyctorbrzezowski, @obviyus, and @daniel-lxs. [v2026.12.24-beta.1]",
    "macOS: a temporary arrow marks Peekaboo clicks without moving your pointer. On macOS 27 or later, Peekaboo can click controls in individually approved apps. New profiles leave Option-Space available until you enable Quick Chat. (#230654) (#231498) (#230763) Thanks @daniel-lxs. [v2026.12.24-beta.1]",
    "Updates: check the installed version and release gap on Mac, update an older device from New Session, and see manual steps if the device refuses the update. (#223776) (#231263) (#231369) (#231408) Thanks @TheRealUnknownSoldier and @obviyus. [v2026.12.24-beta.1]",
    "improve(ios): put search beside New Chat and the Gateway button at the top of the sidebar (#233475)",
    "feat(telegram): show whether a message was queued or joined the run (#233237)",
    "feat: let replies wait out an internet outage and continue by themselves (#232337)"
  ],
  "fixItems": [
    "fix: release the Telegram test account when Telegram refuses a creation (#233502)",
    "fix(acp): tell the parent agent when a stalled agent was stopped (#233517)",
    "fix(ci): use the same Ruff version locally and in CI (#233504)",
    "fix(ui): keep the selected chat when a search ends in a space (#219125)",
    "fix(deps): update Babel's semver lock to 6.3.2 (#232792)",
    "fix: report incomplete session cleanup and confirmed removals (#232600)",
    "fix(ui): let Talk speak the answer when the final chat event arrives without text (#233061)",
    "fix(doctor): keep people written as a bare number in allowlists (#233488)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 100
    },
    {
      "scope": "test",
      "count": 22
    },
    {
      "scope": "ui",
      "count": 19
    },
    {
      "scope": "deps",
      "count": 10
    },
    {
      "scope": "agents",
      "count": 8
    },
    {
      "scope": "sessions",
      "count": 7
    },
    {
      "scope": "gateway",
      "count": 7
    },
    {
      "scope": "ci",
      "count": 6
    }
  ],
  "headlineCommits": [
    "fix: release the Telegram test account when Telegram refuses a creation (#233502)",
    "fix(acp): tell the parent agent when a stalled agent was stopped (#233517)",
    "fix(ci): use the same Ruff version locally and in CI (#233504)",
    "fix(ui): keep the selected chat when a search ends in a space (#219125)",
    "fix(deps): update Babel's semver lock to 6.3.2 (#232792)",
    "fix: report incomplete session cleanup and confirmed removals (#232600)",
    "fix(ui): let Talk speak the answer when the final chat event arrives without text (#233061)",
    "fix(doctor): keep people written as a bare number in allowlists (#233488)"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
