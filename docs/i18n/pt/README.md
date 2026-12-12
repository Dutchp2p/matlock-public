<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# Matlock — Ferramentas para Agentes e Desenvolvedores (Português)

[English](../../../README.md) · [Español](../es/README.md) · **Português** · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Seu agente de IA diz que está pronto para produção — será mesmo?** · *Eficiente. Exato. Rigoroso.*

[![Matlock](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/pt/#wasm-instant-audit)

**[Site Oficial](https://matlock.dutchp2p.com/pt/)** · **[Análise Grátis no Navegador (0 Envios)](https://matlock.dutchp2p.com/pt/#wasm-instant-audit)** · **[Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started)** · **[Documentação e Benchmarks](https://matlock.dutchp2p.com/pt/docs#benchmarks)** · **[Preços Vigentes](https://matlock.dutchp2p.com/pt/pricing)** · **[Manual](https://matlock.dutchp2p.com/pt/manual)** · **[Suporte](https://matlock.dutchp2p.com/pt/contact/)**

> **Aviso:** The English version of this document is legally binding ([English](../../../README.md)). Esta tradução é fornecida apenas para sua conveniência.

**Matlock — Ferramentas para Agentes e Desenvolvedores.** Dê a qualquer agente de programação `12` ferramentas locais e de contêiner (`matlock_toc`..`matlock_help`) para criar e manter software novo e existente com segurança e offline — com mapa de código autoatualizável, simulações pré-CI/CD antes do push, proteção de testes Safeguard e verificação integrada de conformidade (`89%–98%` menos tokens de contexto; `0` uploads, `0` bloqueios de commit). Execute uma análise local gratuita no navegador para ver um **Progresso de resolução** provisório e um **Relatório de perfil de código** imprimível em [matlock.dutchp2p.com](https://matlock.dutchp2p.com/pt/#wasm-instant-audit), ou confira todos os detalhes em [Recursos](https://matlock.dutchp2p.com/pt/#capabilities) e [Documentação](https://matlock.dutchp2p.com/pt/docs).

> **Espelho público (por que o GitHub exibe JavaScript):** Este repositório espelha documentação verificada, manifestos MCP/IDE, benchmarks reproduzíveis, `22` modelos de CI/CD (`docs/ci_templates/`) e a GitHub Action ([action.yml](../../../action.yml)). Os binários nativos compilados (Windows, Linux, GoogleBook, macOS `arm64`) e o motor WASM são distribuídos com verificação `SHA256SUMS` em [Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started#download).

---

## 1. Início rápido para desenvolvedores e CI

> **Testes beta em andamento — abertura próxima:** Os instaladores para desktop, pacotes CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), instalações por catálogo e o faturamento ao vivo estão pausados durante os testes beta. A [Análise Grátis no Navegador](https://matlock.dutchp2p.com/pt/#wasm-instant-audit), a documentação, os benchmarks e as especificações de descoberta de agentes já estão abertos.

```bash
# MCP headless em stdio local (sem instalação global, 0 portas abertas)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Fluxos comuns de linha de comando
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **Verificação de versões e downloads (`SHA256SUMS`):** [Começar e Downloads](https://matlock.dutchp2p.com/pt/get-started#download) — App desktop para Windows 10/11 (também na [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) e GoogleBook (`.deb`); `matlock-mcp` headless para Linux `x64`/`arm64`, Windows `x64` e macOS `arm64`.
- **24 IDEs, contêineres e GitHub Action:** Fichas de 1 clique em [Conectar](https://matlock.dutchp2p.com/pt/get-started#connect-dispatch), configurações de contêiner em 2 linhas verificadas por `SHA-256` em [Início rápido CLI e contêineres](https://matlock.dutchp2p.com/pt/get-started#cli-quickstart), CI via `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) e guia autônomo em [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproduzíveis (`89%–98%` menos tokens):** Medidos localmente em `6` repositórios open source fixados por SHA (`39–76 ms` em mapas quentes) — veja o relatório completo em [Documentação e Benchmarks](https://matlock.dutchp2p.com/pt/docs#benchmarks) ou [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues e Pull Requests

Relatos de bugs, falsos positivos, dúvidas e sugestões são bem-vindos nos `9` idiomas suportados via [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Pull requests são bem-vindos para documentação, traduções, modelos de CI e scripts de benchmarks (pronto para air-gap com `MATLOCK_OFFLINE=1`). Para suporte direto, use [Suporte](https://matlock.dutchp2p.com/pt/contact/).

---

## 3. Políticas, descoberta e escopo

- **Políticas e descoberta:** [Segurança](https://matlock.dutchp2p.com/pt/security) · [Privacidade](https://matlock.dutchp2p.com/pt/privacy) · [EULA](https://matlock.dutchp2p.com/pt/eula) · [Termos de Venda](https://matlock.dutchp2p.com/pt/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **Também conhecido como:** ماتلوك (Árabe) · マトロック (Japonês) · 매트록 (Coreano) · 马特洛克 (Chinês)

> **Escopo e aviso legal:** Análises locais gratuitas retornam contagens reais de achados e prova criptográfica SHA (`0` coordenadas, `0` uploads, `0` bloqueios de commit); mapas completos, rastros LSP, verificação Echo, coordenadas exatas e contexto de reparo são desbloqueados via [Matlock Pro](https://matlock.dutchp2p.com/pt/pricing) ou [saldo M2M](https://matlock.dutchp2p.com/.well-known/auth.md). O Matlock avalia controles técnicos de código e pipeline segundo MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anexo A e pré-verificações técnicas de lojas/normas. O Matlock não garante software livre de defeitos, não emite relatórios formais de atestação de terceiros nem fornece certificações de uma firma independente de contadores públicos autorizados (CPA), C3PAO, FedRAMP 3PAO ou organismo acreditado.
