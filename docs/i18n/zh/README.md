<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# 马特洛克 (Matlock) — 智能体与开发者工具（简体中文）

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **简体中文** · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**你的 AI 智能体说代码已经可以上线生产了——真的吗？** · *高效。精准。严循规范。*

[![马特洛克 (Matlock)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)

**[官方网站](https://matlock.dutchp2p.com/zh/)** · **[免费浏览器扫描（0 上传）](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)** · **[快速开始与下载](https://matlock.dutchp2p.com/zh/get-started)** · **[文档与基准](https://matlock.dutchp2p.com/zh/docs#benchmarks)** · **[实时定价](https://matlock.dutchp2p.com/zh/pricing)** · **[使用手册](https://matlock.dutchp2p.com/zh/manual)** · **[联系支持](https://matlock.dutchp2p.com/zh/contact/)**

> **提示：** The English version of this document is legally binding ([English](../../../README.md))。本中文译文仅供阅读参考。

**马特洛克 (Matlock) — 智能体与开发者工具。** 为任意 AI 编程智能体配备 `12` 项本地与容器工具（`matlock_toc`..`matlock_help`），安全离线地构建与维护新建及存量软件——内置自动更新代码库地图、推送前 Pre-CI/CD 预演、Safeguard 测试防护与合规校验套件（减少 `89%–98%` 上下文 Token；`0` 上传、`0` 提交阻塞）。前往 [matlock.dutchp2p.com](https://matlock.dutchp2p.com/zh/#wasm-instant-audit) 运行免费本地浏览器扫描，即时获取临时 **解决进度** 评分与可打印的 **代码库剖析报告**，或在 [核心能力](https://matlock.dutchp2p.com/zh/#capabilities) 与 [使用文档](https://matlock.dutchp2p.com/zh/docs) 查看完整说明。

> **公开镜像说明（为何 GitHub 语言栏显示 JavaScript）：** 本仓库仅镜像经校验的文档、MCP/IDE 清单、可复现基准测试、`22` 家 CI/CD 模板（`docs/ci_templates/`）与 GitHub Action（[action.yml](../../../action.yml)）。原生编译二进制文件（Windows、Linux、GoogleBook、macOS `arm64`）及浏览器 WASM 引擎均带 `SHA256SUMS` 校验，请前往 [快速开始与下载](https://matlock.dutchp2p.com/zh/get-started#download) 获取。

---

## 1. 开发者快速开始与 CI

> **Beta 测试进行中 — 开放倒计时：** 测试期间，桌面端安装包、CLI/MCP 软件包（`npx`、`uvx`、`ghcr.io`、Microsoft Store）、目录安装与实时结账暂缓开放。[免费浏览器扫描](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)、文档、基准测试与智能体发现规范现已全部开放。

```bash
# 本地 stdio 无界面 MCP（无需全局安装，0 开放端口）
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 常用工作站 CLI 流程
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **版本校验与下载（`SHA256SUMS`）：** [快速开始与下载](https://matlock.dutchp2p.com/zh/get-started#download) — Windows 10/11（同时上架 [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)）、Linux（`AppImage`/`.deb`）与 GoogleBook（`.deb`）桌面 GUI；Linux `x64`/`arm64`、Windows `x64` 与 macOS `arm64` 无界面 `matlock-mcp`。
- **24 个 IDE、容器与 GitHub Action：** 一键 IDE 配置见 [连接](https://matlock.dutchp2p.com/zh/get-started#connect-dispatch)，`SHA-256` 校验 2 行容器部署见 [CLI 与容器快速部署](https://matlock.dutchp2p.com/zh/get-started#cli-quickstart)，CI 使用 `Dutchp2p/matlock-public@v1`（[action.yml](../../../action.yml)），自主智能体指南见 [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md)。
- **可复现基准测试（削减 `89%–98%` Token）：** 在 `6` 个固定 SHA 开源仓库本地实测（热地图 `39–76 ms`）——完整数据见 [文档与基准](https://matlock.dutchp2p.com/zh/docs#benchmarks) 或 [benchmarks/METHOD.md](../../../benchmarks/METHOD.md)。

---

## 2. Issues 与 Pull Requests

欢迎使用全部 `9` 种受支持语言在 [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues) 提交缺陷反馈、误报报告、提问与建议。欢迎针对文档、多语言翻译、CI 模板与基准脚本提交 Pull Request（支持 `MATLOCK_OFFLINE=1` 气隙离线）。如需直接支持，请访问 [联系支持](https://matlock.dutchp2p.com/zh/contact/)。

---

## 3. 条款、发现与技术范围

- **条款与机器发现：** [安全政策](https://matlock.dutchp2p.com/zh/security) · [隐私政策](https://matlock.dutchp2p.com/zh/privacy) · [EULA](https://matlock.dutchp2p.com/zh/eula) · [销售条款](https://matlock.dutchp2p.com/zh/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **别名：** ماتلوك (阿拉伯语) · マトロック (日语) · 매트록 (韩语) · 马特洛克 (中文)

> **范围与法律声明：** 免费本地扫描返回真实问题计数与加密 SHA 承诺证明（`0` 坐标、`0` 上传、`0` 提交阻塞）；完整代码库地图、LSP 追踪、Echo 验证、精确坐标与修复上下文可通过 [马特洛克 Pro](https://matlock.dutchp2p.com/zh/pricing) 或 [M2M 额度](https://matlock.dutchp2p.com/.well-known/auth.md) 解锁。马特洛克依据 MITRE CWE、IEEE Std 1003.1 POSIX、CISA SSDF（`NIST SP 800-218`）、AICPA SOC 2 Trust Services Criteria（`CC6`、`CC7`、`CC8`、`C1`、`PI1`）、NIST SP 800-171 / 800-53、ISO/IEC 27001 附录 A 及应用商店/法规技术预检评估代码库与流水线技术控制。马特洛克不保证软件零缺陷，不签发正式第三方鉴证报告，也不提供独立持牌注册会计师事务所（CPA）、C3PAO、FedRAMP 3PAO 或认证机构的认证。
