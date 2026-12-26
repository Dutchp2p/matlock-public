# Contributing to Matlock DevTools Public Docs & Mirror

**Publisher:** Matlock by Dutch P2P · https://matlock.dutchp2p.com

Thank you for helping improve Matlock DevTools documentation, translations, CI/CD templates, and reproducible benchmarks.

---

## 1. Proprietary Software Scope

Matlock DevTools native desktop applications, CLI binaries, headless MCP binaries, and browser scan modules are **proprietary commercial software** governed by [`LICENSE`](LICENSE) and [`EULA.md`](EULA.md). They are not open source, and source code for compiled binaries is not hosted in this repository.

This public repository welcomes community issues and pull requests strictly for public assets:

- Bug reports and scanner false-positive reports with minimal reproduction steps
- Documentation clarity fixes and 9-language translation improvements (English, Español, Português, Français, Deutsch, 简体中文, العربية, 日本語, 한국어)
- Starter CI/CD templates under `docs/ci_templates/`
- Reproducible benchmark scripts and methodology documentation under `benchmarks/`

## 2. Protect Secrets & License Keys Before Posting

Before opening an issue or pull request, check your logs, screenshots, and snippets:

- **Never post** your 24-character license key, headless gas key (`MATLOCK_GAS_KEY`), API keys, passwords, SMTP credentials, private keys, or proprietary customer source code.
- Use minimal synthetic examples (5 to 20 lines) to demonstrate false positives or language-parser edge cases.
- For air-gapped or offline issue verification, reproduce with `MATLOCK_OFFLINE=1` and note your OS, shell, and Matlock DevTools version (`matlock --version`).

## 3. Reporting Bugs, False Positives & Security Issues

- **Bugs & Feature Ideas:** Open a [GitHub Issue](https://github.com/Dutchp2p/matlock-public/issues) in any of the 9 supported languages.
- **False Positives:** Use the False Positive issue template with the language, minimal synthetic snippet, and expected behavior.
- **Security Vulnerabilities:** Do **not** open a public issue. Report privately to **`dutch@dutchp2p.com`** with `[SECURITY]` in the subject line or via [GitHub Security Advisories](https://github.com/Dutchp2p/matlock-public/security/advisories/new) per [`SECURITY.md`](SECURITY.md).
- **Direct Billing or Support Questions:** Use [Support & Contact](https://matlock.dutchp2p.com/en/contact/).

## 4. Pull Request Guidelines

- Keep pull requests focused on one clear change (a translation fix, doc update, CI template, or benchmark improvement).
- Use plain language, pure LF (`\n`) line endings, and zero emojis.
- Never alter copyright headers, legal notices, or binding English legal terms without prior maintainer discussion.
- By submitting a pull request to this public documentation and template repository, you confirm that your contribution is your original work and grant Dutch P2P a perpetual, worldwide, royalty-free right to use, publish, translate, and distribute it with Matlock DevTools documentation and templates.

All contributors agree to abide by [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com
