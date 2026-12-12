<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# Matlock — Outils pour Agents et Développeurs (Français)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · **Français** · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Votre agent IA affirme que c’est prêt pour la production — l’est-il vraiment ?** · *Efficace. Exact. Dans les règles.*

[![Matlock](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/fr/#wasm-instant-audit)

**[Site Officiel](https://matlock.dutchp2p.com/fr/)** · **[Analyse Gratuite Navigateur (0 Envoi)](https://matlock.dutchp2p.com/fr/#wasm-instant-audit)** · **[Démarrer et Téléchargements](https://matlock.dutchp2p.com/fr/get-started)** · **[Doc & Benchmarks](https://matlock.dutchp2p.com/fr/docs#benchmarks)** · **[Tarifs en Direct](https://matlock.dutchp2p.com/fr/pricing)** · **[Manuel](https://matlock.dutchp2p.com/fr/manual)** · **[Support](https://matlock.dutchp2p.com/fr/contact/)**

> **Avis :** The English version of this document is legally binding ([English](../../../README.md)). Cette traduction est fournie uniquement par commodité.

**Matlock — Outils pour Agents et Développeurs.** Offrez à tout agent de codage `12` outils locaux et en conteneur (`matlock_toc`..`matlock_help`) pour créer et maintenir des logiciels nouveaux et existants en toute sécurité et hors ligne : carte de code auto-actualisée, simulations pré-CI/CD avant le push, protection des tests Safeguard et harnais de conformité intégré (`89%–98%` de jetons de contexte en moins ; `0` téléversement, `0` blocage de commit). Lancez une analyse locale gratuite dans le navigateur pour obtenir une **Progression de résolution** provisoire et un **Rapport de profil de code** imprimable sur [matlock.dutchp2p.com](https://matlock.dutchp2p.com/fr/#wasm-instant-audit), ou consultez l’ensemble des détails sur [Capacités](https://matlock.dutchp2p.com/fr/#capabilities) et [Documentation](https://matlock.dutchp2p.com/fr/docs).

> **Miroir public (pourquoi GitHub affiche JavaScript) :** Ce dépôt héberge la documentation vérifiée, les manifestes MCP/IDE, les benchmarks reproductibles, `22` modèles CI/CD (`docs/ci_templates/`) et la GitHub Action ([action.yml](../../../action.yml)). Les binaires natifs compilés (Windows, Linux, GoogleBook, macOS `arm64`) et le moteur WASM navigateur sont distribués avec vérification `SHA256SUMS` sur [Démarrer et Téléchargements](https://matlock.dutchp2p.com/fr/get-started#download).

---

## 1. Démarrage rapide développeur et CI

> **Tests bêta en cours — ouverture prochaine :** Les installateurs desktop, paquets CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), installations depuis les catalogues et la facturation en direct sont en pause pendant les tests bêta. L’[Analyse Gratuite Navigateur](https://matlock.dutchp2p.com/fr/#wasm-instant-audit), la documentation, les benchmarks et les spécifications de découverte d’agents sont déjà ouverts.

```bash
# MCP headless en stdio local (sans installation globale, 0 port ouvert)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Commandes courantes sur poste de travail
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **Vérification des versions et téléchargements (`SHA256SUMS`) :** [Démarrer et Téléchargements](https://matlock.dutchp2p.com/fr/get-started#download) — App desktop pour Windows 10/11 (aussi sur [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) et GoogleBook (`.deb`) ; `matlock-mcp` headless pour Linux `x64`/`arm64`, Windows `x64` et macOS `arm64`.
- **24 IDE, conteneurs et GitHub Action :** Fiches 1 clic sur [Connecter](https://matlock.dutchp2p.com/fr/get-started#connect-dispatch), installations conteneurs en 2 lignes vérifiées `SHA-256` sur [Démarrage rapide CLI et conteneurs](https://matlock.dutchp2p.com/fr/get-started#cli-quickstart), CI via `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) et guide autonome sur [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproductibles (`89%–98%` de jetons en moins) :** Mesurés localement sur `6` dépôts open source épinglés par SHA (`39–76 ms` en carte chaude) — voir les résultats complets sur [Doc & Benchmarks](https://matlock.dutchp2p.com/fr/docs#benchmarks) ou [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues et Pull Requests

Signalements de bugs, faux positifs, questions et propositions sont les bienvenus dans les `9` langues prises en charge via [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Les pull requests sont bienvenues pour la documentation, les traductions, les modèles CI et les scripts de benchmarks (prêt air-gap via `MATLOCK_OFFLINE=1`). Pour un support direct, utilisez [Support](https://matlock.dutchp2p.com/fr/contact/).

---

## 3. Politiques, découverte et périmètre

- **Politiques et découverte :** [Sécurité](https://matlock.dutchp2p.com/fr/security) · [Confidentialité](https://matlock.dutchp2p.com/fr/privacy) · [EULA](https://matlock.dutchp2p.com/fr/eula) · [Conditions de vente](https://matlock.dutchp2p.com/fr/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Aussi connu sous le nom de :** ماتلوك (Arabe) · マトロック (Japonais) · 매트록 (Coréen) · 马特洛克 (Chinois)

> **Périmètre et avis juridique :** Les analyses locales gratuites fournissent les compteurs réels d’anomalies et une preuve cryptographique SHA (`0` coordonnée, `0` téléversement, `0` blocage de commit) ; cartes complètes, traces LSP, vérification Echo, coordonnées exactes et contexte de correction se débloquent via [Matlock Pro](https://matlock.dutchp2p.com/fr/pricing) ou [allocation M2M](https://matlock.dutchp2p.com/.well-known/auth.md). Matlock évalue des contrôles techniques de code et de pipeline selon MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Annexe A et des pré-vérifications techniques de boutiques/réglementations. Matlock ne garantit pas un logiciel exempt de défauts, n’émet pas de rapports formels d’attestation tiers et ne fournit aucune certification d’un cabinet comptable agréé indépendant (CPA), C3PAO, FedRAMP 3PAO ou organisme accrédité.
