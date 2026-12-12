<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# Matlock — Agent & Developer Tools

**English** · [Español](docs/i18n/es/README.md) · [Português](docs/i18n/pt/README.md) · [Français](docs/i18n/fr/README.md) · [Deutsch](docs/i18n/de/README.md) · [简体中文](docs/i18n/zh/README.md) · [العربية](docs/i18n/ar/README.md) · [日本語](docs/i18n/ja/README.md) · [한국어](docs/i18n/ko/README.md)

**Your AI Agent says it's ready for production, is it?** · *Efficient. Exact. By the book.*

[![Matlock](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/en/#wasm-instant-audit)

**[Official Website](https://matlock.dutchp2p.com/en/)** · **[Free Browser Scan (0 Uploads)](https://matlock.dutchp2p.com/en/#wasm-instant-audit)** · **[Get Started & Downloads](https://matlock.dutchp2p.com/en/get-started)** · **[Docs & Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks)** · **[Live Pricing](https://matlock.dutchp2p.com/en/pricing)** · **[Owner's Manual](https://matlock.dutchp2p.com/en/manual)** · **[Support](https://matlock.dutchp2p.com/en/contact/)**

**Matlock DevTools (`matlock.dutchp2p.com`)** · **Matlock — Agent & Developer Tools.** Give any AI coding agent `12` local and container tools (`matlock_toc`..`matlock_help`) to build and maintain new and existing software safely and offline—with an auto-updating codebase map, pre-CI/CD dry runs before push, Safeguard test protection, and a built-in compliance harness (`89%–98%` fewer context tokens; zero uploads, no commit blocks). Run a quick free browser scan for a provisional **Resolution Progress** score and printable **Codebase Profile Report** at [matlock.dutchp2p.com](https://matlock.dutchp2p.com/en/#wasm-instant-audit), or explore full details at [Capabilities](https://matlock.dutchp2p.com/en/#capabilities) and [Docs](https://matlock.dutchp2p.com/en/docs).

> **Public Mirror (Why GitHub Shows JavaScript):** This repository mirrors verified docs, MCP/IDE manifests, reproducible benchmarks, `22` CI/CD templates (`docs/ci_templates/`), and the GitHub Action ([action.yml](action.yml)). Compiled native binaries (Windows, Linux, GoogleBook, macOS `arm64`) and the browser WASM engine ship from [Get Started & Downloads](https://matlock.dutchp2p.com/en/get-started#download) with `SHA256SUMS` verification.

---

## 1. Developer Quickstart & CI

> **Beta testing in progress — opening soon:** Desktop installers, CLI/MCP packages (`npx`, `uvx`, `ghcr.io`, Microsoft Store), catalog installs, and live billing are paused during beta testing. The [Free Browser WASM Scan](https://matlock.dutchp2p.com/en/#wasm-instant-audit), documentation, benchmarks, and agent discovery specs are open now.

```bash
# Headless MCP over local stdio (zero global install, 0 open ports)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Common workstation CLI flows
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **Release Verification & Downloads (`SHA256SUMS`):** [Get Started & Downloads](https://matlock.dutchp2p.com/en/get-started#download) — Desktop GUI for Windows 10/11 (also on [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`), and GoogleBook (`.deb`); headless `matlock-mcp` for Linux `x64`/`arm64`, Windows `x64`, and macOS `arm64`.
- **24 IDEs, Containers & GitHub Action:** 1-click IDE sheets at [Connect](https://matlock.dutchp2p.com/en/get-started#connect-dispatch), SHA-256 verified 2-line container setups at [CLI & Container Quickstart](https://matlock.dutchp2p.com/en/get-started#cli-quickstart), CI via `Dutchp2p/matlock-public@v1` ([action.yml](action.yml)), and autonomous agent docs at [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Reproducible Benchmarks (`89%–98%` Token Cut):** Measured locally across `6` pinned open-source repos (`39–76 ms` warm maps) — view full results at [Docs & Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) or inspect [benchmarks/METHOD.md](benchmarks/METHOD.md).

---

## 2. Issues & Pull Requests

Bug reports, false-positive reports, questions, and ideas are welcome in all `9` supported languages via [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Pull requests are welcome for docs, translations, CI templates, and benchmark scripts (`MATLOCK_OFFLINE=1` air-gap ready). For direct support, use [Support](https://matlock.dutchp2p.com/en/contact/).

---

## 3. Policies, Discovery & Scope

- **Policies & Discovery:** [`SECURITY.md`](SECURITY.md) · [`PRIVACY.md`](PRIVACY.md) · [`EULA.md`](EULA.md) · [`TERMS_OF_SALE.md`](TERMS_OF_SALE.md) · [`llms.txt`](llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Also known as:** ماتلوك (Arabic) · マトロック (Japanese) · 매트록 (Korean) · 马特洛克 (Chinese)

> **Scope & Legal Notice:** Free local scans return real issue/risk counts and a cryptographic SHA commitment proof (`0` coordinates, `0` uploads, `0` commit blocks); full codebase maps, LSP traces, Echo verification, exact coordinates, and repair context unlock via [Matlock Pro](https://matlock.dutchp2p.com/en/pricing) or [M2M allowance](https://matlock.dutchp2p.com/.well-known/auth.md). Matlock evaluates technical codebase and pipeline controls against MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Annex A, and store/regulatory pre-checks. Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm, C3PAO, FedRAMP 3PAO, or accredited certification body.
