# Daily AI Product Delta

- Generated at: 2026-12-27T01:01:11+08:00
- Requested window: 2026-12-26 to 2026-12-27
- Coverage: 6 products
- Live 24h feeds: 1
- Latest official wave snapshots: 5
- Note: OpenClaw is currently the only true daily 24-hour feed. The other five products still expose the latest official dated update window until their collectors are automated.

## OpenClaw

- Freshness: live_24h
- Window: 2026-12-26 to 2026-12-27
- Generated at: 2026-12-27T01:00:55.766082+08:00
- 窗口: 2026-12-26 至 2026-12-27
- GitHub 增量: 272 commits / 2 releases
- 最近 push: 2026-12-26
- 来源: GitHub releases / commits / merged PR
- 自动化状态: 已接每天 20:00 自动刷新
- Feature signals:
  - Remote access: new setups use OpenClaw ID v2, and admins signed in through Tailscale or Cloudflare Access can set it up from their account. (#231390) (#231518) Thanks @jalehman. [v2026.12.24-beta.1]
  - Models: choose MiniMax-M4, or DeepSeek-Flash when your MiniMax Token Plan account lists it. Abliteration adds Arlen-1 and Large Flash v2. (#211479) (#221683) (#231675) (Related #211478) Authored by @steipete. Thanks @SaladDay, @fuller-stack-dev, and @jogunox. [v2026.12.24-beta.1]
  - Plugin SDK: add actions to individual assistant answers, detect attached files and queued input, or display a plugin board across the session dashboard. (#229819) (#230346) (#231859) (#231112) (Related #229674) Thanks @PollyBot13, @Patrick-Erichsen, @vyctorbrzezowski, @obviyus, and @daniel-lxs. [v2026.12.24-beta.1]
  - macOS: a temporary arrow marks Peekaboo clicks without moving your pointer. On macOS 27 or later, Peekaboo can click controls in individually approved apps. New profiles leave Option-Space available until you enable Quick Chat. (#230654) (#231498) (#230763) Thanks @daniel-lxs. [v2026.12.24-beta.1]
  - Updates: check the installed version and release gap on Mac, update an older device from New Session, and see manual steps if the device refuses the update. (#223776) (#231263) (#231369) (#231408) Thanks @TheRealUnknownSoldier and @obviyus. [v2026.12.24-beta.1]
  - improve(ios): put search beside New Chat and the Gateway button at the top of the sidebar (#233475)
  - feat(telegram): show whether a message was queued or joined the run (#233237)
  - feat: let replies wait out an internet outage and continue by themselves (#232337)
- Fixes and constraints:
  - fix: release the Telegram test account when Telegram refuses a creation (#233502)
  - fix(acp): tell the parent agent when a stalled agent was stopped (#233517)
  - fix(ci): use the same Ruff version locally and in CI (#233504)
  - fix(ui): keep the selected chat when a search ends in a space (#219125)
  - fix(deps): update Babel's semver lock to 6.3.2 (#232792)
  - fix: report incomplete session cleanup and confirmed removals (#232600)
  - fix(ui): let Talk speak the answer when the final chat event arrives without text (#233061)
  - fix(doctor): keep people written as a bare number in allowlists (#233488)
- Note: 每天 20:00（Asia/Shanghai）自动刷新，展示最近 24 小时 GitHub 增量。

## ChatGPT

- Freshness: latest_official_wave
- Window: 2026-03-05 to 2026-03-11
- Generated at: 2026-03-16T00:00:00+08:00
- 窗口: 2026-03-05 至 2026-03-11
- 官方更新: 4 条
- 最近日期: 2026-03-11
- 来源: OpenAI ChatGPT release notes
- 自动化状态: 当前仍是官方基线快照，尚未接每日抓取
- Feature signals:
  - GPT-5.4 Thinking 进入 ChatGPT，前沿推理模型继续向前台产品前移。
  - Interactive learning mode 开始把讲解、提问和练习做成一体化学习回路。
  - Codex 支持自动 top-up，长时间异步编码任务更不容易中断。
  - Projects 与多模态工具的工作台化趋势仍在延续。
- Fixes and constraints:
  - GPT-5.1 从产品面板退出，模型阵列被继续收敛。
  - ChatGPT 继续减少模型与工作流界面的复杂度。
- Note: Source baseline from public/product-data.js. Latest timeline date: 2026-03-11.

## Claude

- Freshness: latest_official_wave
- Window: 2026-03-02 to 2026-03-12
- Generated at: 2026-03-16T00:00:00+08:00
- 窗口: 2026-03-02 至 2026-03-12
- 官方更新: 3 条
- 最近日期: 2026-03-12
- 来源: Anthropic Claude release notes
- 自动化状态: 当前仍是官方基线快照，尚未接每日抓取
- Feature signals:
  - Memory 扩到 free，Claude 的长期上下文开始成为更普遍的默认特性。
  - Excel / PowerPoint shared context、skills 与 LLM gateway 一起把 Claude 推向组织工作台。
  - Charts / diagrams 把 Claude 的结果形态从纯文本扩到图形输出。
- Fixes and constraints:
  - 免费用户的记忆治理和退出机制变得更重要。
  - 企业侧需要同时管理 skills、gateway 与 office context 的新边界。
- Note: Source baseline from public/product-data.js. Latest timeline date: 2026-03-12.

## Codex CLI

- Freshness: latest_official_wave
- Window: 2026-03-05 to 2026-03-11
- Generated at: 2026-03-16T00:00:00+08:00
- 窗口: 2026-03-05 至 2026-03-11
- 官方 Releases: 5 个
- 最近日期: 2026-03-11
- 来源: OpenAI Codex GitHub releases
- 自动化状态: 当前仍是官方基线快照，尚未接每日抓取
- Feature signals:
  - rust-v0.110.0 / v0.111.0 把 plugin system、multi-agent handoff、fast mode、memory guardrails 和 app-server v2 一起推上主线。
  - rust-v0.112.0 加入 @plugin mentions，并把模型选择面继续前台化。
  - rust-v0.113.0 增加 request_permissions、插件市场发现增强和带 TTY 的 streaming exec。
  - rust-v0.114.0 再补 experimental code mode、SessionStart / Stop hooks 与 readyz / healthz。
- Fixes and constraints:
  - 这一波 releases 持续在 auth 错误、resume 状态、git context 和 permission handling 上补稳定性。
  - Linux tmux crash、插件启用边界和 reopened threads in-progress 状态也被继续修平。
- Note: Source baseline from public/product-data.js. Latest timeline date: 2026-03-11.

## Claude Code CLI

- Freshness: latest_official_wave
- Window: 2026-03-04 to 2026-03-14
- Generated at: 2026-03-16T00:00:00+08:00
- 窗口: 2026-03-04 至 2026-03-14
- 官方 Releases: 10 个
- 最近日期: 2026-03-14
- 来源: Anthropic Claude Code CLI official releases
- 自动化状态: 当前仍是官方基线快照，尚未接每日抓取
- Feature signals:
  - v2.1.68 / v2.1.66 把 Opus 4.6 的默认 effort 与 ultrathink 重新前台化。
  - v2.1.69 / v2.1.71 把 /claude-api、remote-control naming、/loop 和 cron scheduling 带进日常工作流。
  - v2.1.72 到 v2.1.74 把 plan mode、ExitWorktree、/context 和 autoMemoryDirectory 连成一条复杂任务主线。
  - v2.1.76 再把 MCP elicitation、PostCompact hook、sparse worktree 和 /effort 一次推上来。
- Fixes and constraints:
  - 3 月这一波 releases 重点修了 proxy / gateway、permission rules、voice / Windows / VS Code 兼容，以及长会话稳定性。
  - 企业自定义 provider、第三方网络环境和远程控制边界都被持续加固。
- Note: Source baseline from public/product-data.js. Latest timeline date: 2026-03-14.

## Codex App

- Freshness: latest_official_wave
- Window: 2026-03-04 to 2026-03-10
- Generated at: 2026-03-16T00:00:00+08:00
- 窗口: 2026-03-04 至 2026-03-10
- 官方更新: 3 条
- 最近日期: 2026-03-10
- 来源: OpenAI Codex app / Codex updates
- 自动化状态: 当前仍是官方基线快照，尚未接每日抓取
- Feature signals:
  - Windows 版让 Codex App 变成跨平台开发者桌面入口。
  - 安全审查、根因分析和自动修复进入 Codex 的前台工作流。
  - Codex credits auto top-up 让 app 里的长任务更连续。
- Fixes and constraints:
  - Codex App 的账号、额度和执行 runtime 正在向统一开发者账户体系收敛。
- Note: Source baseline from public/product-data.js. Latest timeline date: 2026-03-10.
