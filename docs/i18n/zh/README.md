<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# 马特洛克 (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **简体中文** · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**你的 AI 智能体说代码已经可以上线生产了，真的吗？**

[![马特洛克 (Matlock DevTools)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)

**[官方网站](https://matlock.dutchp2p.com/zh/)** · **[免费本地扫描（0 上传）](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)** · **[快速开始与下载](https://matlock.dutchp2p.com/zh/get-started)** · **[文档与基准](https://matlock.dutchp2p.com/zh/docs#benchmarks)** · **[实时定价](https://matlock.dutchp2p.com/zh/pricing)** · **[使用手册](https://matlock.dutchp2p.com/zh/manual)** · **[联系支持](https://matlock.dutchp2p.com/zh/contact/)**

> **提示：** The English version of this document is legally binding ([English](../../../README.md))。本简体中文译文仅供阅读参考。

**马特洛克 (Matlock DevTools)**（`matlock.dutchp2p.com`，由 Dutch P2P 打造）· **马特洛克 — 智能体与开发者工具。** 马特洛克提供 100% 本地代码与应用开发工具，帮助您安全离线地构建与维护新建及存量软件——加快开发进度、核验 AI 智能体输出真实性、锁定关键文件与测试防止静默篡改，并最高节省 96%（在 9 个核心 CI / 共 21 个固定开源仓库中实测减少 89%–98.6%，热代码库地图中位数 50.5 ms）的审阅词元。跨 Windows、Linux、GoogleBook、macOS 及 15+ 种编程语言（含 TypeScript/JS、Python、Go、Rust、Dart/Flutter、Java/Kotlin、C/C++、C#/.NET、Ruby/Rails、PHP/Laravel 与 Swift/SwiftUI）捕获代码缺陷、泄露密钥、后量子密码（PQC）就绪度（`--format=cbom`）以及应用商店或合规拒审风险，零上传且不阻塞本地提交。前往 [免费本地扫描](https://matlock.dutchp2p.com/zh/#wasm-instant-audit) 在浏览器内存中运行即时检测，获取暂定 **解决进度** 分数与可打印的 **代码库剖析报告**，或在 [文档与基准](https://matlock.dutchp2p.com/zh/docs#benchmarks) 查看完整能力与基准数据。

> **公开镜像说明（为何 GitHub 语言栏显示 JavaScript）：** 本仓库镜像经核验的文档、MCP 与 IDE 清单、可复现基准测试、覆盖全球 22 家 CI/CD 平台的 16 份入门模板文件（`docs/ci_templates/`）以及 GitHub Action（[action.yml](../../../action.yml)）。原生编译二进制文件（Windows、Linux、GoogleBook、macOS `arm64`）与浏览器内扫描引擎均附带 `SHA256SUMS` 校验，由 [快速开始与下载](https://matlock.dutchp2p.com/zh/get-started#download) 统一分发。

---

## 1. 开发者快速开始与 CI

> **Beta 测试进行中（上线前暂缓开放）：** Beta 测试期间，桌面安装包、CLI/MCP 软件包（`npx`、`uvx`、`ghcr.io`、Microsoft Store）、目录安装与实时计费暂缓开放。[免费本地扫描](https://matlock.dutchp2p.com/zh/#wasm-instant-audit)、文档、基准测试与智能体发现规范现已开放。

```bash
# 本地 stdio 无头 MCP（无需全局安装，0 开放端口）
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 常用工作站 CLI 流程
matlock profile
matlock scan . --format=cbom
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
matlock precommit
matlock ui
matlock review
matlock connect
matlock doctor --repair
```

- **版本校验与下载（`SHA256SUMS`）：** [快速开始与下载](https://matlock.dutchp2p.com/zh/get-started#download) — Windows 10/11（同时上架 [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)）、Linux（`AppImage`/`.deb`）与 GoogleBook（`.deb`）桌面图形界面；面向 Linux `x64`/`arm64`、Windows `x64` 与 macOS `arm64` 的可选本地浏览器界面（`matlock ui`）与无头 `matlock-mcp`。
- **24 款 IDE、容器与 GitHub Action：** 一键 IDE 配置见 [连接](https://matlock.dutchp2p.com/zh/get-started#connect-dispatch)，经 SHA-256 校验的 2 行容器配置见 [CLI 与容器快速开始](https://matlock.dutchp2p.com/zh/get-started#cli-quickstart)，CI 使用 `Dutchp2p/matlock-public@v1`（[action.yml](../../../action.yml)），自主智能体文档见 [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md)。
- **可复现基准测试（减少 89%–98.6% 词元）：** 在 9 个核心 CI / 共 21 个固定开源仓库上本地实测（含 Ruby/Rails、PHP/Laravel 与 Swift/SwiftUI 在内的 21 个仓库热地图中位数为 50.5 ms）。前往 [文档与基准](https://matlock.dutchp2p.com/zh/docs#benchmarks) 查看完整结果或查阅 [benchmarks/METHOD.md](../../../benchmarks/METHOD.md)。

---

## 2. Issues 与 Pull Requests

欢迎使用全部 9 种受支持语言在 [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues) 提交缺陷报告、误报反馈、问题咨询与功能建议。欢迎针对文档、翻译、CI 模板与基准脚本提交 Pull Request（支持 `MATLOCK_OFFLINE=1` 离线气隙环境）——请参阅 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) 与 [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md)。如需直接支持，请访问 [联系支持](https://matlock.dutchp2p.com/zh/contact/)。

---

## 3. 政策、发现与范围

- **政策与社区：** [安全政策](https://matlock.dutchp2p.com/zh/security) · [隐私政策](https://matlock.dutchp2p.com/zh/privacy) · [EULA](https://matlock.dutchp2p.com/zh/eula) · [销售条款](https://matlock.dutchp2p.com/zh/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **发现与软件包：** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **其他名称：** ماتلوك (阿拉伯语) · マトロック (日语) · 매트록 (韩语) · 马特洛克 (中文)

> **范围与法律声明：** 免费本地扫描返回真实问题/风险计数与密码学 SHA 承诺证明（0 坐标、0 上传、0 提交阻塞）；完整代码库地图、LSP 追踪、Echo 实测验证、精确坐标与修复上下文可通过 [马特洛克专业版](https://matlock.dutchp2p.com/zh/pricing) 或 [M2M 配额](https://matlock.dutchp2p.com/.well-known/auth.md) 解锁。马特洛克依据 MITRE CWE、IEEE Std 1003.1 POSIX、CISA SSDF（`NIST SP 800-218`）、AICPA SOC 2 Trust Services Criteria（`CC6`、`CC7`、`CC8`、`C1`、`PI1`）、NIST SP 800-171 / 800-53、ISO/IEC 27001 附录 A、不计分的后量子密码（NIST FIPS 203、FIPS 204、FIPS 205）就绪度以及应用商店/法规预检评估代码库与流水线技术控制。马特洛克不保证软件毫无缺陷，不出具正式第三方鉴证报告，亦不提供由独立执业注册会计师事务所（CPA）、C3PAO、FedRAMP 3PAO 或经认可的 ISO 认证机构签发的认证。
