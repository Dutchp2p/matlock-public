# Matlock Neutral-Hardware Open-Source Benchmark Methodology

**Live Interactive Benchmarks & Free Local Scan**: [https://matlock.dutchp2p.com/en/docs#benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [https://matlock.dutchp2p.com/en/get-started](https://matlock.dutchp2p.com/en/get-started)

- **Status**: `local_measured` · **Public Repositories Measured**: `18` (`6` core CI + `12` extended calibration)
- **Platform / Runtime**: `win32-x64` (16-core CPU) · Node.js `v24.18.0` · Iterations per median: `3`
- **Public GitHub Actions Workflow**: [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)

## 1. What Matlock Tooling Lets an Agent Do

Matlock exposes a fixed `12`-primitive V2 MCP surface (`index 0 = matlock_toc`) running locally with zero cloud source uploads and zero `.git/hooks` modifications:

- **Repository Map & Search (`matlock_toc`)**: Builds a local polyglot table of contents and answers domain, status, and keyword queries (`0` credits).
- **Hop-by-Hop Execution Tracing (`matlock_trace`)**: Walks execution flows across source modules, routes, IPC boundaries, and data edges.
- **Active Runtime Verification (`matlock_echo`)**: Executes coupled unit tests and fail-closed read-only loopback boundary probes to verify live paths.
- **Priority-Sorted Gap Triage (`matlock_gaps`)**: Lists broken, stale, unwired, or uncovered execution paths in deterministic priority order.
- **Targeted Code Navigation (`matlock_inspect`)**: Provides symbol cross-references (`xref`), compact file briefs (`brief` / `skeleton`), pre-edit blast-radius impact (`impact`), diff checks, and readiness summaries.
- **Local Standards-Anchored Scanning (`matlock_run_scan`)**: Evaluates local code and pipeline controls against MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF, and AICPA SOC 2 Trust Services Criteria.
- **Isolated Pre-CI Verification (`matlock_verify`)**: Runs reproducible Cold Box verification sequences (`seq_matlock`) against a clean working copy prior to push.
- **Cryptographic Test Sealing (`matlock_qualify_test`)**: Seals and qualifies unit tests to detect silent test weakening or removed assertions.
- **Project Architecture & Local Ops (`matlock_blueprint`, `matlock_configure`, `matlock_purchase_license`, `matlock_help`)**: Maps greenfield module plans, configures local actions/alerts/ignores, handles local key activation, and serves offline documentation.

## 2. Pinned Repositories & Measured Results (18 Public Open-Source Repositories)

Core CI repositories are shallow-cloned into an isolated OS temporary directory (`git init` + `git fetch --depth 1 --filter=blob:none <url> <sha>` + `git checkout FETCH_HEAD`) and deleted automatically when the run completes. Exact 40-character core SHAs live in [`oss_repos.json`](oss_repos.json).

### 2.1 Table A — Core 6 Pinned CI Suite

| ID | Repository | Commit SHA | Stack | `brief` Target | `impact` Target | `xref` Symbol | `toc` Query |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hono` | [honojs/hono](https://github.com/honojs/hono) | `717dc17cb80b` | TypeScript / JavaScript | `src/hono-base.ts` | `src/context.ts` | `HonoRequest` | `router` |
| `fastapi` | [fastapi/fastapi](https://github.com/fastapi/fastapi) | `05e6df7e906c` | Python | `fastapi/routing.py` | `fastapi/dependencies/utils.py` | `Dependant` | `dependencies` |
| `gin` | [gin-gonic/gin](https://github.com/gin-gonic/gin) | `eb4d4b52e5a0` | Go | `gin.go` | `context.go` | `HandlerFunc` | `gin` |
| `ripgrep` | [BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) | `3e85c6c148fd` | Rust | `crates/core/search.rs` | `crates/ignore/src/walk.rs` | `WalkBuilder` | `search` |
| `flutter-samples` | [flutter/samples](https://github.com/flutter/samples) | `a5bccd247163` | Dart / Flutter | `compass_app/app/lib/routing/router.dart` | `compass_app/app/lib/data/repositories/booking/booking_repository.dart` | `BookingRepository` | `booking` |
| `opentelemetry-demo` | [open-telemetry/opentelemetry-demo](https://github.com/open-telemetry/opentelemetry-demo) | `10b10b78725e` | Polyglot Monorepo (Go, C#, TS, Python, Java, Rust) | `src/checkout/main.go` | `src/cart/src/cartstore/ICartStore.cs` | `EmptyCart` | `checkout` |

| Repo | Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6` / `B/4`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm | Masked |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: |
| `hono` | TypeScript / JavaScript | 502 | 210 (15) | 374,929 B (81,507 / 93,733) | 3,931 B / 5,350 B | 98.6% (99.0%) | 1,181.06 ms / 49.93 ms | 38.49 / 117.95 / 181.98 ms | yes |
| `fastapi` | Python | 1,270 | 953 (6) | 392,509 B (85,329 / 98,128) | 3,967 B / 5,350 B | 98.6% (99.0%) | 2,513.60 ms / 83.10 ms | 115.20 / 119.42 / 145.36 ms | yes |
| `gin` | Go | 104 | 58 (8) | 321,555 B (69,904 / 80,389) | 3,925 B / 5,350 B | 98.3% (98.8%) | 967.95 ms / 35.48 ms | 33.19 / 61.85 / 124.66 ms | yes |
| `ripgrep` | Rust | 126 | 78 (13) | 358,444 B (77,923 / 89,611) | 3,897 B / 5,350 B | 98.5% (98.9%) | 2,851.66 ms / 37.31 ms | 28.91 / 81.28 / 139.52 ms | yes |
| `flutter-samples` | Dart / Flutter | 968 | 179 (25) | 48,579 B (10,561 / 12,145) | 3,901 B / 5,350 B | 89.0% (92.0%) | 1,583.36 ms / 126.60 ms | 95.64 / 297.03 / 108.92 ms | yes |
| `opentelemetry-demo` | Polyglot Monorepo (Go, C#, TS, Python, Java, Rust) | 381 | 236 (24) | 79,654 B (17,317 / 19,914) | 3,868 B / 5,350 B | 93.3% (95.1%) | 959.34 ms / 54.01 ms | 41.06 / 130.17 / 180.95 ms | yes |

### 2.2 Table B — Extended 12 Polyglot, Creative, Audio & Enterprise Calibration Suite

| Repository (Pinned SHA) | Category / Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) (`5f6ec56c`) | Security (Go) | 276 | 207 (13) | 199,461 B (43,362) | 3,720 B / 5,350 B | 97.3% (98.1%) | 577.09 ms / 45.79 ms | 33.76 / 99.94 / 44.59 ms |
| [usebruno/bruno](https://github.com/usebruno/bruno) (`7ebed64e`) | API Client Monorepo (Electron / TypeScript / JavaScript) | 3,438 | 1,712 (21) | 1,527,799 B (332,131) | 3,721 B / 5,350 B | 99.6% (99.8%) | 6,133.70 ms / 138.01 ms | 171.79 / 251.32 / 434.58 ms |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) (`a0d99e71`) | Collaborative Canvas (TypeScript / React) | 930 | 532 (13) | 4,487,959 B (975,644) | 3,683 B / 5,350 B | 99.9% (99.9%) | 2,434.48 ms / 64.45 ms | 57.16 / 381.92 / 1,096.99 ms |
| [Genymobile/scrcpy](https://github.com/Genymobile/scrcpy) (`c939183a`) | Audio/Video Mirroring (C / Java / Shell) | 324 | 130 (6) | 64,584 B (14,041) | 3,687 B / 5,350 B | 91.7% (94.3%) | 1,325.16 ms / 43.87 ms | 40.25 / 92.57 / 78.19 ms |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) (`8c258a00`) | Mathematical Animation (Python / GLSL) | 462 | 232 (7) | 2,458,511 B (534,459) | 3,735 B / 5,350 B | 99.8% (99.8%) | 1,495.36 ms / 50.14 ms | 51.12 / 143.40 / 471.76 ms |
| [Guitariz/Guitariz](https://github.com/Guitariz/Guitariz) (`9fef4256`) | Music/Audio App (TypeScript / React + Python FastAPI / ONNX) | 214 | 176 (18) | 249,781 B (54,301) | 3,691 B / 5,350 B | 97.9% (98.5%) | 824.26 ms / 42.30 ms | 34.10 / 120.42 / 81.38 ms |
| [ErrorAtLine0/infinipaint](https://github.com/ErrorAtLine0/infinipaint) (`1b1f5ac3`) | Creative Paint App (C++20 / Vulkan / Skia + Android Java) | 466 | 131 (14) | 675,880 B (146,931) | 3,621 B / 5,350 B | 99.2% (99.5%) | 1,434.14 ms / 47.11 ms | 35.22 / 237.13 / 46.28 ms |
| [rafael2903/draw-app](https://github.com/rafael2903/draw-app) (`b06e7836`) | Drawing App (Vanilla TypeScript / HTML5 Canvas) | 40 | 33 (4) | 49,624 B (10,788) | 3,671 B / 5,350 B | 89.2% (92.6%) | 270.12 ms / 42.56 ms | 40.83 / 66.49 / 50.52 ms |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) (`ad682a38`) | Agent / Dev Monorepo (TypeScript / Bun / SQLite / Python Monorepo) | 3,511 | 1,900 (35) | 1,943,330 B (422,464) | 3,745 B / 5,350 B | 99.7% (99.8%) | 7,351.75 ms / 71.06 ms | 85.96 / 257.89 / 1,582.72 ms |
| [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic) (`6b2ad3e4`) | Enterprise Java / Spring (Java / Spring Boot / JPA / SQL) | 85 | 52 (5) | 21,481 B (4,670) | 3,620 B / 5,350 B | 75.1% (83.1%) | 541.04 ms / 50.22 ms | 27.86 / 65.80 / 42.05 ms |
| [ardalis/CleanArchitecture](https://github.com/ardalis/CleanArchitecture) (`7aa766ab`) | Enterprise C# / .NET (C# / .NET / ASP.NET Core / EF Core / SQL) | 437 | 267 (9) | 330,231 B (71,790) | 3,648 B / 5,350 B | 98.4% (98.9%) | 946.37 ms / 43.82 ms | 35.89 / 114.35 / 59.70 ms |
| [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) (`b48d2990`) | WebAudio DSP Library (TypeScript / WebAudio DSP) | 471 | 219 (6) | 406,975 B (88,473) | 3,701 B / 5,350 B | 98.7% (99.1%) | 780.42 ms / 42.81 ms | 39.60 / 127.47 / 165.62 ms |

- **Calibration Notes**: All 18 public repositories produced `0 B` stderr. `gitleaks/gitleaks` recorded `0.0%` false positives on intentional secret-scanner fixtures. Uncontended single-process cold `toc` medians: `824.26 ms` (`guitariz`), `1,434.14 ms` (`infinipaint`), `270.12 ms` (`draw-app`), `7,351.75 ms` (`claude-mem`).

### 2.3 Synthetic Browser WebAssembly Corpora (`results.json`)

Top-level `results` in [`results.json`](results.json) preserves 3 deterministic in-memory browser WASM corpora (`broken-ai-built-app`: 6 files, 96.2% token cut, 56.59 ms; `python-fastapi-worker`: 17 files, 98.1% token cut, 120.77 ms; `go-service-ci`: 13 files, 96.9% token cut, 71.98 ms; `0` bytes uploaded; reproduced via `node benchmarks/run_benchmarks.mjs` and detailed in [`README.md`](README.md)).

## 3. Measurement Environment, Token Formulas & Honest Limits

- **Execution Environment**: Measured on `win32-x64` (16-core CPU, Node.js `v24.18.0`, `3`-iteration medians) using a compiled native `matlock-mcp` binary (local reference measurement; public neutral-hardware GitHub Actions CI runs (`ubuntu-latest` + `windows-latest`) execute via [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)).
- **Cold vs. Warm Isolation**: Cold `matlock_toc` runs inside a fresh isolated `APPDATA`/`LOCALAPPDATA`/`XDG_CONFIG_HOME` temporary directory with a fresh `matlock-mcp --stdio --headless --no-coverage` process (`MATLOCK_OFFLINE=1`, `MATLOCK_NO_SUPERVISOR=1`). Warm timings spawn fresh processes against the already-warmed temporary cache directory (no in-process delta shortcuts).
- **Apples-to-Apples Raw Baseline**: Runs fixed-string `git grep -n -F` restricted strictly to hand-authored source files (excluding generated protobufs, lockfiles, and Markdown documentation so raw bytes are never inflated), summing exact UTF-8 bytes of grep output plus deduplicated matched source files and the `brief`/`impact` target files.
- **Dual Token Formulas**: Byte counts are reported alongside both `ceil(bytes / 4.6)` (source-code BPE estimate) and `ceil(bytes / 4)` (coarse 4-bytes-per-token estimate).
- **Startup MCP Handshake**: `12` V2 tools (index 0: `matlock_toc`), `584 B` `initialize.instructions` + `8,876 B` `tools/list` = **`9,460 B`** (`2,057` BPE / `2,365` coarse), versus typical 40–50 tool MCP servers emitting `~35,000–55,000 B` (`~7,600–12,000` BPE tokens) at session startup.
- **Unprovisioned Masking & Worst-Case Cap Disclosure**: Public CI and unprovisioned runs execute the full local computation while returning count-only responses (`coordinates_masked: true`). To prevent masked envelopes from overstating token reductions, every repo reports both measured wire bytes and **worst-case unmasked reduction** against the deterministic Pro wire ceiling (`toc <= 1,150 B`, `brief <= 1,900 B`, `impact(compact) <= 1,400 B`, `xref <= 900 B`; combined **`5,350 B`** = `1,164` BPE / `1,338` coarse).
- **Honest Small-Repository & Monorepo Limits**: On a 1–5 file repository, the fixed `~2,057`-token startup handshake exceeds raw file contents on Turn 1; net savings cross break-even beyond `~6–8` source files or across multi-turn navigation and verification loops. On smaller multi-file projects such as `spring-petclinic` (`85` indexed files), the `75.1%` worst-case cut (`92.0%` measured) reflects the fixed `5,350 B` unmasked cap against a compact baseline. Large monorepos (`3,400+` indexed files such as `bruno` and `claude-mem`) require `~6.9–8.6 s` on first-run cold indexing before warm `toc` queries drop to `58–124 ms`.

## 4. Optional MIT Head-to-Head (`--compare-codegraph`)

- **Status**: `skipped` (not requested). Pass `--compare-codegraph` with `CODEGRAPH_BIN` or `codegraph` on `PATH` to run identical pinned repositories side by side.

## 5. Reproduction

```bash
node benchmarks/run_oss_benchmarks.mjs --dry-run
node benchmarks/run_oss_benchmarks.mjs --bin=/path/to/matlock-mcp --iterations=3
```

> **Scope & Legal Notice:** Matlock evaluates technical codebase and pipeline controls against MITRE CWE, CISA SSDF, IEEE Std 1003.1 POSIX, automated Pre-CI integrity gates, and AICPA SOC 2 Trust Services Criteria technical controls; Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm.

[Live Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [Free Browser Scan](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [Get Started](https://matlock.dutchp2p.com/en/get-started) · [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com)
