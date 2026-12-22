window.OPENCLAW_LATEST_DELTA = {
  "generatedAt": "2026-12-23T02:23:48.904529+08:00",
  "window": {
    "start_local": "2026-12-22T02:23:48.904529+08:00",
    "end_local": "2026-12-23T02:23:48.904529+08:00",
    "start_utc": "2026-12-21T18:23:48Z",
    "end_utc": "2026-12-22T18:23:48Z"
  },
  "repo": {
    "slug": "openclaw/openclaw",
    "stars": 396621,
    "forks": 83252,
    "open_issues": 9891,
    "pushed_at": "2026-12-22T18:22:39Z"
  },
  "summary": {
    "commitCount": 569,
    "releaseCount": 3,
    "stableReleaseCount": 2,
    "betaReleaseCount": 1,
    "stars": 396621,
    "forks": 83252,
    "openIssues": 9891
  },
  "releases": [
    {
      "tag_name": "v2026.12.21-beta.1",
      "published_at": "2026-12-22T16:56:09Z",
      "name": "openclaw 2026.12.21-beta.1",
      "prerelease": true,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.21-beta.1"
    },
    {
      "tag_name": "v2026.12.18",
      "published_at": "2026-12-22T17:47:28Z",
      "name": "openclaw 2026.12.18",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.12.18"
    },
    {
      "tag_name": "v2026.11.34",
      "published_at": "2026-12-21T23:55:41Z",
      "name": "openclaw 2026.11.34",
      "prerelease": false,
      "html_url": "https://github.com/openclaw/openclaw/releases/tag/v2026.11.34"
    }
  ],
  "featureItems": [
    "New Anthropic API and Claude CLI setups use Opus 5.6, and `opus` and `sonnet` now select 5.6 with always-on thinking. Explicit versions and custom aliases stay unchanged. Opus 5.6 requires 30-day retention unless your organization qualifies for zero retention. To keep automatic Anthropic image and PDF requests on 5.5, pin `agents.defaults.imageModel` and `agents.defaults.pdfModel` separately. (#229816) (#230241) Thanks @VACInc and @RomneyDa. [v2026.12.18]",
    "On iPhone, quote selected text in a new or existing chat, expand widgets to full screen, and open individual Swarm workers or waiting subagents from the conversation. (#219949) (#220340) (#220265) (#220190) Related #219948, #220339, #219957, #220098 Thanks @vincentkoc and @vyctorbrzezowski. [v2026.12.18]",
    "Talk and Gateway voice sessions support Gemini Live 1. Dictation can use Voxtral Realtime 3, and inbound Telnyx calls can use optional noise suppression. (#225689) (#222730) (#183266) Related #225680, #222717 Thanks @vincentkoc, @angristan, @vkang-us, and @daniel-lxs. [v2026.12.18]",
    "**Plugin SDK:** Adds the typed ProviderAuthFailure export on provider-auth. Existing one-argument OAuth parsing is unchanged; the validated overload is private to bundled callers. Thanks @RomneyDa and @vincentkoc. [v2026.11.34]",
    "**Telegram and Slack:** Telegram reads inbound media limits live. The hosted Bot API cap is 20 MB, honoring lower configured values; custom Bot API servers retain a configurable 100 MB default. Outbound upload limits are unchanged. Slack now names the limit when a forwarded image is too large. (#219690) Thanks @obviyus. [v2026.11.34]",
    "feat: add GPT-6.2 Cyber to the OpenAI model catalog (#230555)",
    "feat(tui): steer or queue messages, commands, and shell lines while busy (#229803)",
    "feat: name link-only chats after the first reply (#228484)"
  ],
  "fixItems": [
    "fix: let the Gateway stop cleanly after memory search on Bun (#230606)",
    "fix(signal): preserve text style markers in incoming messages (#230612)",
    "fix: keep visible child chats active when archiving their parent (#230601)",
    "fix: keep completed Claude CLI answers from appearing twice in chat",
    "fix(ui): show the omitted history notice when a turn fails (#230604)",
    "fix(ci): update Mattermost read contract fixtures (#230608)",
    "fix(docker): prevent setup from hanging on the Gateway health probe (#230403)",
    "fix(onboard): fail setup when the requested Gateway service install fails (#230350)"
  ],
  "topScopes": [
    {
      "scope": "fix",
      "count": 174
    },
    {
      "scope": "ui",
      "count": 38
    },
    {
      "scope": "ci",
      "count": 33
    },
    {
      "scope": "gateway",
      "count": 28
    },
    {
      "scope": "improve",
      "count": 24
    },
    {
      "scope": "test",
      "count": 17
    },
    {
      "scope": "docs",
      "count": 16
    },
    {
      "scope": "cli",
      "count": 15
    }
  ],
  "headlineCommits": [
    "fix: let the Gateway stop cleanly after memory search on Bun (#230606)",
    "fix(signal): preserve text style markers in incoming messages (#230612)",
    "fix: keep visible child chats active when archiving their parent (#230601)",
    "fix: keep completed Claude CLI answers from appearing twice in chat",
    "fix(ui): show the omitted history notice when a turn fails (#230604)",
    "fix(ci): update Mattermost read contract fixtures (#230608)",
    "fix(docker): prevent setup from hanging on the Gateway health probe (#230403)",
    "fix(onboard): fail setup when the requested Gateway service install fails (#230350)"
  ],
  "note": "每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。"
};
