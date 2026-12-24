window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-25T01:58:23.940742+08:00",
  "window": {
    "start_local": "2026-12-24T01:58:23.940742+08:00",
    "end_local": "2026-12-25T01:58:23.940742+08:00",
    "start_utc": "2026-12-23T17:58:23Z",
    "end_utc": "2026-12-24T17:58:23Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 396730,
    "forks": 83281,
    "open_issues": 9984,
    "pushed_at": "2026-12-24T17:56:34Z"
  },
  "summary": {
    "commitCount": 410,
    "releaseCount": 3,
    "stableReleaseCount": 2,
    "betaReleaseCount": 1,
    "stars": 396730,
    "forks": 83281,
    "openIssues": 9984
  },
  "releases": [
    {
      "tag_name": "v2026.12.21-beta.3",
      "published_at": "2026-12-24T09:58:30Z",
      "name": "openclaw 2026.12.21-beta.3",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.21-beta.3"
    },
    {
      "tag_name": "v2026.12.20",
      "published_at": "2026-12-24T13:03:28Z",
      "name": "openclaw 2026.12.20",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.20"
    },
    {
      "tag_name": "v2026.12.19",
      "published_at": "2026-12-23T23:44:06Z",
      "name": "openclaw 2026.12.19",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.19"
    }
  ],
  "featureItems": [
    "On mobile, you can choose a recovery model directly in the chat composer without starting a new message. (#231532) Thanks @Patrick-Erichsen. [v2026.12.21-beta.3]",
    "feat(autoreview): run verified native skills in the sandbox (#232147)",
    "feat: send the run's trace context to HTTP MCP servers",
    "feat: let plugins continue the active OpenTelemetry trace",
    "feat: let agents follow a shared AGENTS.md such as ~/.agents/AGENTS.md (#231889)",
    "feat: connect your own account while setting up a Telegram bot (#231839)",
    "feat: use OpenClaw ID v2 for new remote access setups (#231390)",
    "feat(reef): send a held message when you approve it (#230933)"
  ],
  "fixItems": [
    "fix(gateway): keep Claude's internal closing note out of chat after reload (#232096)",
    "fix(ui): distinguish missing core counts from zero on Systems (#232171)",
    "fix(ui): respect disconnected accounts while a worker is running (#232170)",
    "fix: stop a few stuck file reads from freezing every chat (#231613)",
    "fix: make Gateway restarts faster by giving the database read helper its own bundle (#232156)",
    "fix(agents): skip compacted history in keep-warm and ACP reads (#232160)",
    "fix(status): flag unreadable restart state in diagnostics (#232155)",
    "fix: let every running sub-agent continue after a Gateway restart (#232134)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 161
    },
    {
      "scope": "docs",
      "count": 27
    },
    {
      "scope": "test",
      "count": 23
    },
    {
      "scope": "ui",
      "count": 20
    },
    {
      "scope": "gateway",
      "count": 17
    },
    {
      "scope": "cli",
      "count": 12
    },
    {
      "scope": "feat",
      "count": 12
    },
    {
      "scope": "ci",
      "count": 10
    }
  ],
  "headlineCommits": [
    "feat(autoreview): run verified native skills in the sandbox (#232147)",
    "fix(gateway): keep Claude's internal closing note out of chat after reload (#232096)",
    "fix(ui): distinguish missing core counts from zero on Systems (#232171)",
    "fix(ui): respect disconnected accounts while a worker is running (#232170)",
    "fix: stop a few stuck file reads from freezing every chat (#231613)",
    "fix: make Gateway restarts faster by giving the database read helper its own bundle (#232156)",
    "fix(agents): skip compacted history in keep-warm and ACP reads (#232160)",
    "fix(status): flag unreadable restart state in diagnostics (#232155)"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
