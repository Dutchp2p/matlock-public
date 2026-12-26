<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# Matlock-Entwicklertools (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · **Deutsch** · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Dein KI-Agent sagt, es ist bereit für die Produktion, stimmt das?**

[![Matlock DevTools](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/de/#wasm-instant-audit)

**[Offizielle Website](https://matlock.dutchp2p.com/de/)** · **[Kostenloser lokaler Scan (0 Uploads)](https://matlock.dutchp2p.com/de/#wasm-instant-audit)** · **[Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started)** · **[Doku & Benchmarks](https://matlock.dutchp2p.com/de/docs#benchmarks)** · **[Aktuelle Preise](https://matlock.dutchp2p.com/de/pricing)** · **[Benutzerhandbuch](https://matlock.dutchp2p.com/de/manual)** · **[Support](https://matlock.dutchp2p.com/de/contact/)**

> **Hinweis:** Die englische Fassung dieses Dokuments ist rechtsverbindlich. The English version of this document is legally binding ([English](../../../README.md)). Diese Übersetzung dient ausschließlich deiner Information.

**Matlock-Entwicklertools (Matlock DevTools)** (matlock.dutchp2p.com, von Dutch P2P) · **Matlock — Werkzeuge für Agenten & Entwickler.** Matlock DevTools liefert 100 % lokale Code- und Anwendungsentwicklungstools, um neue und bestehende Software sicher und offline zu entwickeln und zu pflegen — sie beschleunigen deine Entwicklung, prüfen Aussagen von KI-Agenten, schützen kritische Dateien und Tests vor stillen Änderungen und sparen bis zu 96 % (89 %–98,6 % verifiziert über 9 Kern-CI- / 21 angepinnte Open-Source-Repos insgesamt, 50.5 ms Median für warme Karten) der Prüf-Tokens. Erkenne Fehler, offengelegte Geheimnisse, Post-Quanten-Kryptografie-(PQC-)Bereitschaft (`--format=cbom`) sowie App-Store- oder Compliance-Ablehnungsgründe unter Windows, Linux, GoogleBook, macOS und in 15+ Sprachen (inkl. TypeScript/JS, Python, Go, Rust, Dart/Flutter, Java/Kotlin, C/C++, C#/.NET, Ruby/Rails, PHP/Laravel und Swift/SwiftUI) mit null Uploads und ohne Commit-Blockaden. Starte einen [Kostenlosen lokalen Scan](https://matlock.dutchp2p.com/de/#wasm-instant-audit) im Browser-Speicher für einen vorläufigen **Lösungsfortschritt** und einen druckbaren **Codebase-Profilbericht**, oder sieh dir alle Funktionen und Messwerte unter [Doku & Benchmarks](https://matlock.dutchp2p.com/de/docs#benchmarks) an.

> **Öffentlicher Spiegel (Warum GitHub JavaScript anzeigt):** Dieses Repository spiegelt geprüfte Dokumentation, MCP- und IDE-Manifeste, reproduzierbare Benchmarks, 16 CI/CD-Startvorlagen für 22 globale CI/CD-Anbieter (`docs/ci_templates/`) und die GitHub Action ([action.yml](../../../action.yml)). Die kompilierten nativen Binärdateien (Windows, Linux, GoogleBook, macOS `arm64`) und die lokale Browser-Scan-Engine erhältst du unter [Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started#download) mit `SHA256SUMS`-Prüfung.

---

## 1. Entwickler-Schnellstart & CI

> **Betatest läuft (Pause vor dem Start):** Desktop-Installer, CLI/MCP-Pakete (`npx`, `uvx`, `ghcr.io`, Microsoft Store), Katalog-Installationen und die Live-Abrechnung sind während des Betatests pausiert. Der [Kostenlose lokale Scan](https://matlock.dutchp2p.com/de/#wasm-instant-audit), die Dokumentation, Benchmarks und Agent-Discovery-Spezifikationen sind bereits offen.

```bash
# Headless MCP über lokales stdio (null globale Installation, 0 offene Ports)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Häufige Workstation-CLI-Abläufe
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

- **Release-Prüfung & Downloads (`SHA256SUMS`):** [Loslegen & Downloads](https://matlock.dutchp2p.com/de/get-started#download) — Desktop-GUI für Windows 10/11 (auch im [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) und GoogleBook (`.deb`); optionale lokale Browser-Oberfläche (`matlock ui`) und anzeigefreies `matlock-mcp` für Linux `x64`/`arm64`, Windows `x64` und macOS `arm64`.
- **24 IDEs, Container & GitHub Action:** 1-Klick-IDE-Vorlagen unter [Verbinden](https://matlock.dutchp2p.com/de/get-started#connect-dispatch), `SHA-256`-geprüfte 2-Zeilen-Container-Setups unter [CLI- & Container-Schnellstart](https://matlock.dutchp2p.com/de/get-started#cli-quickstart), CI über `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) und autonome Agenten-Doku unter [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Reproduzierbare Benchmarks (89 %–98,6 % weniger Tokens):** Lokal gemessen über 9 Kern-CI- / 21 angepinnte Open-Source-Repos insgesamt (50.5 ms Median für warme Karten über 21 Repos inkl. Ruby/Rails, PHP/Laravel und Swift/SwiftUI). Vollständige Ergebnisse unter [Doku & Benchmarks](https://matlock.dutchp2p.com/de/docs#benchmarks) oder in [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues & Pull Requests

Fehlerberichte, Falsch-Positiv-Meldungen, Fragen und Ideen sind in allen 9 unterstützten Sprachen willkommen über [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Pull Requests sind für Dokumentation, Übersetzungen, CI-Vorlagen und Benchmark-Skripte willkommen (`MATLOCK_OFFLINE=1` Air-Gap-fähig) — siehe [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) und [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md). Für direkten Support nutze [Support](https://matlock.dutchp2p.com/de/contact/).

---

## 3. Richtlinien, Discovery & Geltungsbereich

- **Richtlinien & Community:** [Sicherheit](https://matlock.dutchp2p.com/de/security) · [Datenschutz](https://matlock.dutchp2p.com/de/privacy) · [EULA](https://matlock.dutchp2p.com/de/eula) · [Verkaufsbedingungen](https://matlock.dutchp2p.com/de/terms) · [Impressum](https://matlock.dutchp2p.com/de/impressum) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **Discovery & Pakete:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Auch bekannt als:** ماتلوك (Arabisch) · マトロック (Japanisch) · 매트록 (Koreanisch) · 马特洛克 (Chinesisch)

> **Geltungsbereich & rechtlicher Hinweis:** Kostenlose lokale Scans liefern echte Problem- und Risikozahlen sowie einen kryptografischen SHA-Nachweis (0 Koordinaten, 0 Uploads, 0 Commit-Blockaden); vollständige Codebase-Karten, LSP-Traces, Echo-Prüfung, exakte Koordinaten und Reparaturkontext schaltest du über [Matlock Pro](https://matlock.dutchp2p.com/de/pricing) oder ein [M2M-Kontingent](https://matlock.dutchp2p.com/.well-known/auth.md) frei. Matlock DevTools bewertet technische Codebase- und Pipeline-Kontrollen nach MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anhang A, nicht punktewirksamer Post-Quanten-Kryptografie-Bereitschaft (NIST FIPS 203, FIPS 204 und FIPS 205) sowie Store- und Regel-Vorprüfungen. Matlock garantiert keine fehlerfreie Software, erstellt keine formellen Drittparteien-Testate und erteilt keine Zertifizierungen einer unabhängigen zugelassenen Wirtschaftsprüfungsgesellschaft (CPA), C3PAO, FedRAMP 3PAO oder akkreditierten ISO-Zertifizierungsstelle.
