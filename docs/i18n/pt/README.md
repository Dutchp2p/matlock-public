<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# Ferramentas de desenvolvimento Matlock (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · **Português** · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Seu agente de IA diz que está pronto para produção. Será mesmo?**

[![Matlock DevTools](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/pt/#wasm-instant-audit)

**[Site Oficial](https://matlock.dutchp2p.com/pt/)** · **[Análise Local Gratuita (0 Envios)](https://matlock.dutchp2p.com/pt/#wasm-instant-audit)** · **[Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started)** · **[Documentação e Benchmarks](https://matlock.dutchp2p.com/pt/docs#benchmarks)** · **[Preços Vigentes](https://matlock.dutchp2p.com/pt/pricing)** · **[Manual do Proprietário](https://matlock.dutchp2p.com/pt/manual)** · **[Suporte](https://matlock.dutchp2p.com/pt/contact/)**

> **Aviso:** The English version of this document is legally binding ([English](../../../README.md)). Esta tradução é fornecida apenas para sua conveniência.

**Ferramentas de desenvolvimento Matlock (Matlock DevTools)** (matlock.dutchp2p.com, da Dutch P2P) · **Matlock — Ferramentas para Agentes e Desenvolvedores.** O Matlock DevTools oferece ferramentas 100 % locais de desenvolvimento de código e aplicativos para criar e manter software novo e existente com segurança e offline — acelerando o desenvolvimento, verificando a veracidade dos agentes de IA, travando arquivos e testes críticos contra alterações silenciosas e economizando até 96 % (89 %–98.6 % verificados em 9 repositórios CI principais / 21 repositórios de código aberto fixados no total, mediana de 50.5 ms em mapa quente) dos tokens de revisão. Detecte erros, segredos expostos, prontidão em Criptografia Pós-Quântica (PQC) (`--format=cbom`) e rejeições de lojas de aplicativos ou conformidade no Windows, Linux, GoogleBook, macOS e em mais de 15 linguagens (incluindo TypeScript/JS, Python, Go, Rust, Dart/Flutter, Java/Kotlin, C/C++, C#/.NET, Ruby/Rails, PHP/Laravel e Swift/SwiftUI) com zero envios e sem bloqueios de commit. Execute uma [Análise Local Gratuita](https://matlock.dutchp2p.com/pt/#wasm-instant-audit) na memória do navegador para obter uma pontuação provisória de **Progresso de resolução** e um **Relatório de perfil de código** imprimível, ou confira todos os recursos e benchmarks em [Documentação e Benchmarks](https://matlock.dutchp2p.com/pt/docs#benchmarks).

> **Espelho público (por que o GitHub exibe JavaScript):** Este repositório espelha documentação verificada, manifestos MCP e de IDE, benchmarks reproduzíveis, 16 arquivos de modelos iniciais de CI/CD cobrindo 22 provedores globais de CI/CD (`docs/ci_templates/`) e a GitHub Action ([action.yml](../../../action.yml)). Os binários nativos compilados (Windows, Linux, GoogleBook, macOS `arm64`) e o motor de análise no navegador são distribuídos em [Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started#download) com verificação `SHA256SUMS`.

---

## 1. Início rápido para desenvolvedores e CI

> **Testes beta em andamento (pausa pré-lançamento):** Os instaladores para desktop, pacotes CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), instalações por catálogo e o faturamento ao vivo estão pausados durante os testes beta. A [Análise Local Gratuita](https://matlock.dutchp2p.com/pt/#wasm-instant-audit), a documentação, os benchmarks e as especificações de descoberta de agentes já estão abertos.

```bash
# MCP sem interface em stdio local (sem instalação global, 0 portas abertas)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Fluxos comuns na CLI de estação de trabalho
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

- **Verificação de versões e downloads (`SHA256SUMS`):** [Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started#download) — App desktop para Windows 10/11 (também na [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) e GoogleBook (`.deb`); Interface Local no Navegador opcional (`matlock ui`) e `matlock-mcp` headless em Linux `x64`/`arm64`, Windows `x64` e macOS `arm64`.
- **24 IDEs, contêineres e GitHub Action:** Fichas de 1 clique por IDE em [Conectar](https://matlock.dutchp2p.com/pt/get-started#connect-dispatch), configurações de contêiner em 2 linhas verificadas por SHA-256 em [Início rápido CLI e contêineres](https://matlock.dutchp2p.com/pt/get-started#cli-quickstart), CI via `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) e documentação para agentes autônomos em [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproduzíveis (89 %–98.6 % menos tokens):** Medidos localmente em 9 repositórios CI principais / 21 repositórios de código aberto fixados no total (mediana de 50.5 ms em mapa quente nos 21 repositórios, incluindo Ruby/Rails, PHP/Laravel e Swift/SwiftUI). Veja os resultados completos em [Documentação e Benchmarks](https://matlock.dutchp2p.com/pt/docs#benchmarks) ou inspecione [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues e Pull Requests

Relatos de bugs, relatos de falsos positivos, dúvidas e ideias são bem-vindos nos 9 idiomas suportados via [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Pull requests são bem-vindos para documentação, traduções, modelos de CI e scripts de benchmarks (pronto para ambiente isolado com `MATLOCK_OFFLINE=1`) — consulte [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) e [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md). Para suporte direto, use [Suporte](https://matlock.dutchp2p.com/pt/contact/).

---

## 3. Políticas, descoberta e escopo

- **Políticas e comunidade:** [Segurança](https://matlock.dutchp2p.com/pt/security) · [Privacidade](https://matlock.dutchp2p.com/pt/privacy) · [EULA](https://matlock.dutchp2p.com/pt/eula) · [Termos de Venda](https://matlock.dutchp2p.com/pt/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **Descoberta e pacotes:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Também conhecido como:** ماتلوك (Árabe) · マトロック (Japonês) · 매트록 (Coreano) · 马特洛克 (Chinês)

> **Escopo e aviso legal:** Análises locais gratuitas retornam contagens reais de problemas e riscos junto com uma prova criptográfica de compromisso SHA (0 coordenadas, 0 envios, 0 bloqueios de commit); mapas completos do código, rastros LSP, verificação Echo, coordenadas exatas e contexto de reparo são desbloqueados via [Matlock Pro](https://matlock.dutchp2p.com/pt/pricing) ou [cota M2M](https://matlock.dutchp2p.com/.well-known/auth.md). O Matlock DevTools avalia controles técnicos de base de código e pipeline em relação a MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anexo A, prontidão não pontuável em Criptografia Pós-Quântica (NIST FIPS 203, FIPS 204 e FIPS 205) e pré-verificações de lojas e normas. O Matlock não garante software livre de defeitos, não emite relatórios formais de atestação de terceiros nem fornece certificações de uma firma independente de contadores públicos autorizados (CPA), C3PAO, FedRAMP 3PAO ou organismo acreditado de certificação ISO.
