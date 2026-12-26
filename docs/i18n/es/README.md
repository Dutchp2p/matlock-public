<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# Herramientas de desarrollo Matlock (Matlock DevTools)

[English](../../../README.md) · **Español** · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · [한국어](../ko/README.md)

**Tu agente de IA dice que está listo para producción, ¿de verdad lo está?**

[![Matlock DevTools](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/es/#wasm-instant-audit)

**[Sitio Web Oficial](https://matlock.dutchp2p.com/es/)** · **[Análisis Local Gratuito (0 Subidas)](https://matlock.dutchp2p.com/es/#wasm-instant-audit)** · **[Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started)** · **[Documentación y Benchmarks](https://matlock.dutchp2p.com/es/docs#benchmarks)** · **[Precios Vigentes](https://matlock.dutchp2p.com/es/pricing)** · **[Manual del Propietario](https://matlock.dutchp2p.com/es/manual)** · **[Soporte](https://matlock.dutchp2p.com/es/contact/)**

> **Aviso:** The English version of this document is legally binding ([English](../../../README.md)). Esta traducción se proporciona únicamente para su comodidad.

**Herramientas de desarrollo Matlock (Matlock DevTools)** (matlock.dutchp2p.com, de Dutch P2P) · **Matlock — Herramientas para Agentes y Desarrolladores.** Matlock DevTools ofrece herramientas de desarrollo de código y aplicaciones 100 % locales para crear y mantener software nuevo y existente de forma segura y sin conexión: acelerando el desarrollo, verificando la veracidad de los agentes de IA, bloqueando archivos y pruebas críticos frente a alteraciones silenciosas y ahorrando hasta un 96 % (89 %–98.6 % verificado en 9 repositorios CI principales / 21 repositorios de código abierto fijados en total, mediana de 50.5 ms en mapas cálidos) de tokens de revisión. Detecta errores, secretos expuestos, preparación en Criptografía Poscuántica (PQC) (`--format=cbom`) y rechazos de tiendas de aplicaciones o cumplimiento en Windows, Linux, GoogleBook, macOS y más de 15 lenguajes (incluidos TypeScript/JS, Python, Go, Rust, Dart/Flutter, Java/Kotlin, C/C++, C#/.NET, Ruby/Rails, PHP/Laravel y Swift/SwiftUI) con cero subidas y sin bloqueos de commit. Ejecuta un [Análisis Local Gratuito](https://matlock.dutchp2p.com/es/#wasm-instant-audit) en la memoria del navegador para obtener una puntuación provisional de **Progreso de resolución** y un **Informe de perfil de código** imprimible, o consulta todas las capacidades y benchmarks en [Documentación y Benchmarks](https://matlock.dutchp2p.com/es/docs#benchmarks).

> **Espejo público (por qué GitHub muestra JavaScript):** Este repositorio refleja documentación verificada, manifiestos MCP y de IDE, benchmarks reproducibles, 16 archivos de plantillas iniciales de CI/CD que cubren 22 proveedores globales de CI/CD (`docs/ci_templates/`) y la GitHub Action ([action.yml](../../../action.yml)). Los binarios nativos compilados (Windows, Linux, GoogleBook, macOS `arm64`) y el motor de análisis en navegador se distribuyen desde [Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started#download) con verificación `SHA256SUMS`.

---

## 1. Inicio rápido para desarrolladores y CI

> **Pruebas beta en curso (pausa previa al lanzamiento):** Los instaladores de escritorio, paquetes CLI/MCP (`npx`, `uvx`, `ghcr.io`, Microsoft Store), instalaciones desde catálogos y la facturación en vivo están en pausa durante las pruebas beta. El [Análisis Local Gratuito](https://matlock.dutchp2p.com/es/#wasm-instant-audit), la documentación, los benchmarks y las especificaciones de descubrimiento de agentes ya están abiertos.

```bash
# MCP sin interfaz por stdio local (sin instalación global, 0 puertos abiertos)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# Flujos habituales en la CLI de estación de trabajo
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

- **Verificación de versiones y descargas (`SHA256SUMS`):** [Comenzar y Descargas](https://matlock.dutchp2p.com/es/get-started#download) — App de escritorio para Windows 10/11 (también en [Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N)), Linux (`AppImage`/`.deb`) y GoogleBook (`.deb`); interfaz local de navegador opcional (`matlock ui`) y `matlock-mcp` sin interfaz en Linux `x64`/`arm64`, Windows `x64` y macOS `arm64`.
- **24 IDEs, contenedores y GitHub Action:** Guías de 1 clic por IDE en [Conectar](https://matlock.dutchp2p.com/es/get-started#connect-dispatch), configuraciones de contenedores en 2 líneas verificadas con SHA-256 en [Inicio rápido CLI y contenedores](https://matlock.dutchp2p.com/es/get-started#cli-quickstart), CI mediante `Dutchp2p/matlock-public@v1` ([action.yml](../../../action.yml)) y documentación para agentes autónomos en [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).
- **Benchmarks reproducibles (89 %–98.6 % menos tokens):** Medidos localmente en 9 repositorios CI principales / 21 repositorios de código abierto fijados en total (mediana de 50.5 ms en mapas cálidos en 21 repositorios, incluidos Ruby/Rails, PHP/Laravel y Swift/SwiftUI). Consulta todos los resultados en [Documentación y Benchmarks](https://matlock.dutchp2p.com/es/docs#benchmarks) o inspecciona [benchmarks/METHOD.md](../../../benchmarks/METHOD.md).

---

## 2. Issues y Pull Requests

Los informes de errores, informes de falsos positivos, preguntas e ideas son bienvenidos en los 9 idiomas compatibles mediante [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues). Se aceptan pull requests para documentación, traducciones, plantillas de CI y scripts de benchmarks (listo para entorno aislado con `MATLOCK_OFFLINE=1`) — consulta [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) y [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md). Para soporte directo, usa [Soporte](https://matlock.dutchp2p.com/es/contact/).

---

## 3. Políticas, descubrimiento y alcance

- **Políticas y comunidad:** [Seguridad](https://matlock.dutchp2p.com/es/security) · [Privacidad](https://matlock.dutchp2p.com/es/privacy) · [EULA](https://matlock.dutchp2p.com/es/eula) · [Términos de venta](https://matlock.dutchp2p.com/es/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **Descubrimiento y paquetes:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **También conocido como:** ماتلوك (Árabe) · マトロック (Japonés) · 매트록 (Coreano) · 马特洛克 (Chino)

> **Alcance y aviso legal:** Los análisis locales gratuitos devuelven recuentos reales de problemas y riesgos junto con una prueba criptográfica de compromiso SHA (0 coordenadas, 0 subidas, 0 bloqueos de commit); los mapas completos del código, trazas LSP, verificación Echo, coordenadas exactas y contexto de reparación se desbloquean mediante [Matlock Pro](https://matlock.dutchp2p.com/es/pricing) o [asignación M2M](https://matlock.dutchp2p.com/.well-known/auth.md). Matlock DevTools evalúa controles técnicos de base de código y canalización frente a MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF (`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria (`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 Anexo A, preparación no puntuable en Criptografía Poscuántica (NIST FIPS 203, FIPS 204 y FIPS 205) y comprobaciones previas de tiendas y normativas. Matlock no garantiza software libre de defectos, no emite informes formales de atestación de terceros ni proporciona certificaciones de una firma independiente de contadores públicos autorizados (CPA), C3PAO, FedRAMP 3PAO ni organismo acreditado de certificación ISO.
