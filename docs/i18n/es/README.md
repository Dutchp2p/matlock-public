<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# Matlock — Herramientas para Agentes y Desarrolladores (Español)

[English](../../../README.md) · **Español** · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Tu agente de IA dice que está listo para producción, ¿de verdad lo está?** · *Eficiente. Exacto. Según las reglas.*

[![Matlock](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/es/#wasm-instant-audit)

**[Sitio Web Oficial](https://matlock.dutchp2p.com/es/)** · **[Análisis Gratis en Navegador (0 Subidas)](https://matlock.dutchp2p.com/es/#wasm-instant-audit)** · **[Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started)** · **[Documentación y Benchmarks](https://matlock.dutchp2p.com/es/docs#benchmarks)** · **[Precios Vigentes](https://matlock.dutchp2p.com/es/pricing)** · **[Manual](https://matlock.dutchp2p.com/es/manual)** · **[Soporte](https://matlock.dutchp2p.com/es/contact/)**

> **Aviso:** The English version of this document is legally binding ([English](../../../README.md)). Esta traducción se proporciona únicamente para su comodidad.

**Matlock — Herramientas para Agentes y Desarrolladores.** Ofrece a cualquier agente de programación `12` herramientas locales y de contenedor (`matlock_toc`..`matlock_help`) para crear y mantener software nuevo y existente de forma segura y sin conexión: mapa de código autoactualizable, simulacros pre-CI/CD antes del push, protección de pruebas Safeguard y verificación integrada de cumplimiento (`89%–98%` menos tokens de contexto; `0` subidas, `0` bloqueos de commit). Ejecuta un análisis local gratuito en navegador para obtener un **Progreso de resolución** provisional y un **Informe de perfil de código** imprimible en [matlock.dutchp2p.com](https://matlock.dutchp2p.com/es/#wasm-instant-audit), o consulta todos los detalles en [Capacidades](https://matlock.dutchp2p.com/es/#capabilities) y [Documentación](https://matlock.dutchp2p.com/es/docs).

> **Espejo público (por qué GitHub muestra JavaScript):** Este repositorio distribuye documentación verificada, manifiestos MCP/IDE, benchmarks reproducibles, `22` plantillas CI/CD (`docs/ci_templates/`) y la GitHub Action ([action.yml](../../../action.yml)). Los binarios nativos compilados (Windows, Linux, GoogleBook, macOS `arm64`) y el motor WASM se descargan con verificación `SHA256SUMS` en [Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started#download).

---

## 1. Inicio rápido para desarrolladores y CI

> **Pruebas beta en curso — apertura pronta:** Los instaladores de escritorio, paquetes CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), instalaciones desde catálogos y la facturación en vivo están en pausa durante las pruebas beta. El [Análisis Gratis en Navegador](https://matlock.dutchp2p.com/es/#wasm-instant-audit), la documentación, los benchmarks y las especificaciones de descubrimiento de agentes ya están abiertos.

```bash
# MCP sin interfaz por stdio local (sin instalación global, 0 puertos abiertos)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Flujos habituales en estación de trabajo
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **Verificación de versiones y descargas (`SHA256SUMS`):** [Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started#download) — App de escritorio para Windows 10/11 (también en [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) y GoogleBook (`.deb`); `matlock-mcp` headless para Linux `x64`/`arm64`, Windows `x64` y macOS `arm64`.
- **24 IDEs, contenedores y GitHub Action:** Guías de 1 clic en [Conectar](https://matlock.dutchp2p.com/es/get-started#connect-dispatch), configuración de contenedores en 2 líneas verificada con `SHA-256` en [Inicio rápido CLI y contenedores](https://matlock.dutchp2p.com/es/get-started#cli-quickstart), CI con `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) y guía autónoma en [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproducibles (`89%–98%` menos tokens):** Medidos localmente en `6` repositorios públicos con SHA fijado (`39–76 ms` en mapas cálidos) — consulta el informe en [Documentación y Benchmarks](https://matlock.dutchp2p.com/es/docs#benchmarks) o [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues y Pull Requests

Reportes de errores, falsos positivos, preguntas y sugerencias son bienvenidos en los `9` idiomas compatibles mediante [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Aceptamos pull requests para documentación, traducciones, plantillas CI y scripts de benchmarks (listo para air-gap con `MATLOCK_OFFLINE=1`). Para soporte directo, usa [Soporte](https://matlock.dutchp2p.com/es/contact/).

---

## 3. Políticas, descubrimiento y alcance

- **Políticas y descubrimiento:** [Seguridad](https://matlock.dutchp2p.com/es/security) · [Privacidad](https://matlock.dutchp2p.com/es/privacy) · [EULA](https://matlock.dutchp2p.com/es/eula) · [Términos de venta](https://matlock.dutchp2p.com/es/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **También conocido como:** ماتلوك (Árabe) · マトロック (Japonés) · 매트록 (Coreano) · 马特洛克 (Chino)

> **Alcance y aviso legal:** Los análisis locales gratuitos muestran conteos reales de hallazgos y prueba criptográfica SHA (`0` coordenadas, `0` subidas, `0` bloqueos de commit); mapas completos, trazas LSP, verificación Echo, coordenadas exactas y contexto de reparación se desbloquean con [Matlock Pro](https://matlock.dutchp2p.com/es/pricing) o [saldo M2M](https://matlock.dutchp2p.com/.well-known/auth.md). Matlock evalúa controles técnicos de código y canalización frente a MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anexo A y comprobaciones técnicas previas de tiendas/normativas. Matlock no garantiza software libre de defectos, no emite informes formales de atestación de terceros ni proporciona certificaciones de una firma independiente de contadores públicos autorizados (CPA), C3PAO, FedRAMP 3PAO ni organismo acreditado.
