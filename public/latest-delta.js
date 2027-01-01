window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2027-01-02T03:08:46.308897+08:00",
  "window": {
    "start_local": "2027-01-01T03:08:46.308897+08:00",
    "end_local": "2027-01-02T03:08:46.308897+08:00",
    "start_utc": "2026-12-31T19:08:46Z",
    "end_utc": "2027-01-01T19:08:46Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 397247,
    "forks": 83365,
    "open_issues": 10123,
    "pushed_at": "2027-01-01T19:08:26Z"
  },
  "summary": {
    "commitCount": 660,
    "releaseCount": 4,
    "stableReleaseCount": 3,
    "betaReleaseCount": 1,
    "stars": 397247,
    "forks": 83365,
    "openIssues": 10123
  },
  "releases": [
    {
      "tag_name": "v2027.1.1-beta.1",
      "published_at": "2027-01-01T12:19:28Z",
      "name": "openclaw 2027.1.1-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2027.1.1-beta.1"
    },
    {
      "tag_name": "v2026.12.27",
      "published_at": "2027-01-01T15:43:47Z",
      "name": "openclaw 2026.12.27",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.27"
    },
    {
      "tag_name": "v2026.12.26",
      "published_at": "2027-01-01T05:54:53Z",
      "name": "openclaw 2026.12.26",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.26"
    },
    {
      "tag_name": "v2026.11.36",
      "published_at": "2026-12-31T22:33:07Z",
      "name": "openclaw 2026.11.36",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.11.36"
    }
  ],
  "featureItems": [
    "**Before upgrading direct Gateway clients:** If your HTTP `/tools/invoke` or WebSocket `tools.invoke` client needs `sessions_create`, add it to `gateway.tools.allow` without removing existing entries. `sessions_spawn` is separate. If a new child needs both, allow both before spawning it; later changes do not lift saved restrictions. [Upgrade guide](https://docs.openclaw.ai/gateway/tools-invoke-http-api#upgrading-direct-session-clients). (#236499) Thanks @eleqtrizit. [v2027.1.1-beta.1]",
    "**Waiting messages.** Clients can reorder queued messages or use Stop to hold the existing queue across restarts. New messages can still run while the older ones wait. (#237798) (#238062) Thanks @obviyus. [v2027.1.1-beta.1]",
    "**Telegram.** Find commands and skills beyond the first 100 entries, stop a running task with a button and see whether a new message joined the task or went into the queue. (#232597) (#232910) (#233237) Thanks @obviyus. [v2027.1.1-beta.1]",
    "feat: let operators bound how long user turns wait for a Claude CLI session",
    "feat: let Linux operators count part of free swap toward the Claude CLI memory floor",
    "feat(models): support private Astra verbosity ancestors (#238583)",
    "feat: keep queued web chat messages in the Gateway instead of the browser (#238363)",
    "feat: let operators pin the Claude CLI live-session cap"
  ],
  "fixItems": [
    "fix(gateway): keep chats started by an automation in a chat running (#238592)",
    "fix(update): preview going back by what the older version can read (#238638)",
    "fix(ui): keep the text of a copied automation when you leave the editor (#238654)",
    "fix: owners keep their tools in a group's helper chats (#238588)",
    "fix(codex): deliver command results when a subagent pauses in the same step (#238525)",
    "fix: resume a chat after a crash when a plugin checks each message (#238081)",
    "fix: show the new order of waiting messages in every open window (#238637)",
    "fix: keep your Gateway's accent color on Android when the connection drops (#237500)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 261
    },
    {
      "scope": "ui",
      "count": 41
    },
    {
      "scope": "docs",
      "count": 32
    },
    {
      "scope": "agents",
      "count": 28
    },
    {
      "scope": "ios",
      "count": 28
    },
    {
      "scope": "test",
      "count": 27
    },
    {
      "scope": "cli",
      "count": 18
    },
    {
      "scope": "gateway",
      "count": 17
    }
  ],
  "headlineCommits": [
    "fix(gateway): keep chats started by an automation in a chat running (#238592)",
    "fix(update): preview going back by what the older version can read (#238638)",
    "fix(ui): keep the text of a copied automation when you leave the editor (#238654)",
    "fix: owners keep their tools in a group's helper chats (#238588)",
    "fix(codex): deliver command results when a subagent pauses in the same step (#238525)",
    "docs: explain registered project access for agents (#236987)",
    "fix: resume a chat after a crash when a plugin checks each message (#238081)",
    "fix: show the new order of waiting messages in every open window (#238637)"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
