<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="매트록 (Matlock DevTools)"></p>

# 매트록 (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · **한국어**

**AI 에이전트가 프로덕션 배포 준비가 끝났다고 합니다. 정말 그럴까요?**

[![매트록 (Matlock DevTools)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)

**[공식 웹사이트](https://matlock.dutchp2p.com/ko/)** · **[무료 로컬 스캔 (업로드 0)](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)** · **[시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started)** · **[문서 및 벤치마크](https://matlock.dutchp2p.com/ko/docs#benchmarks)** · **[실시간 요금](https://matlock.dutchp2p.com/ko/pricing)** · **[사용자 설명서](https://matlock.dutchp2p.com/ko/manual)** · **[지원 문의](https://matlock.dutchp2p.com/ko/contact/)**

> **안내:** The English version of this document is legally binding ([English](../../../README.md)). 본 한국어 번역은 편의를 위해 제공됩니다.

**매트록 (Matlock DevTools)** (`matlock.dutchp2p.com`, Dutch P2P 제공) · **매트록 — 에이전트 및 개발자 도구.** 매트록은 신규 및 기존 소프트웨어를 안전하고 오프라인으로 구축·유지보수할 수 있는 100% 로컬 코드 및 애플리케이션 개발 도구를 제공합니다. 개발 시간을 단축하고, AI 에이전트의 작업 결과를 검증하며, 핵심 파일과 테스트를 무단 변경으로부터 잠그고, 검토 토큰을 최대 96%(핵심 CI 9개 / 전체 21개 고정 오픈소스 저장소에서 89%–98.6% 실측, 웜 맵 중앙값 50.5 ms)까지 절감합니다. Windows, Linux, GoogleBook, macOS 및 15개 이상 언어(TypeScript/JS, Python, Go, Rust, Dart/Flutter, Java/Kotlin, C/C++, C#/.NET, Ruby/Rails, PHP/Laravel, Swift/SwiftUI 포함) 전반에서 업로드 0, 커밋 차단 없이 오류, 노출된 시크릿, 양자내성암호(PQC) 전환 대비(`--format=cbom`), 앱 스토어 및 컴플라이언스 반려 요인을 잡아내세요. 브라우저 메모리에서 [무료 로컬 스캔](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)을 실행해 잠정 **해결 진행률** 점수와 인쇄 가능한 **코드베이스 프로파일 보고서**를 확인하거나, [문서 및 벤치마크](https://matlock.dutchp2p.com/ko/docs#benchmarks)에서 전체 기능과 벤치마크를 살펴보세요.

> **공개 미러 (GitHub에 JavaScript가 표시되는 이유):** 이 저장소는 검증된 문서, MCP 및 IDE 매니페스트, 재현 가능한 벤치마크, 전 세계 22개 CI/CD 제공업체를 다루는 스타터 CI/CD 템플릿 파일 16개(`docs/ci_templates/`), GitHub Action([action.yml](../../../action.yml))을 미러링합니다. 컴파일된 네이티브 바이너리(Windows, Linux, GoogleBook, macOS `arm64`)와 브라우저 내 스캔 엔진은 `SHA256SUMS` 검증과 함께 [시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started#download)에서 제공됩니다.

---

## 1. 개발자 빠른 시작 및 CI

> **베타 테스트 진행 중 (출시 전 보류):** 베타 테스트 기간 동안 데스크톱 설치 파일, CLI/MCP 패키지(`npx`, `uvx`, `ghcr.io`, Microsoft Store), 카탈로그 설치 및 실시간 결제는 일시 중지됩니다. [무료 로컬 스캔](https://matlock.dutchp2p.com/ko/#wasm-instant-audit), 문서, 벤치마크 및 에이전트 디스커버리 사양은 지금 바로 이용할 수 있습니다.

```bash
# 로컬 stdio 헤드리스 MCP (전역 설치 불필요, 열린 포트 0)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 주요 워크스테이션 CLI 흐름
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

- **릴리스 검증 및 다운로드 (`SHA256SUMS`):** [시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started#download) — Windows 10/11([Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N) 지원), Linux(`AppImage`/`.deb`), GoogleBook(`.deb`)용 데스크톱 GUI; Linux `x64`/`arm64`, Windows `x64`, macOS `arm64` 전반의 선택형 로컬 브라우저 UI(`matlock ui`) 및 헤드리스 `matlock-mcp`.
- **24개 IDE, 컨테이너 및 GitHub Action:** 1클릭 IDE 설정 시트는 [연결](https://matlock.dutchp2p.com/ko/get-started#connect-dispatch), `SHA-256` 검증 2줄 컨테이너 설정은 [CLI 및 컨테이너 빠른 시작](https://matlock.dutchp2p.com/ko/get-started#cli-quickstart), CI는 `Dutchp2p/matlock-public@v1`([action.yml](../../../action.yml)), 자율 에이전트 문서는 [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md)를 확인하세요.
- **재현 가능한 벤치마크 (토큰 89%–98.6% 절감):** 핵심 CI 9개 / 전체 21개 고정 오픈소스 저장소에서 로컬 실측(Ruby/Rails, PHP/Laravel, Swift/SwiftUI 포함 21개 저장소 웜 맵 중앙값 50.5 ms). 전체 결과는 [문서 및 벤치마크](https://matlock.dutchp2p.com/ko/docs#benchmarks) 또는 [benchmarks/METHOD.md](../../../benchmarks/METHOD.md)에서 확인하세요.

---

## 2. Issues 및 Pull Requests

버그 제보, 오탐 보고, 질문 및 아이디어는 지원되는 9개 언어 모두로 [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues)에서 환영합니다. 문서, 번역, CI 템플릿 및 벤치마크 스크립트 Pull Request도 환영합니다(`MATLOCK_OFFLINE=1` 에어갭 지원) — [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) 및 [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md)를 참고하세요. 직접 지원이 필요하면 [지원 문의](https://matlock.dutchp2p.com/ko/contact/)를 이용해 주세요.

---

## 3. 정책, 탐색 및 기술적 범위

- **정책 및 커뮤니티:** [보안 정책](https://matlock.dutchp2p.com/ko/security) · [개인정보 처리방침](https://matlock.dutchp2p.com/ko/privacy) · [EULA](https://matlock.dutchp2p.com/ko/eula) · [판매 약관](https://matlock.dutchp2p.com/ko/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **탐색 및 패키지:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **다국어 표기:** ماتلوك (아랍어) · マトロック (일본어) · 매트록 (한국어) · 马特洛克 (중국어)

> **범위 및 법적 고지:** 무료 로컬 스캔은 실제 이슈·위험 건수와 암호학적 SHA 커밋먼트 증명을 반환합니다(좌표 0, 업로드 0, 커밋 차단 0). 전체 코드베이스 맵, LSP 추적, 실증 검증, 정확한 좌표 및 수정 컨텍스트는 [매트록 Pro](https://matlock.dutchp2p.com/ko/pricing) 또는 [M2M 할당량](https://matlock.dutchp2p.com/.well-known/auth.md)으로 잠금 해제됩니다. 매트록은 MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF(`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria(`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 부속서 A, 점수 미반영 양자내성암호(NIST FIPS 203, FIPS 204, FIPS 205) 전환 대비 및 스토어·규제 사전 점검을 기준으로 기술적 코드베이스와 파이프라인 통제를 평가합니다. 매트록은 결함 없는 소프트웨어를 보장하지 않으며, 공식 제3자 인증 보고서를 발행하거나 독립 공인회계법인(CPA), C3PAO, FedRAMP 3PAO 또는 공인 ISO 인증 기관의 인증을 제공하지 않습니다.
