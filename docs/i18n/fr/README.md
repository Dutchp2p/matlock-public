<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# Outils de développement Matlock (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · **Français** · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Votre agent IA affirme que c’est prêt pour la production, l’est-il vraiment ?**

[![Matlock DevTools](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/fr/#wasm-instant-audit)

**[Site officiel](https://matlock.dutchp2p.com/fr/)** · **[Analyse locale gratuite (0 envoi)](https://matlock.dutchp2p.com/fr/#wasm-instant-audit)** · **[Démarrer et téléchargements](https://matlock.dutchp2p.com/fr/get-started)** · **[Doc et benchmarks](https://matlock.dutchp2p.com/fr/docs#benchmarks)** · **[Tarifs en direct](https://matlock.dutchp2p.com/fr/pricing)** · **[Manuel utilisateur](https://matlock.dutchp2p.com/fr/manual)** · **[Support](https://matlock.dutchp2p.com/fr/contact/)**

> **Avis :** La version anglaise de ce document fait foi sur le plan juridique. The English version of this document is legally binding ([English](../../../README.md)). Cette traduction est fournie uniquement par commodité.

**Outils de développement Matlock (Matlock DevTools)** (matlock.dutchp2p.com, par Dutch P2P) · **Matlock — Outils pour agents et développeurs.** Matlock DevTools fournit des outils de développement de code et d’applications 100 % locaux pour concevoir et maintenir des logiciels nouveaux et existants en toute sécurité et hors ligne — accélérant le développement, vérifiant la fiabilité des agents IA, verrouillant les fichiers et tests critiques contre toute modification silencieuse, et économisant jusqu’à 96 % (89 %–98,6 % vérifiés sur 9 dépôts CI principaux / 21 dépôts open source épinglés au total, médiane de 50.5 ms en carte chaude) des jetons de revue. Détectez les erreurs, les secrets exposés, la préparation à la cryptographie post-quantique (PQC) (`--format=cbom`) ainsi que les motifs de rejet des boutiques d’applications ou de conformité sous Windows, Linux, GoogleBook, macOS et plus de 15 langages (dont TypeScript/JS, Python, Go, Rust, Dart/Flutter, Java/Kotlin, C/C++, C#/.NET, Ruby/Rails, PHP/Laravel et Swift/SwiftUI) avec zéro téléversement et zéro blocage de commit. Lancez une [Analyse locale gratuite](https://matlock.dutchp2p.com/fr/#wasm-instant-audit) dans la mémoire du navigateur pour obtenir un score provisoire de **Progression de résolution** et un **Rapport de profil de code** imprimable, ou consultez toutes les capacités et mesures sur [Doc et benchmarks](https://matlock.dutchp2p.com/fr/docs#benchmarks).

> **Miroir public (pourquoi GitHub affiche JavaScript) :** Ce dépôt héberge la documentation vérifiée, les manifestes MCP et IDE, les benchmarks reproductibles, 16 fichiers modèles CI/CD de démarrage couvrant 22 fournisseurs CI/CD mondiaux (`docs/ci_templates/`) et la GitHub Action ([action.yml](../../../action.yml)). Les binaires natifs compilés (Windows, Linux, GoogleBook, macOS `arm64`) et le moteur d’analyse dans le navigateur sont distribués depuis [Démarrer et téléchargements](https://matlock.dutchp2p.com/fr/get-started#download) avec vérification `SHA256SUMS`.

---

## 1. Démarrage rapide développeur et CI

> **Tests bêta en cours (pause pré-lancement) :** Les installateurs de bureau, paquets CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), installations depuis les catalogues et la facturation en direct sont en pause pendant les tests bêta. L’[Analyse locale gratuite](https://matlock.dutchp2p.com/fr/#wasm-instant-audit), la documentation, les benchmarks et les spécifications de découverte d’agents sont ouverts dès maintenant.

```bash
# MCP sans affichage sur stdio local (zéro installation globale, 0 port ouvert)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Flux CLI courants sur poste de travail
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

- **Vérification des versions et téléchargements (`SHA256SUMS`) :** [Démarrer et téléchargements](https://matlock.dutchp2p.com/fr/get-started#download) — Interface bureau pour Windows 10/11 (également sur [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) et GoogleBook (`.deb`) ; interface navigateur locale facultative (`matlock ui`) et `matlock-mcp` sans affichage pour Linux `x64`/`arm64`, Windows `x64` et macOS `arm64`.
- **24 IDE, conteneurs et GitHub Action :** Fiches IDE en 1 clic sur [Connecter](https://matlock.dutchp2p.com/fr/get-started#connect-dispatch), installations conteneurs en 2 lignes vérifiées par `SHA-256` sur [Démarrage rapide CLI et conteneurs](https://matlock.dutchp2p.com/fr/get-started#cli-quickstart), CI via `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) et documentation pour agents autonomes sur [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproductibles (89 %–98,6 % de jetons en moins) :** Mesurés localement sur 9 dépôts CI principaux / 21 dépôts open source épinglés au total (médiane de 50.5 ms en carte chaude sur 21 dépôts dont Ruby/Rails, PHP/Laravel et Swift/SwiftUI). Consultez les résultats complets sur [Doc et benchmarks](https://matlock.dutchp2p.com/fr/docs#benchmarks) ou parcourez [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues et Pull Requests

Les signalements de bogues, faux positifs, questions et idées sont les bienvenus dans les 9 langues prises en charge via [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Les pull requests sont les bienvenues pour la documentation, les traductions, les modèles CI et les scripts de benchmarks (prêts hors réseau avec `MATLOCK_OFFLINE=1`) — consultez [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) et [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md). Pour un support direct, utilisez [Support](https://matlock.dutchp2p.com/fr/contact/).

---

## 3. Politiques, découverte et périmètre

- **Politiques et communauté :** [Sécurité](https://matlock.dutchp2p.com/fr/security) · [Confidentialité](https://matlock.dutchp2p.com/fr/privacy) · [CLUF (EULA)](https://matlock.dutchp2p.com/fr/eula) · [Conditions de vente](https://matlock.dutchp2p.com/fr/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **Découverte et paquets :** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Aussi connu sous le nom de :** ماتلوك (Arabe) · マトロック (Japonais) · 매트록 (Coréen) · 马特洛克 (Chinois)

> **Périmètre et avis juridique :** Les analyses locales gratuites renvoient les compteurs réels d’anomalies et de risques ainsi qu’une preuve cryptographique d’engagement SHA (0 coordonnée, 0 téléversement, 0 blocage de commit) ; les cartes complètes du code, traces LSP, vérifications Echo, coordonnées exactes et contextes de réparation se débloquent via [Matlock Pro](https://matlock.dutchp2p.com/fr/pricing) ou une [allocation M2M](https://matlock.dutchp2p.com/.well-known/auth.md). Matlock DevTools évalue les contrôles techniques de code et de pipeline face aux référentiels MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Annexe A, la préparation hors score à la cryptographie post-quantique (NIST FIPS 203, FIPS 204 et FIPS 205), ainsi que les pré-vérifications de boutiques et réglementations. Matlock ne garantit pas un logiciel exempt de défauts, n’émet pas de rapports formels d’attestation par un tiers et ne fournit aucune certification d’un cabinet indépendant d’expertise comptable agréé (CPA), C3PAO, FedRAMP 3PAO ou organisme accrédité de certification ISO.
