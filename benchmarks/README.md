# Matlock Public Reproducible Benchmark Harness

**Live Interactive Benchmarks & Free Local Scan**: [https://matlock.dutchp2p.com/en/docs#benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [https://matlock.dutchp2p.com/en/get-started](https://matlock.dutchp2p.com/en/get-started)

This directory mirrors Matlock's verifiable, zero-dependency local benchmark harnesses and measured reference outputs:

1. **Browser/Node WebAssembly Audit Harness** ([`run_benchmarks.mjs`](run_benchmarks.mjs)) — measures `matlock_audit.wasm` in memory across 3 synthetic corpora (`0` bytes uploaded) in [`results.json`](results.json).
2. **Neutral-Hardware Open-Source MCP Harness & 21-Repo Reference Dataset** ([`run_oss_benchmarks.mjs`](run_oss_benchmarks.mjs), [`oss_repos.json`](oss_repos.json), [`oss_benchmark_queries.mjs`](oss_benchmark_queries.mjs), [`oss_benchmark_report.mjs`](oss_benchmark_report.mjs)) — drives the headless `matlock-mcp` JSON-RPC 2.0 server across 9 core pinned open-source repositories (TypeScript, Python, Go, Rust, Dart/Flutter, Polyglot Monorepo, Ruby/Rails, PHP/Laravel, and Swift/SwiftUI) on standardized GitHub Actions runners ([`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)) alongside 12 extended polyglot, creative, audio, and enterprise calibration repositories (**21 public open-source repositories** total), producing [`METHOD.md`](METHOD.md), [`summary.csv`](summary.csv), and [`results.json`](results.json).

## Quick Reproduction (Node.js 20+, Offline)

### 1. Local WebAssembly Audit Benchmark

Install `@dutchp2p/matlock-edge-wasm` (or point `--wasm-dir=<dir>` / `MATLOCK_WASM_DIR` at your compiled WASM directory) and run:

```bash
node benchmarks/run_benchmarks.mjs
```

To export a fresh JSON report into a temporary path without touching your repository:

```bash
node benchmarks/run_benchmarks.mjs --out /tmp/matlock-bench.json
```

On Windows PowerShell:

```powershell
node benchmarks/run_benchmarks.mjs --out "$env:TEMP\matlock-bench.json"
```

### 2. Neutral-Hardware 9-Repo Open-Source MCP Benchmark

Validate all 9 pinned commit SHAs, cross-cutting query specs, WASM baseline preservation, and MCP handshake without cloning repositories:

```bash
node benchmarks/run_oss_benchmarks.mjs --dry-run
```

Run the full 9-repository benchmark against a verified `matlock-mcp` binary (3–5 iterations per median):

```bash
node benchmarks/run_oss_benchmarks.mjs --bin=/path/to/matlock-mcp --iterations=3
```

Full pinned SHAs, cross-cutting query definitions, all 21 measured public open-source repositories (`9` core CI + `12` extended calibration), startup handshake break-even analysis, unindexed-baseline disclosure, and masked-vs-unmasked wire disclosures live in [`METHOD.md`](METHOD.md) and [`summary.csv`](summary.csv).

## Synthetic WASM Benchmark Corpora

Each corpus is constructed deterministically inside an isolated OS temporary directory (`os.tmpdir()`) and removed automatically when the run finishes:

1. **`broken-ai-built-app`** (TypeScript/JavaScript + GitHub Actions CI + Dockerfile): Models a realistic AI-generated full-stack checkout app with a circular import cycle between `billing.ts` and `ledger.ts`, disconnected UI-to-API endpoints, a synthetic hardcoded credential (`CWE-798`), an empty `catch` block (`CWE-391`), an unclosed `setInterval` timer (`CWE-400`), a `> 250`-LOC controller, and a hollow unit test (`CWE-571`).
2. **`python-fastapi-worker`** (17-file Python service + Dockerfile + CI): Models a multi-module FastAPI worker with a circular import between `queue_worker.py` and `retry_bus.py`, bare exception handlers, `yaml.load` / `eval` hazards, synthetic credential exposure, and unpinned container/CI steps.
3. **`go-service-ci`** (13-file Go HTTP microservice + GitHub Actions CI + Dockerfile): Models a multi-package Go backend with unchecked error paths, `InsecureSkipVerify` TLS bypass (`CWE-295`), missing request body limits, and mutable CI action tags.

## Measured WASM Results (`win32-x64`, Node.js `v24.18.0`, 3-Run Median)

| Corpus | Files | LOC | Median Latency | Resolution Progress | Issues | Secrets (`CWE-798`) | Cycles | Broken Bridges | Raw Corpus Tokens (est.) | `profile_summary` Tokens (est.) | Token Reduction | Bytes Uploaded |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `broken-ai-built-app` | 7 | 297 | 57.25 ms | 41.1 / 100.0 | 11 | 2 | 1 | 2 | 4,912 | 251 | 94.9% | 0 |
| `python-fastapi-worker` | 17 | 1,764 | 104.62 ms | 23.8 / 100.0 | 22 | 2 | 1 | 0 | 9,698 | 251 | 97.4% | 0 |
| `go-service-ci` | 13 | 557 | 55.02 ms | 34.3 / 100.0 | 21 | 0 | 0 | 0 | 5,922 | 243 | 95.9% | 0 |

## Cryptographic Commitment Verification

Because Matlock computes deterministic SHA-256 commitments (`findings_commitment_sha256`) over canonical sorted findings before any unlock step, independent runs against the same corpus and engine build reproduce the exact same commitment hashes:

- `broken-ai-built-app`: `sha256:d282aa3594b150e9f2060d1eb608753be13a66ae52c9a3dd9f59b48da8c67e1c`
- `python-fastapi-worker`: `sha256:55c6dcf83c452982377cef4c2fcec60a937e27feb789d89f74e2463855369a01`
- `go-service-ci`: `sha256:b50ea93a5fedc40398ed78423d78a41dec2b17647e4671ff22f9f6e09ca6d2e0`

## Methodology Notes

- **Latency**: Each WASM corpus runs 1 warm-up pass followed by 3 timed in-memory passes; `medianLatencyMs` is the median wall-clock execution time of those 3 passes.
- **Token Estimate**: `rawCorpusTokensEst` is computed deterministically as `ceil(totalUtf8Bytes / 4)` across all scanned files, compared against `profileSummaryTokensEst` (`ceil(jsonBytes(profileSummary) / 4)`). The 9-repo OSS MCP harness reports both `ceil(bytes / 4.6)` and `ceil(bytes / 4)` against an unindexed fixed-string `git grep` + full-file read baseline.
- **Network Isolation**: `benchmarks/run_benchmarks.mjs` imports only Node.js built-in modules and the local `@dutchp2p/matlock-edge-wasm` package; no HTTP client is invoked. `benchmarks/run_oss_benchmarks.mjs` runs `matlock-mcp` with `MATLOCK_OFFLINE=1` inside isolated OS temp storage.

> **Scope & Legal Notice:** Matlock evaluates technical codebase and pipeline controls against MITRE CWE, CISA SSDF, IEEE Std 1003.1 POSIX, automated Pre-CI integrity gates, and AICPA SOC 2 Trust Services Criteria technical controls; Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm.

[Live Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [Free Local Scan](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [Get Started](https://matlock.dutchp2p.com/en/get-started) · [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com)
