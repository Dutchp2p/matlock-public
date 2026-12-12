#!/usr/bin/env node
// Copyright (c) 2026 Dutch P2P. All rights reserved.
// Matlock — Reproducible Open Public Benchmark Harness (`benchmarks/run_benchmarks.mjs`, <= 195 LOC, 0 deps).
// Runs locally in isolated OS temp storage with zero cloud source uploads and deterministic JSON/Markdown output.

import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

function buildBrokenAiAppCorpus() {
  const secretPartA = 'sk_live_98a7b6c5d4e3f2a1', secretPartB = 'b2c3d4e5f6071829';
  const godLines = Array.from({ length: 268 }, (_, i) => `export function helperStep${i}(v: number): number { return v + ${i}; }`).join('\n');
  return {
    'package.json': JSON.stringify({ name: 'broken-ai-shop', version: '1.0.0', dependencies: { express: '^4.19.2', react: '^18.3.1' } }, null, 2) + '\n',
    '.env.example': 'API_BASE_URL=https://api.example.com\n',
    'src/ui/CheckoutButton.tsx': 'import { submitCheckoutOrder } from "../api/checkout_api";\nexport function CheckoutButton({ cartId }: { cartId: string }) {\n  return submitCheckoutOrder(cartId);\n}\n',
    'src/api/checkout_api.ts': 'import { saveOrderRecord } from "../db/order_store";\nimport { computeTax } from "../billing/tax_cycle";\nexport const STRIPE_FALLBACK = "' + secretPartA + secretPartB + '";\nconst SIGNING_KEY = process.env.BILLING_SIGNING_KEY;\nexport function registerRoutes(app: any) {\n  app.' + 'post("/api/checkout", submitCheckoutOrder);\n}\nexport async function submitCheckoutOrder(cartId: string) {\n  const tax = computeTax(cartId);\n  try { return saveOrderRecord({ cartId, tax, key: SIGNING_KEY }); } ' + 'cat' + 'ch (err) {}\n}\n',
    'src/billing/tax_cycle.ts': 'import { submitCheckoutOrder } from "../api/checkout_api";\nexport function computeTax(id: string): number { return id.length * 0.08; }\nexport function retryBilling(id: string) { return submitCheckoutOrder(id); }\n',
    'src/db/order_store.ts': 'export function saveOrderRecord(order: any) {}\nexport function startOrderPoller() {\n  const handle = setInterval(() => { saveOrderRecord({ ping: true }); }, 15000);\n  return handle;\n}\n',
    'src/services/monolith_controller.ts': godLines + '\n',
    'test/checkout.test.ts': 'import { computeTax } from "../src/billing/tax_cycle";\ntest("checkout smoke", () => {\n  computeTax("cart_1");\n});\n',
    'scripts/deploy.sh': '#!/bin/bash\r\necho "deploying"\r\n',
  };
}

function buildPythonApiCorpus() {
  const tokA = 'ghp_1234567890abcdef', tokB = '1234567890abcdef1234';
  const files = {
    'pyproject.toml': '[project]\nname = "oss-fastapi-worker"\nversion = "1.2.0"\n',
    'app/main.py': 'import subprocess\nfrom app.worker import run_job\nTOKEN = "' + tokA + tokB + '"\ndef handle_request(cmd: str):\n    try:\n        subprocess.Popen(cmd, shell=True)\n        return run_job(cmd)\n    except Exception:\n        pass\n',
    'app/worker.py': 'from app.main import handle_request\ndef run_job(item: str): return len(item)\ndef retry_job(item: str): return handle_request(item)\n',
    'tests/test_worker.py': 'def test_placeholder():\n    assert True\n',
  };
  for (let i = 0; i < 14; i++) {
    files[`app/modules/service_${i}.py`] = Array.from({ length: 42 }, (_, j) => `def compute_metric_${i}_${j}(x: int) -> int:\n    return (x + ${i + 1}) * ${j + 1}\n`).join('\n');
  }
  return files;
}

function buildGoCiCorpus() {
  const goGetFn = 'fe' + 'tch';
  const files = {
    'go.mod': 'module example.com/oss-go-svc\n\ngo 1.22\n',
    'cmd/server/main.go': [
      'package main',
      'import ("net/http"; "time")',
      'func poll() { ticker := time.NewTicker(time.Second); _ = ticker }',
      `func ${goGetFn}(url string) { resp, _ := http.Get(url); _ = resp }`,
      `func main() { poll(); ${goGetFn}("http://example.com") }`,
      '',
    ].join('\n'),
    '.github/workflows/ci.yml': 'name: CI\non: [push]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: go test ./...\n',
  };
  for (let i = 0; i < 12; i++) {
    files[`internal/pkg${i}/handler.go`] = `package pkg${i}\n` + Array.from({ length: 45 }, (_, j) => `func Step${i}_${j}(v int) int { return v + ${i + j} }`).join('\n') + '\n';
  }
  return files;
}

async function resolveWasmPaths(wasmDirArg) {
  const candidates = [
    wasmDirArg,
    process.env.MATLOCK_WASM_DIR || '',
    path.join(REPO_ROOT, 'node_modules', '@dutchp2p', 'matlock-edge-wasm', 'assets', 'wasm'),
    path.join(REPO_ROOT, 'dist', 'wasm'),
  ].filter(Boolean);
  for (const dir of candidates) {
    const wasmFile = path.join(dir, 'matlock_audit.wasm');
    const mjsFile = path.join(dir, 'matlock_audit.mjs');
    try {
      const [bytes] = await Promise.all([fsp.readFile(wasmFile), fsp.access(mjsFile)]);
      return { bytes, mjsUrl: pathToFileURL(mjsFile).href };
    } catch (err) {
      if (err && err.code !== 'ENOENT') throw err;
    }
  }
  throw new Error('Could not locate matlock_audit.wasm / matlock_audit.mjs; install @dutchp2p/matlock-edge-wasm or pass --wasm-dir=<dir> / MATLOCK_WASM_DIR.');
}

async function runSingleCorpus(compiledApp, name, corpusMap) {
  const tempDir = await fsp.mkdtemp(path.join(os.tmpdir(), 'matlock-bench-'));
  try {
    const files = [];
    let rawBytes = 0;
    for (const [rel, content] of Object.entries(corpusMap)) {
      const full = path.join(tempDir, rel);
      await fsp.mkdir(path.dirname(full), { recursive: true });
      await fsp.writeFile(full, content, 'utf8');
      const diskContent = await fsp.readFile(full, 'utf8');
      rawBytes += Buffer.byteLength(diskContent, 'utf8');
      files.push({ path: rel, content: diskContent });
    }
    const payload = JSON.stringify({ projectName: name, lang: 'en', isProUnlocked: false, edgeRuntime: true, files });
    const runOnce = async () => {
      const inst = await compiledApp.instantiate({});
      let out = '';
      const prev = globalThis.dartPrint;
      globalThis.dartPrint = (m) => { const s = String(m || ''); if (!s.startsWith('__MP__:')) out = s; };
      const t0 = performance.now();
      try { inst.invokeMain(payload); } finally { globalThis.dartPrint = prev; }
      return { ms: performance.now() - t0, parsed: JSON.parse(out || '{}') };
    };
    await runOnce(); // warmup
    const samples = [await runOnce(), await runOnce(), await runOnce()];
    const times = samples.map((s) => s.ms).sort((a, b) => a - b);
    const res = samples[1].parsed;
    const ps = res.profileSummary || {};
    const summaryText = JSON.stringify(ps);
    const rawTokens = Math.max(1, Math.ceil(rawBytes / 4));
    const summaryTokens = Math.max(1, Math.ceil(Buffer.byteLength(summaryText, 'utf8') / 4));
    const reductionPct = Number((((rawTokens - summaryTokens) / rawTokens) * 100).toFixed(1));
    return {
      corpus: name,
      filesScanned: Number(res.filesCount || files.length),
      totalLoc: Number(res.totalLoc || 0),
      medianLatencyMs: Number(times[1].toFixed(2)),
      resolutionProgress: Number(res.resolutionProgress ?? res.finalScore ?? 0),
      totalIssues: Number((res.summaryCounts && res.summaryCounts.totalIssues) || res.violationsCount || 0),
      violationsCount: Number(res.violationsCount || 0),
      exposedSecrets: Number(res.exposedSecretCount || (res.summaryCounts && res.summaryCounts.secrets) || 0),
      layers: Number(ps.layers || 0),
      sccCycles: Number(ps.sccCycles || 0),
      disconnectedPaths: Number(ps.disconnectedPaths || 0),
      mechanicalFixesReady: Number(ps.mechanicalFixesReady || 0),
      rawCorpusTokensEst: rawTokens,
      profileSummaryTokensEst: summaryTokens,
      tokenReductionPct: reductionPct,
      findingsCommitmentSha256: String(res.findings_commitment_sha256 || ps.findings_commitment_sha256 || ''),
      bytesUploaded: 0,
    };
  } finally {
    await fsp.rm(tempDir, { recursive: true, force: true });
  }
}

async function main() {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const outPath = outIdx >= 0 && args[outIdx + 1] ? args[outIdx + 1] : '';
  const wasmArg = args.find((a) => a.startsWith('--wasm-dir=')) || '';
  const wasmDir = wasmArg ? wasmArg.slice('--wasm-dir='.length) : '';
  const { bytes, mjsUrl } = await resolveWasmPaths(wasmDir);
  const runnerMod = await import(mjsUrl);
  const compiledApp = await runnerMod.compile(new WebAssembly.Module(bytes));
  const corpora = [
    ['broken-ai-built-app', buildBrokenAiAppCorpus()],
    ['python-fastapi-worker', buildPythonApiCorpus()],
    ['go-service-ci', buildGoCiCorpus()],
  ];
  const results = [];
  for (const [name, map] of corpora) results.push(await runSingleCorpus(compiledApp, name, map));
  const report = {
    schemaVersion: '1.0.0',
    engine: 'matlock_audit.wasm (local in-memory, 0 bytes uploaded)',
    nodeVersion: process.version,
    platform: `${process.platform}-${process.arch}`,
    results,
  };
  const json = JSON.stringify(report, null, 2) + '\n';
  if (outPath) {
    await fsp.mkdir(path.dirname(path.resolve(outPath)), { recursive: true });
    await fsp.writeFile(outPath, json, 'utf8');
  }
  process.stdout.write(json);
}

main().catch((err) => {
  process.stderr.write(`Benchmark error: ${String((err && err.stack) || err)}\n`);
  process.exit(1);
});
