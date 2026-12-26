# Matlock Neutral-Hardware Open-Source Benchmark Methodology

**Live Interactive Benchmarks & Free Local Scan**: [https://matlock.dutchp2p.com/en/docs#benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [https://matlock.dutchp2p.com/en/get-started](https://matlock.dutchp2p.com/en/get-started)

- **Status**: `local_measured` · **Public Repositories Measured**: `21` (`9` core CI + `12` extended calibration)
- **Platform / Runtime**: `win32-x64` (16-core CPU) · Node.js `v24.18.0` · Iterations per median: `3`
- **Public GitHub Actions Workflow**: [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)

## 1. What Matlock Tooling Lets an Agent Do

Matlock exposes a compact V2 MCP surface (`index 0 = matlock_toc`) running locally with zero cloud source uploads and zero `.git/hooks` modifications:

- **Repository Map & Search (`matlock_toc`)**: Builds a local polyglot table of contents and answers domain, status, and keyword queries (`0` credits).
- **Hop-by-Hop Execution Tracing (`matlock_trace`)**: Walks execution flows across source modules, routes, IPC boundaries, and data edges.
- **Active Runtime Verification (`matlock_echo`)**: Executes coupled unit tests and fail-closed read-only loopback boundary probes to verify live paths.
- **Priority-Sorted Gap Triage (`matlock_gaps`)**: Lists broken, stale, unwired, or uncovered execution paths in deterministic priority order.
- **Targeted Code Navigation (`matlock_inspect`)**: Provides symbol cross-references (`xref`), compact file briefs (`brief` / `skeleton`), pre-edit blast-radius impact (`impact`), diff checks, and readiness summaries.
- **Local Standards-Anchored Scanning (`matlock_run_scan`)**: Evaluates local code and pipeline controls against MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF, and AICPA SOC 2 Trust Services Criteria.
- **Isolated Pre-CI Verification (`matlock_verify`)**: Runs reproducible isolated pre-push verification sequences (`seq_matlock`) against a clean working copy prior to push.
- **Cryptographic Test Sealing (`matlock_qualify_test`)**: Seals and qualifies unit tests to detect silent test weakening or removed assertions.
- **Project Architecture & Local Ops (`matlock_blueprint`, `matlock_configure`, `matlock_purchase_license`, `matlock_help`)**: Maps greenfield module plans, configures local actions/alerts/ignores, handles local key activation, and serves offline documentation.

## 2. Pinned Repositories & Measured Results (21 Public Open-Source Repositories)

Core CI repositories are shallow-cloned into an isolated OS temporary directory (`git init` + `git fetch --depth 1 --filter=blob:none <url> <sha>` + `git checkout FETCH_HEAD`) and deleted automatically when the run completes. Exact 40-character core SHAs live in [`oss_repos.json`](oss_repos.json).

### 2.1 Table A — Core 9 Pinned CI Suite

| ID | Repository | Commit SHA | Stack | `brief` Target | `impact` Target | `xref` Symbol | `toc` Query |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hono` | [honojs/hono](https://github.com/honojs/hono) | `717dc17cb80b` | TypeScript / JavaScript | `src/hono-base.ts` | `src/context.ts` | `HonoRequest` | `router` |
| `fastapi` | [fastapi/fastapi](https://github.com/fastapi/fastapi) | `05e6df7e906c` | Python | `fastapi/routing.py` | `fastapi/dependencies/utils.py` | `Dependant` | `dependencies` |
| `gin` | [gin-gonic/gin](https://github.com/gin-gonic/gin) | `eb4d4b52e5a0` | Go | `gin.go` | `context.go` | `HandlerFunc` | `gin` |
| `ripgrep` | [BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) | `3e85c6c148fd` | Rust | `crates/core/search.rs` | `crates/ignore/src/walk.rs` | `WalkBuilder` | `search` |
| `flutter-samples` | [flutter/samples](https://github.com/flutter/samples) | `a5bccd247163` | Dart / Flutter | `compass_app/app/lib/routing/router.dart` | `compass_app/app/lib/data/repositories/booking/booking_repository.dart` | `BookingRepository` | `booking` |
| `opentelemetry-demo` | [open-telemetry/opentelemetry-demo](https://github.com/open-telemetry/opentelemetry-demo) | `10b10b78725e` | Polyglot Monorepo (Go, C#, TS, Python, Java, Rust) | `src/checkout/main.go` | `src/cart/src/cartstore/ICartStore.cs` | `EmptyCart` | `checkout` |
| `lobsters` | [lobsters/lobsters](https://github.com/lobsters/lobsters) | `4a13ad12c451` | Ruby / Rails | `app/controllers/stories_controller.rb` | `app/models/vote.rb` | `Vote` | `stories` |
| `koel` | [koel/koel](https://github.com/koel/koel) | `daaaeb3ae088` | PHP / Laravel | `app/Services/Playlist/PlaylistService.php` | `app/Models/Playlist.php` | `PlaylistService` | `playlist` |
| `icecubes` | [Dimillian/IceCubesApp](https://github.com/Dimillian/IceCubesApp) | `98098b9c4b59` | Swift / SwiftUI | `Packages/Env/Sources/Env/CurrentAccount.swift` | `Packages/Env/Sources/Env/Router.swift` | `AppAccount` | `account` |

| Repo | Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6` / `B/4`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm | Masked |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: |
| `hono` | TypeScript / JavaScript | 502 | 210 (15) | 374,929 B (81,507 / 93,733) | 4,091 B / 5,350 B | 98.6% (98.9%) | 1,186.92 ms / 53.45 ms | 48.46 / 167.19 / 180.89 ms | yes |
| `fastapi` | Python | 1,270 | 953 (6) | 392,509 B (85,329 / 98,128) | 4,131 B / 5,350 B | 98.6% (98.9%) | 3,138.88 ms / 86.09 ms | 164.55 / 454.33 / 160.85 ms | yes |
| `gin` | Go | 104 | 58 (8) | 321,555 B (69,904 / 80,389) | 4,082 B / 5,350 B | 98.3% (98.7%) | 911.64 ms / 40.48 ms | 42.74 / 68.92 / 129.49 ms | yes |
| `ripgrep` | Rust | 126 | 78 (13) | 358,444 B (77,923 / 89,611) | 4,052 B / 5,350 B | 98.5% (98.9%) | 2,660.90 ms / 41.91 ms | 37.95 / 135.98 / 143.18 ms | yes |
| `flutter-samples` | Dart / Flutter | 961 | 179 (25) | 48,579 B (10,561 / 12,145) | 4,057 B / 5,350 B | 89.0% (91.6%) | 1,522.12 ms / 98.22 ms | 95.33 / 336.52 / 113.66 ms | yes |
| `opentelemetry-demo` | Polyglot Monorepo (Go, C#, TS, Python, Java, Rust) | 382 | 236 (24) | 79,654 B (17,317 / 19,914) | 3,977 B / 5,350 B | 93.3% (95.0%) | 981.76 ms / 48.94 ms | 42.64 / 157.39 / 190.20 ms | yes |
| `lobsters` | Ruby / Rails | 708 | 293 (18) | 277,949 B (60,424 / 69,488) | 3,848 B / 5,350 B | 98.1% (98.6%) | 652.92 ms / 50.50 ms | 42.04 / 70.70 / 166.54 ms | yes |
| `koel` | PHP / Laravel | 2,858 | 363 (6) | 94,738 B (20,596 / 23,685) | 3,860 B / 5,350 B | 94.4% (95.9%) | 2,609.48 ms / 111.01 ms | 102.74 / 253.68 / 98.71 ms | yes |
| `icecubes` | Swift / SwiftUI | 437 | 193 (19) | 189,108 B (41,111 / 47,277) | 4,095 B / 5,350 B | 97.2% (97.8%) | 1,823.97 ms / 74.24 ms | 284.06 / 480.17 / 137.45 ms | yes |

### 2.2 Table B — Extended 12 Polyglot, Creative, Audio & Enterprise Calibration Suite

| Repository (Pinned SHA) | Category / Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) (`5f6ec56c`) | Security (Go) | 214 | 178 (12) | 185,537 B (40,335) | 4,034 B / 5,350 B | 97.1% (97.8%) | 473.91 ms / 42.52 ms | 40.18 / 65.68 / 41.93 ms |
| [usebruno/bruno](https://github.com/usebruno/bruno) (`7ebed64e`) | API Client Monorepo (Electron / TypeScript / JavaScript) | 3,470 | 1,346 (29) | 325,234 B (70,704) | 4,060 B / 5,350 B | 98.4% (98.8%) | 6,946.22 ms / 179.08 ms | 226.73 / 286.72 / 287.62 ms |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) (`a0d99e71`) | Collaborative Canvas (TypeScript / React) | 917 | 476 (21) | 630,674 B (137,104) | 4,082 B / 5,350 B | 99.2% (99.4%) | 2,085.78 ms / 68.39 ms | 99.35 / 121.35 / 66.18 ms |
| [Genymobile/scrcpy](https://github.com/Genymobile/scrcpy) (`c939183a`) | Audio/Video Mirroring (C / Java / Shell) | 324 | 112 (7) | 106,749 B (23,207) | 4,044 B / 5,350 B | 95.0% (96.2%) | 1,175.00 ms / 45.53 ms | 39.88 / 67.57 / 50.99 ms |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) (`8c258a00`) | Mathematical Animation (Python / GLSL) | 462 | 172 (14) | 4,444,366 B (966,167) | 4,148 B / 5,350 B | 99.9% (99.9%) | 1,651.88 ms / 50.35 ms | 70.74 / 690.18 / 529.79 ms |
| [Guitariz/Guitariz](https://github.com/Guitariz/Guitariz) (`9fef4256`) | Music/Audio App (TypeScript / React + Python FastAPI / ONNX) | 215 | 155 (17) | 281,918 B (61,287) | 4,003 B / 5,350 B | 98.1% (98.6%) | 837.20 ms / 40.09 ms | 31.48 / 55.41 / 91.43 ms |
| [ErrorAtLine0/infinipaint](https://github.com/ErrorAtLine0/infinipaint) (`1b1f5ac3`) | Creative Paint App (C++20 / Vulkan / Skia + Android Java) | 422 | 93 (13) | 1,045,302 B (227,240) | 4,056 B / 5,350 B | 99.5% (99.6%) | 1,267.73 ms / 48.19 ms | 61.55 / 160.00 / 407.51 ms |
| [rafael2903/draw-app](https://github.com/rafael2903/draw-app) (`b06e7836`) | Drawing App (Vanilla TypeScript / HTML5 Canvas) | 39 | 32 (4) | 25,901 B (5,631) | 4,058 B / 5,350 B | 79.3% (84.3%) | 272.81 ms / 31.05 ms | 35.23 / 57.55 / 33.28 ms |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) (`ad682a38`) | Agent / Dev Monorepo (TypeScript / Bun / SQLite / Python Monorepo) | 3,478 | 1,586 (42) | 22,119,958 B (4,808,687) | 4,168 B / 5,350 B | 100.0% (100.0%) | 8,936.23 ms / 117.26 ms | 168.07 / 244.57 / 2,107.02 ms |
| [spring-projects/spring-petclinic](https://github.com/spring-projects/spring-petclinic) (`6b2ad3e4`) | Enterprise Java / Spring (Java / Spring Boot / JPA / SQL) | 85 | 41 (4) | 67,656 B (14,708) | 4,007 B / 5,350 B | 92.1% (94.1%) | 564.96 ms / 37.44 ms | 43.60 / 69.04 / 55.73 ms |
| [ardalis/CleanArchitecture](https://github.com/ardalis/CleanArchitecture) (`7aa766ab`) | Enterprise C# / .NET (C# / .NET / ASP.NET Core / EF Core / SQL) | 410 | 265 (9) | 22,767 B (4,950) | 4,054 B / 5,350 B | 76.5% (82.2%) | 532.37 ms / 55.51 ms | 53.02 / 85.83 / 29.93 ms |
| [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) (`b48d2990`) | WebAudio DSP Library (TypeScript / WebAudio DSP) | 469 | 215 (12) | 456,266 B (99,189) | 4,065 B / 5,350 B | 98.8% (99.1%) | 861.22 ms / 50.97 ms | 54.76 / 78.43 / 181.68 ms |

- **Calibration Notes**: All 21 public repositories produced `0 B` stderr. `gitleaks/gitleaks` recorded `0.0%` false positives on intentional secret-scanner fixtures.

### 2.3 Synthetic Browser WebAssembly Corpora (`results.json`)

Top-level `results` in [`results.json`](results.json) preserves 3 deterministic in-memory browser WASM corpora (`broken-ai-built-app`: 7 files, 94.9% token cut, 57.25 ms; `python-fastapi-worker`: 17 files, 97.4% token cut, 104.62 ms; `go-service-ci`: 13 files, 95.9% token cut, 55.02 ms; `0` bytes uploaded; reproduced via `node benchmarks/run_benchmarks.mjs` and detailed in [`README.md`](README.md)).

## 3. Measurement Environment, Token Formulas & Honest Limits

- **Execution Environment**: Measured on `win32-x64` (16-core CPU, Node.js `v24.18.0`, `3`-iteration medians) using a compiled native `matlock-mcp` binary (local reference measurement; public neutral-hardware GitHub Actions CI runs (`ubuntu-latest` + `windows-latest`) execute via [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)).
- **Cold vs. Warm Isolation**: Cold `matlock_toc` runs inside a fresh isolated `APPDATA`/`LOCALAPPDATA`/`XDG_CONFIG_HOME` temporary directory with a fresh `matlock-mcp --stdio --headless --no-coverage` process (`MATLOCK_OFFLINE=1`, `MATLOCK_NO_SUPERVISOR=1`). Warm timings spawn fresh processes against the already-warmed temporary cache directory (no in-process delta shortcuts).
- **Apples-to-Apples Unindexed Baseline & IDE Context Note**: Runs fixed-string `git grep -n -F` restricted strictly to hand-authored source files (excluding generated protobufs, lockfiles, and Markdown docs), summing exact UTF-8 bytes of grep output plus deduplicated matched source files and the `brief`/`impact` target files. This represents the deterministic unindexed baseline (headless CLI/container agent loops and blind multi-file reads); IDEs with built-in symbol search see a smaller Turn-1 delta while still lacking cross-session sticky topology, structural wiring/gap checks, out-of-repo Safeguard test seals, and flat Turn-50 context.
- **Configurable Modularity vs. Defect Separation**: The default `Grade C (<= 250 lines)` file-length bar is a configurable AI-editing reliability threshold (adjustable in Settings up to `<= 1,000 lines`, Grades A–Minimum), not a claim that mature legacy repositories are broken; modularity sizing is reported separately from security, secret, leak, and CI defects.
- **Dual Token Formulas**: Byte counts are reported alongside both `ceil(bytes / 4.6)` (source-code BPE estimate) and `ceil(bytes / 4)` (coarse 4-bytes-per-token estimate).
- **Startup MCP Handshake**: `12` V2 tools (index 0: `matlock_toc`), `584 B` `initialize.instructions` + `8,876 B` `tools/list` = **`9,460 B`** (`2,057` BPE / `2,365` coarse), versus typical 40–50 tool MCP servers emitting `~35,000–55,000 B` (`~7,600–12,000` BPE tokens) at session startup.
- **Unprovisioned Masking & Worst-Case Cap Disclosure**: Public CI and unprovisioned runs execute the full local computation while returning count-only responses (`coordinates_masked: true`). To prevent masked envelopes from overstating token reductions, every repo reports both measured wire bytes and **worst-case unmasked reduction** against the deterministic Pro wire ceiling (`toc <= 1,150 B`, `brief <= 1,900 B`, `impact(compact) <= 1,400 B`, `xref <= 900 B`; combined **`5,350 B`** = `1,164` BPE / `1,338` coarse).
- **Honest Small-Repository & Monorepo Limits**: On a 1–5 file repository, the fixed `~2,057`-token startup handshake exceeds raw file contents on Turn 1; net savings cross break-even beyond `~6–8` source files or across multi-turn navigation and verification loops. On compact single-symbol queries such as `draw-app` (`39` indexed files, `79.3%` worst-case / `84.3%` measured) or `CleanArchitecture` (`76.5%` worst-case / `82.2%` measured), the fixed `5,350 B` unmasked cap bounds the percentage cut against a small raw baseline. Large monorepos (`3,400+` indexed files such as `bruno` and `claude-mem`) require `~6.95–8.94 s` on first-run cold indexing before fresh-process warm `toc` queries drop to `117–179 ms` (`71–97 ms` in-session sticky portrait).

## 4. Optional MIT Head-to-Head (`--compare-codegraph`)

- **Status**: `skipped` (not requested). Pass `--compare-codegraph` with `CODEGRAPH_BIN` or `codegraph` on `PATH` to run identical pinned repositories side by side.

## 5. Reproduction

```bash
node benchmarks/run_oss_benchmarks.mjs --dry-run
node benchmarks/run_oss_benchmarks.mjs --bin=/path/to/matlock-mcp --iterations=3
```

> **Scope & Legal Notice:** Matlock evaluates technical codebase and pipeline controls against MITRE CWE, CISA SSDF, IEEE Std 1003.1 POSIX, automated Pre-CI integrity gates, and AICPA SOC 2 Trust Services Criteria technical controls; Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm.

[Live Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [Free Local Scan](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [Get Started](https://matlock.dutchp2p.com/en/get-started) · [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com)
