window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-12T12:38:06.197388+08:00",
  "window": {
    "start_local": "2026-12-11T12:38:06.197388+08:00",
    "end_local": "2026-12-12T12:38:06.197388+08:00",
    "start_utc": "2026-12-11T04:38:06Z",
    "end_utc": "2026-12-12T04:38:06Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 396026,
    "forks": 83162,
    "open_issues": 10369,
    "pushed_at": "2026-12-12T04:37:33Z"
  },
  "summary": {
    "commitCount": 316,
    "releaseCount": 4,
    "stableReleaseCount": 2,
    "betaReleaseCount": 2,
    "stars": 396026,
    "forks": 83162,
    "openIssues": 10369
  },
  "releases": [
    {
      "tag_name": "v2026.12.10",
      "published_at": "2026-12-12T03:48:37Z",
      "name": "openclaw 2026.12.10",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.10"
    },
    {
      "tag_name": "v2026.12.12-beta.1",
      "published_at": "2026-12-12T02:44:01Z",
      "name": "openclaw 2026.12.12-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.1"
    },
    {
      "tag_name": "v2026.12.9",
      "published_at": "2026-12-11T21:59:42Z",
      "name": "openclaw 2026.12.9",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.9"
    },
    {
      "tag_name": "v2026.12.9-beta.1",
      "published_at": "2026-12-11T05:14:12Z",
      "name": "openclaw 2026.12.9-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.9-beta.1"
    }
  ],
  "featureItems": [
    "**Persistent reasoning:** Add a Persistent reasoning level for GPT-6.3 Astra in Codex and on the direct OpenAI Responses API, including worker environments. Fixed-effort routes keep their existing levels, and Astra follows GPT-6.2's context limits when the account lists only the model ID (#218602, #218613) Thanks @VACInc, @RomneyDa, and @vyctorbrzezowski. [v2026.12.10]",
    "Chat: Send selected passages from a conversation to Home as comments, start a live Talk conversation from New Session, and see when the prompt cache expires from the composer or /usage (#216705, #215745, #217351; related #216677, #215743) Thanks @vyctorbrzezowski, @jacobtomlinson, and @obviyus. [v2026.12.12-beta.1]",
    "Workers: Apply Gateway tool hooks to placement calls, including interactive approvals, cancellation, and trusted parameter changes (#210947, #214631) Thanks @freeqaz. [v2026.12.12-beta.1]",
    "Models: add Anthropic Sonnet 5.5 and Haiku 5.5 profiles, and let model profiles supply Tool Search defaults. (#211591, #211593, #210863) Thanks @vincentkoc. [v2026.12.9-beta.1]",
    "feat(ci): allow routine dependency updates by Maintain authors (#218817)",
    "feat: take a heap snapshot of one Gateway worker (#218442)",
    "feat: support Astra Persistent reasoning across OpenClaw runtimes (#218671)",
    "feat: switch chat dictation when installing a voice plugin that requests it (#218652)"
  ],
  "fixItems": [
    "Performance: Reuse the cached OpenAI prompt prefix across new sessions and retain less prompt memory after chat turns (#217746, #217684) Authored by @steipete. Thanks @obviyus. [v2026.12.12-beta.1]",
    "fix: keep the saved thinking level in New Chat when providers share a model ID",
    "fix: keep automations within their requester’s access (#215545)",
    "fix: account for managed media in the Feishu delivery test",
    "fix: warm dependencies after source-only sandbox starts (#218848)",
    "fix: show saved replies when a slow chat reconnects (#217655)",
    "fix(ui): recover from WebSocket errors while opening (#218104)",
    "perf(gateway): send compact tool progress to clients that opt in (#218257)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 126
    },
    {
      "scope": "ui",
      "count": 20
    },
    {
      "scope": "gateway",
      "count": 14
    },
    {
      "scope": "agents",
      "count": 14
    },
    {
      "scope": "feat",
      "count": 9
    },
    {
      "scope": "improve",
      "count": 8
    },
    {
      "scope": "acpx",
      "count": 8
    },
    {
      "scope": "docs",
      "count": 7
    }
  ],
  "headlineCommits": [
    "fix: keep the saved thinking level in New Chat when providers share a model ID",
    "fix: keep automations within their requester’s access (#215545)",
    "fix: account for managed media in the Feishu delivery test",
    "fix: warm dependencies after source-only sandbox starts (#218848)",
    "fix: show saved replies when a slow chat reconnects (#217655)",
    "fix(ui): recover from WebSocket errors while opening (#218104)",
    "perf(gateway): send compact tool progress to clients that opt in (#218257)",
    "chore(ci): check the payloads sent to ClawSweeper"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
