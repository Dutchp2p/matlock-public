<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# 매트록 (Matlock) — 에이전트 및 개발자 도구 (한국어)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · [日本語](../ja/README.md) · **한국어**

**AI 에이전트가 프로덕션 배포 준비가 끝났다고 합니다. 정말 그럴까요?** · *효율적으로. 정확하게. 원칙대로.*

[![매트록 (Matlock)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)

**[공식 웹사이트](https://matlock.dutchp2p.com/ko/)** · **[무료 브라우저 스캔 (업로드 0)](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)** · **[시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started)** · **[문서 및 벤치마크](https://matlock.dutchp2p.com/ko/docs#benchmarks)** · **[실시간 요금](https://matlock.dutchp2p.com/ko/pricing)** · **[매뉴얼](https://matlock.dutchp2p.com/ko/manual)** · **[지원 문의](https://matlock.dutchp2p.com/ko/contact/)**

> **안내:** The English version of this document is legally binding ([English](../../../README.md)). 본 한국어 번역은 편의를 위해 제공됩니다.

**매트록 (Matlock) — 에이전트 및 개발자 도구.** 모든 AI 코딩 에이전트에 신규 및 기존 소프트웨어를 안전하게 오프라인으로 개발·유지보수할 `12`가지 로컬 및 컨테이너 도구(`matlock_toc`..`matlock_help`)를 제공합니다 — 자동 갱신 코드베이스 맵, 푸시 전 Pre-CI/CD 사전 실행, Safeguard 테스트 보호, 내장 컴플라이언스 검증 하네스를 갖췄습니다(컨텍스트 토큰 `89%–98%` 절감; 업로드 `0`, 커밋 차단 `0`). [matlock.dutchp2p.com](https://matlock.dutchp2p.com/ko/#wasm-instant-audit)에서 무료 브라우저 스캔으로 잠정 **해결 진행률** 점수와 인쇄 가능한 **코드베이스 프로파일 보고서**를 바로 확인하고, 상세 기능은 [기능 안내](https://matlock.dutchp2p.com/ko/#capabilities)와 [문서](https://matlock.dutchp2p.com/ko/docs)에서 살펴보세요.

> **공개 미러 (GitHub 언어 막대에 JavaScript가 표시되는 이유):** 이 저장소는 검증된 문서, MCP/IDE 매니페스트, 재현 가능한 벤치마크, `22`개 CI/CD 템플릿(`docs/ci_templates/`), GitHub Action([action.yml](../../../action.yml))을 호스팅합니다. 네이티브 컴파일 바이너리(Windows, Linux, GoogleBook, macOS `arm64`)와 브라우저 WASM 엔진은 `SHA256SUMS` 검증과 함께 [시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started#download)에서 제공됩니다.

---

## 1. 개발자 빠른 시작 및 CI

> **베타 테스트 진행 중 — 곧 오픈:** 베타 테스트 기간 동안 데스크톱 설치 파일, CLI/MCP 패키지(`npx`, `uvx`, `ghcr.io`, Microsoft Store), 카탈로그 설치 및 실시간 결제는 일시 중지됩니다. [무료 브라우저 스캔](https://matlock.dutchp2p.com/ko/#wasm-instant-audit), 문서, 벤치마크 및 에이전트 디스커버리 사양은 지금 바로 열려 있습니다.

```bash
# 로컬 stdio 헤드리스 MCP (전역 설치 불필요, 열린 포트 0)
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 주요 워크스테이션 CLI 흐름
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **릴리스 검증 및 다운로드 (`SHA256SUMS`):** [시작하기 및 다운로드](https://matlock.dutchp2p.com/ko/get-started#download) — Windows 10/11([Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N) 지원), Linux(`AppImage`/`.deb`), GoogleBook(`.deb`) GUI; Linux `x64`/`arm64`, Windows `x64`, macOS `arm64` 헤드리스 `matlock-mcp`.
- **24개 IDE, 컨테이너 및 GitHub Action:** 1클릭 IDE 설정은 [연결](https://matlock.dutchp2p.com/ko/get-started#connect-dispatch), `SHA-256` 검증 2줄 컨테이너 설정은 [CLI 및 컨테이너 빠른 시작](https://matlock.dutchp2p.com/ko/get-started#cli-quickstart), CI는 `Dutchp2p/matlock-public@v1`([action.yml](../../../action.yml)), 자율 에이전트 문서는 [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md)를 확인하세요.
- **재현 가능한 벤치마크 (토큰 `89%–98%` 절감):** SHA 고정 `6`개 오픈소스 저장소 로컬 실측(웜 맵 `39–76 ms`) — 전체 결과는 [문서 및 벤치마크](https://matlock.dutchp2p.com/ko/docs#benchmarks) 또는 [benchmarks/METHOD.md](../../../benchmarks/METHOD.md)에서 확인하세요.

---

## 2. Issues 및 Pull Requests

버그 제보, 오탐 보고, 질문 및 아이디어는 지원되는 `9`개 언어 모두로 [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues)에서 환영합니다. 문서, 번역, CI 템플릿 및 벤치마크 스크립트 Pull Request도 환영합니다(`MATLOCK_OFFLINE=1` 에어갭 지원). 직접 문의는 [지원 문의](https://matlock.dutchp2p.com/ko/contact/)를 이용해 주세요.

---

## 3. 정책, 탐색 및 기술적 범위

- **정책 및 탐색:** [보안](https://matlock.dutchp2p.com/ko/security) · [개인정보 처리방침](https://matlock.dutchp2p.com/ko/privacy) · [EULA](https://matlock.dutchp2p.com/ko/eula) · [판매 약관](https://matlock.dutchp2p.com/ko/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **다국어 표기:** ماتلوك (아랍어) · マトロック (일본어) · 매트록 (한국어) · 马特洛克 (중국어)

> **범위 및 법적 고지:** 무료 로컬 스캔은 실제 이슈 수와 암호학적 SHA 증명을 반환합니다(좌표 `0`, 업로드 `0`, 커밋 차단 `0`). 전체 코드베이스 맵, LSP 추적, Echo 검증, 정확한 좌표 및 수정 컨텍스트는 [매트록 Pro](https://matlock.dutchp2p.com/ko/pricing) 또는 [M2M 크레딧](https://matlock.dutchp2p.com/.well-known/auth.md)으로 해제됩니다. 매트록은 MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF(`NIST SP 800-218`), AICPA SOC 2 Trust Services Criteria(`CC6`, `CC7`, `CC8`, `C1`, `PI1`), NIST SP 800-171 / 800-53, ISO/IEC 27001 부속서 A 및 스토어/규제 기술 사전 점검을 기준으로 코드베이스와 파이프라인의 기술 통제를 평가합니다. 매트록은 결함 없는 소프트웨어를 보장하지 않으며, 공식 제3자 인증 보고서를 발행하거나 독립 공인회계법인(CPA), C3PAO, FedRAMP 3PAO 또는 공인 인증 기관의 인증을 제공하지 않습니다.
