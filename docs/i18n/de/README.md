<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# Matlock — Werkzeuge für Agenten & Entwickler (Deutsch)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · **Deutsch** · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Ihr KI-Agent sagt, es ist bereit für die Produktion — stimmt das?** · *Effizient. Exakt. Regelkonform.*

[![Matlock](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/de/#wasm-instant-audit)

**[Offizielle Website](https://matlock.dutchp2p.com/de/)** · **[Kostenloser Browser-Scan (0 Uploads)](https://matlock.dutchp2p.com/de/#wasm-instant-audit)** · **[Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started)** · **[Doku & Benchmarks](https://matlock.dutchp2p.com/de/docs#benchmarks)** · **[Aktuelle Preise](https://matlock.dutchp2p.com/de/pricing)** · **[Handbuch](https://matlock.dutchp2p.com/de/manual)** · **[Support](https://matlock.dutchp2p.com/de/contact/)**

> **Hinweis:** The English version of this document is legally binding ([English](../../../README.md)). Diese Übersetzung dient ausschließlich Ihrer Information.

**Matlock — Werkzeuge für Agenten & Entwickler.** Geben Sie jedem KI-Coding-Agenten `12` lokale und Container-Werkzeuge (`matlock_toc`..`matlock_help`), um neue und bestehende Software sicher und offline zu entwickeln und zu pflegen — mit selbstaktualisierender Codebase-Karte, Pre-CI/CD-Probeläufen vor dem Push, Safeguard-Testschutz und integrierter Compliance-Prüfung (`89%–98%` weniger Kontext-Tokens; `0` Uploads, `0` Commit-Blockaden). Starten Sie einen kostenlosen lokalen Browser-Scan für einen vorläufigen **Lösungsfortschritt** und einen druckbaren **Codebase-Profilbericht** auf [matlock.dutchp2p.com](https://matlock.dutchp2p.com/de/#wasm-instant-audit), oder lesen Sie alle Details unter [Funktionsumfang](https://matlock.dutchp2p.com/de/#capabilities) und [Dokumentation](https://matlock.dutchp2p.com/de/docs).

> **Öffentlicher Spiegel (Warum GitHub JavaScript anzeigt):** Dieses Repository spiegelt geprüfte Dokumentation, MCP/IDE-Manifeste, reproduzierbare Benchmarks, `22` CI/CD-Vorlagen (`docs/ci_templates/`) und die GitHub Action ([action.yml](../../../action.yml)). Die kompilierten nativen Binärdateien (Windows, Linux, GoogleBook, macOS `arm64`) und die Browser-WASM-Engine erhalten Sie `SHA256SUMS`-geprüft unter [Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started#download).

---

## 1. Entwickler-Schnellstart & CI

> **Betatest läuft — Eröffnung in Kürze:** Desktop-Installer, CLI/MCP-Pakete (`npx`, `uvx`, `ghcr.io`, Microsoft Store), Katalog-Installationen und die Live-Abrechnung sind während des Betatests pausiert. Der [Kostenlose Browser-Scan](https://matlock.dutchp2p.com/de/#wasm-instant-audit), die Dokumentation, Benchmarks und Agent-Discovery-Spezifikationen sind bereits offen.

```bash
# Headless MCP über lokales stdio (keine globale Installation, 0 offene Ports)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Typische Workstation-CLI-Befehle
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **Release-Prüfung & Downloads (`SHA256SUMS`):** [Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started#download) — Desktop-GUI für Windows 10/11 (auch im [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) und GoogleBook (`.deb`); Headless-`matlock-mcp` für Linux `x64`/`arm64`, Windows `x64` und macOS `arm64`.
- **24 IDEs, Container & GitHub Action:** 1-Klick-IDE-Vorlagen unter [Verbinden](https://matlock.dutchp2p.com/de/get-started#connect-dispatch), `SHA-256`-geprüfte 2-Zeilen-Container-Setups unter [CLI- & Container-Schnellstart](https://matlock.dutchp2p.com/de/get-started#cli-quickstart), CI über `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) sowie autonome Agenten-Doku unter [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Reproduzierbare Benchmarks (`89%–98%` weniger Tokens):** Lokal gemessen auf `6` SHA-gepinnten Open-Source-Repos (`39–76 ms` warme Karten) — vollständige Ergebnisse unter [Doku & Benchmarks](https://matlock.dutchp2p.com/de/docs#benchmarks) oder [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues & Pull Requests

Fehlerberichte, Falsch-Positiv-Meldungen, Fragen und Vorschläge sind in allen `9` unterstützten Sprachen willkommen über [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Pull Requests sind für Dokumentation, Übersetzungen, CI-Vorlagen und Benchmark-Skripte willkommen (`MATLOCK_OFFLINE=1` Air-Gap-fähig). Für direkten Support nutzen Sie [Support](https://matlock.dutchp2p.com/de/contact/).

---

## 3. Richtlinien, Discovery & Geltungsbereich

- **Richtlinien & Discovery:** [Sicherheit](https://matlock.dutchp2p.com/de/security) · [Datenschutz](https://matlock.dutchp2p.com/de/privacy) · [EULA](https://matlock.dutchp2p.com/de/eula) · [Verkaufsbedingungen](https://matlock.dutchp2p.com/de/terms) · [Impressum](https://matlock.dutchp2p.com/de/impressum) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Auch bekannt als:** ماتلوك (Arabisch) · マトロック (Japanisch) · 매트록 (Koreanisch) · 马特洛克 (Chinesisch)

> **Geltungsbereich & rechtlicher Hinweis:** Kostenlose lokale Scans liefern echte Problemzahlen und einen kryptografischen SHA-Nachweis (`0` Koordinaten, `0` Uploads, `0` Commit-Blockaden); vollständige Codebase-Karten, LSP-Traces, Echo-Verifikation, exakte Koordinaten und Reparaturkontext werden über [Matlock Pro](https://matlock.dutchp2p.com/de/pricing) oder [M2M-Guthaben](https://matlock.dutchp2p.com/.well-known/auth.md) freigeschaltet. Matlock bewertet technische Codebase- und Pipeline-Kontrollen nach MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anhang A sowie technischen Store-/Regel-Vorprüfungen. Matlock garantiert keine fehlerfreie Software, erstellt keine formellen Drittparteien-Testate und erteilt keine Zertifizierungen einer unabhängigen zugelassenen Wirtschaftsprüfungsgesellschaft (CPA), C3PAO, FedRAMP 3PAO oder akkreditierten Zertifizierungsstelle.
