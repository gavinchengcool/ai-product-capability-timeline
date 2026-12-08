window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-09T06:41:09.516660+08:00",
  "window": {
    "start_local": "2026-12-08T06:41:09.516660+08:00",
    "end_local": "2026-12-09T06:41:09.516660+08:00",
    "start_utc": "2026-12-07T22:41:09Z",
    "end_utc": "2026-12-08T22:41:09Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 395867,
    "forks": 83126,
    "open_issues": 10142,
    "pushed_at": "2026-12-08T22:40:55Z"
  },
  "summary": {
    "commitCount": 425,
    "releaseCount": 3,
    "stableReleaseCount": 1,
    "betaReleaseCount": 2,
    "stars": 395867,
    "forks": 83126,
    "openIssues": 10142
  },
  "releases": [
    {
      "tag_name": "v2026.12.6-beta.3",
      "published_at": "2026-12-08T07:59:03Z",
      "name": "openclaw 2026.12.6-beta.3",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.6-beta.3"
    },
    {
      "tag_name": "v2026.12.5",
      "published_at": "2026-12-08T10:31:27Z",
      "name": "openclaw 2026.12.5",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.5"
    },
    {
      "tag_name": "v2026.12.6-beta.2",
      "published_at": "2026-12-08T05:37:21Z",
      "name": "openclaw 2026.12.6-beta.2",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.6-beta.2"
    }
  ],
  "featureItems": [
    "**Local model setup:** Use a separate Ollama vision server with a text-only chat model; discover vLLM and SGLang models using configured headers while preserving reasoning support (#212099, #212388, #212420; related #212088, #212378, #212407) Thanks @daniel-lxs, @anmol0b, @VACInc, and @vyctorbrzezowski. [v2026.12.6-beta.2]",
    "feat(knowledge): search supplied conversation files when no saved record matches (#215415)",
    "feat(ui): redesign the Sessions list with bulk archive and group/person filters (#214452)",
    "feat: start live Talk from New Session",
    "feat(ui): preview browser tab and Home Screen icons",
    "feat: show response time in custom usage footers (#211802)",
    "feat: let OpenClaw ID claws select among configured relays (#215581)",
    "feat(release): notify security after extended-stable publication (#215420)"
  ],
  "fixItems": [
    "fix(knowledge): keep searches focused on saved records (#216262)",
    "fix: deliver deferred notices before quiet intervals reopen (#216360)",
    "fix: reduce memory use in large Forget and Recent operations (#216342)",
    "fix: recover after oMLX prefill memory pressure",
    "fix: launch Agent Plugins tools from their configured working directory",
    "fix: keep large session stores readable during plugin cleanup (#216341)",
    "fix: stop a delayed TUI launch message from landing in Home after its chat is deleted (#216334)",
    "fix: use the new channel’s account for automation failure alerts"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 242
    },
    {
      "scope": "ui",
      "count": 27
    },
    {
      "scope": "improve",
      "count": 17
    },
    {
      "scope": "docs",
      "count": 12
    },
    {
      "scope": "release",
      "count": 11
    },
    {
      "scope": "gateway",
      "count": 9
    },
    {
      "scope": "ios",
      "count": 9
    },
    {
      "scope": "ci",
      "count": 8
    }
  ],
  "headlineCommits": [
    "fix(knowledge): keep searches focused on saved records (#216262)",
    "fix: deliver deferred notices before quiet intervals reopen (#216360)",
    "fix: reduce memory use in large Forget and Recent operations (#216342)",
    "fix: recover after oMLX prefill memory pressure",
    "fix: launch Agent Plugins tools from their configured working directory",
    "fix: keep large session stores readable during plugin cleanup (#216341)",
    "fix: stop a delayed TUI launch message from landing in Home after its chat is deleted (#216334)",
    "fix: use the new channel’s account for automation failure alerts"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
