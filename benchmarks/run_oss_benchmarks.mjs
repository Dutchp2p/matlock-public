#!/usr/bin/env node
// Copyright (c) 2026 Dutch P2P. All rights reserved.
// Matlock — Neutral-Hardware 9-Repo Core CI Open-Source MCP Benchmark Harness (<= 195 LOC, 0 deps).

import { execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UNMASKED_PRO_WIRE_CAPS, estimateTokens, measureRawGitGrepBaseline, median, shallowClonePinnedRepo, validateRepoSpecs } from './oss_benchmark_queries.mjs';
import { writeBenchmarkArtifacts } from './oss_benchmark_report.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const opts = { dryRun: false, bin: '', iterations: 3, repos: [], compareCodegraph: false,
    outJson: path.join(__dirname, 'results.json'), outCsv: path.join(__dirname, 'summary.csv'), outMd: path.join(__dirname, 'METHOD.md') };
  for (const a of argv) {
    if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--compare-codegraph') opts.compareCodegraph = true;
    else if (a.startsWith('--bin=')) opts.bin = a.slice(6);
    else if (a.startsWith('--iterations=')) opts.iterations = Math.min(5, Math.max(3, Number(a.slice(13)) || 3));
    else if (a.startsWith('--repos=')) opts.repos = a.slice(8).split(',').map((s) => s.trim()).filter(Boolean);
    else if (a.startsWith('--out-json=')) opts.outJson = path.resolve(a.slice(11));
    else if (a.startsWith('--out-csv=')) opts.outCsv = path.resolve(a.slice(10));
    else if (a.startsWith('--out-md=')) opts.outMd = path.resolve(a.slice(9));
  }
  return opts;
}

async function resolveBinaryPath(cliBin) {
  const exe = process.platform === 'win32' ? '.exe' : '';
  const distAsset = process.platform === 'win32'
    ? 'matlock-mcp-windows-x64.exe'
    : process.platform === 'darwin'
      ? 'matlock-mcp-macos-arm64'
      : (process.arch === 'arm64' ? 'matlock-mcp-linux-arm64' : 'matlock-mcp-linux-x64');
  const pathDirs = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  const cands = [cliBin, process.env.MATLOCK_MCP_BIN || '', path.join(REPO_ROOT, 'dist', distAsset),
    ...pathDirs.map((d) => path.join(d, `matlock-mcp${exe}`))].filter(Boolean);
  for (const c of cands) {
    try { await fsp.access(c); return path.resolve(c); } catch (err) {
      if (err && (err.code === 'ENOENT' || err.code === 'ENOTDIR' || err.code === 'EACCES' || err.code === 'EPERM')) continue;
      throw err;
    }
  }
  return '';
}

async function createMcpClient(binPath, stateDir) {
  const env = { ...process.env, APPDATA: path.join(stateDir, 'roaming'), LOCALAPPDATA: path.join(stateDir, 'local'),
    XDG_CONFIG_HOME: path.join(stateDir, 'config'), XDG_CACHE_HOME: path.join(stateDir, 'cache'),
    MATLOCK_OFFLINE: '1', MATLOCK_NO_SUPERVISOR: '1' };
  await Promise.all([env.APPDATA, env.LOCALAPPDATA, env.XDG_CONFIG_HOME, env.XDG_CACHE_HOME].map((d) => fsp.mkdir(d, { recursive: true })));
  const child = spawn(binPath, ['--stdio', '--headless', '--no-coverage'], { stdio: ['pipe', 'pipe', 'pipe'], env });
  let stderr = '', buf = '', nextId = 1;
  const pending = new Map();
  const rejectAll = (msg) => { for (const [k, v] of pending) { pending.delete(k); v.reject(new Error(msg)); } };
  child.on('error', (e) => rejectAll(`MCP spawn error: ${e.message}`));
  child.on('close', (code) => { if (pending.size > 0) rejectAll(`MCP closed early (code=${code}, stderr=${stderr.slice(0, 200)})`); });
  child.stderr.on('data', (chunk) => { stderr += chunk.toString('utf8'); });
  child.stdout.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && pending.has(msg.id)) {
        const entry = pending.get(msg.id);
        pending.delete(msg.id);
        entry.resolve({ msg, ms: Number((performance.now() - entry.t0).toFixed(2)) });
      }
    }
  });
  const call = (method, params) => new Promise((resolve, reject) => {
    const id = nextId++;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`RPC timeout on ${method}`)); }, 120000);
    pending.set(id, { t0: performance.now(), reject: (e) => { clearTimeout(timer); reject(e); }, resolve: (v) => { clearTimeout(timer); resolve(v); } });
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
  });
  const close = async () => {
    child.stdin.end();
    await new Promise((resolve) => {
      const timer = setTimeout(() => { child.kill(); resolve(); }, 3000);
      child.once('close', () => { clearTimeout(timer); resolve(); });
    });
    return Buffer.byteLength(stderr, 'utf8');
  };
  return { call, close };
}
async function measureHandshake(binPath, tmpRoot) {
  const client = await createMcpClient(binPath, path.join(tmpRoot, `hs-${crypto.randomBytes(4).toString('hex')}`));
  try {
    const init = await client.call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'oss-bench', version: '1.0' } });
    const list = await client.call('tools/list', {});
    const tools = (list.msg.result && list.msg.result.tools) || [];
    const instructionsBytes = Buffer.byteLength((init.msg.result && init.msg.result.instructions) || '', 'utf8');
    const toolsPayloadBytes = Buffer.byteLength(JSON.stringify({ tools }), 'utf8');
    const handshakeBytes = instructionsBytes + toolsPayloadBytes, tok = estimateTokens(handshakeBytes);
    return { toolCount: tools.length, index0Tool: tools[0] ? tools[0].name : '', instructionsBytes, toolsPayloadBytes, handshakeBytes, tokensBpe46: tok.bpe46, tokensDiv4: tok.coarse4, stderrBytes: await client.close() };
  } catch (err) { await client.close(); throw err; }
}
function probeCodegraph(enabled) {
  if (!enabled) return { enabled: false, status: 'skipped', reason: 'not requested' };
  const bin = process.env.CODEGRAPH_BIN || 'codegraph';
  try {
    const ver = execFileSync(bin, ['--version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 5000 }).trim();
    return { enabled: true, status: 'available', binary: bin, version: ver || 'detected' };
  } catch (err) { return { enabled: true, status: 'skipped', reason: `not installed (${err && err.code ? err.code : 'unavailable'})` }; }
}
function runCodegraphRepo(cgInfo, repoDir, q) {
  if (!cgInfo || cgInfo.status !== 'available') return { status: 'skipped', reason: (cgInfo && cgInfo.reason) || 'not installed' };
  const t0 = performance.now();
  try {
    const out = execFileSync(cgInfo.binary, ['query', q.xrefSymbol], { cwd: repoDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000 });
    return { status: 'measured', elapsedMs: Number((performance.now() - t0).toFixed(2)), outputBytes: Buffer.byteLength(out, 'utf8') };
  } catch (err) { return { status: 'skipped', reason: `exit ${err && err.status !== undefined ? err.status : 'error'}` }; }
}

async function runQueryPass(binPath, stateDir, repoDir, q, withTocQuery) {
  const client = await createMcpClient(binPath, stateDir);
  try {
    await client.call('initialize', { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'oss-bench', version: '1.0' } });
    const toc = await client.call('tools/call', { name: 'matlock_toc', arguments: { target_path: repoDir } });
    const brief = await client.call('tools/call', { name: 'matlock_inspect', arguments: { mode: 'brief', target_path: repoDir, file_filter: q.briefFile } });
    const impact = await client.call('tools/call', { name: 'matlock_inspect', arguments: { mode: 'impact', target_path: repoDir, file_filter: q.impactFile, compact: true } });
    const xref = await client.call('tools/call', { name: 'matlock_inspect', arguments: { mode: 'xref', target_path: repoDir, symbols: q.xrefSymbol } });
    const tocQ = withTocQuery ? await client.call('tools/call', { name: 'matlock_toc', arguments: { target_path: repoDir, query: q.tocQuery } }) : null;
    return { toc, brief, impact, xref, tocQ, stderrBytes: await client.close() };
  } catch (err) { await client.close(); throw err; }
}

async function benchmarkSingleRepo(binPath, repo, iterations, tmpRoot, cgInfo) {
  const repoDir = path.join(tmpRoot, 'repos', repo.id), cloneInfo = await shallowClonePinnedRepo(repo, repoDir);
  const rawBaseline = await measureRawGitGrepBaseline(repoDir, repo.querySpec);
  const coldRuns = [], warmRuns = [], warmStateDir = path.join(tmpRoot, 'state', `${repo.id}-warm`);
  for (let i = 0; i < iterations; i++) coldRuns.push(await runQueryPass(binPath, i === 0 ? warmStateDir : path.join(tmpRoot, 'state', `${repo.id}-cold-${i}`), repoDir, repo.querySpec, i === 0));
  for (let i = 0; i < iterations; i++) warmRuns.push(await runQueryPass(binPath, warmStateDir, repoDir, repo.querySpec, false));
  const ref = coldRuns[0], calls = [ref.toc, ref.brief, ref.impact, ref.xref];
  const structuredBytesTotal = calls.reduce((s, c) => s + Buffer.byteLength(JSON.stringify((c.msg.result && c.msg.result.structuredContent) || {}), 'utf8'), 0);
  const textBytesTotal = calls.reduce((s, c) => s + Buffer.byteLength(((c.msg.result && c.msg.result.content && c.msg.result.content[0] && c.msg.result.content[0].text) || ''), 'utf8'), 0);
  const tocSc = (ref.toc.msg.result && ref.toc.msg.result.structuredContent) || {}, tocQSc = (ref.tocQ && ref.tocQ.msg.result && ref.tocQ.msg.result.structuredContent) || {}, xrefSc = (ref.xref.msg.result && ref.xref.msg.result.structuredContent) || {};
  const pct = (mB) => rawBaseline.rawTotalBytes > 0 ? Number((((rawBaseline.rawTotalBytes - mB) / rawBaseline.rawTotalBytes) * 100).toFixed(1)) : 0;
  const tok = estimateTokens(structuredBytesTotal), cg = cgInfo && cgInfo.enabled ? runCodegraphRepo(cgInfo, repoDir, repo.querySpec) : undefined;
  return {
    id: repo.id, name: repo.name, slug: repo.slug, stack: repo.stack, sha: repo.sha, status: 'measured',
    cloneMs: cloneInfo.cloneMs, totalFiles: cloneInfo.totalFiles, codeFiles: cloneInfo.codeFiles, rawBaseline, ...(cg ? { codegraph: cg } : {}),
    matlock: {
      filesScanned: Number((tocSc.ast_token_savings && tocSc.ast_token_savings.files_scanned) || cloneInfo.codeFiles),
      totalFlows: Number(tocSc.total_flows || 0), domainCount: Number(tocSc.domain_count || 0), tocQueryHits: Number(tocQSc.total_hits || 0),
      xrefTotalMatches: Number(xrefSc.total_matches || 0), coordinatesMasked: Boolean(tocSc.coordinates_masked), structuredBytesTotal, textBytesTotal,
      structuredTokensBpe46: tok.bpe46, structuredTokensDiv4: tok.coarse4, measuredReductionPct: pct(structuredBytesTotal),
      worstCaseUnmaskedReductionPct: pct(Math.max(structuredBytesTotal, UNMASKED_PRO_WIRE_CAPS.total)),
      stderrBytes: [...coldRuns, ...warmRuns].reduce((s, r) => s + r.stderrBytes, 0),
      latencyMs: {
        tocCold: median(coldRuns.map((r) => r.toc.ms)), tocWarm: median(warmRuns.map((r) => r.toc.ms)),
        briefCold: median(coldRuns.map((r) => r.brief.ms)), briefWarm: median(warmRuns.map((r) => r.brief.ms)),
        impactCold: median(coldRuns.map((r) => r.impact.ms)), impactWarm: median(warmRuns.map((r) => r.impact.ms)),
        xrefCold: median(coldRuns.map((r) => r.xref.ms)), xrefWarm: median(warmRuns.map((r) => r.xref.ms)),
      },
    },
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2)), catalog = JSON.parse(await fsp.readFile(path.join(__dirname, 'oss_repos.json'), 'utf8'));
  const validatedCount = validateRepoSpecs(catalog.repos);
  const selected = opts.repos.length > 0 ? catalog.repos.filter((r) => opts.repos.includes(r.id)) : catalog.repos;
  if (selected.length === 0) throw new Error(`No repos matched --repos=${opts.repos.join(',')}`);
  const binPath = await resolveBinaryPath(opts.bin), compareCodegraph = probeCodegraph(opts.compareCodegraph);
  const tmpRoot = await fsp.mkdtemp(path.join(os.tmpdir(), 'matlock-oss-bench-'));
  try {
    if (opts.dryRun) {
      const existing = JSON.parse(await fsp.readFile(opts.outJson, 'utf8'));
      const handshake = binPath ? await measureHandshake(binPath, tmpRoot) : null;
      process.stdout.write(JSON.stringify({ ok: true, mode: 'dry-run', validatedRepos: validatedCount, selectedRepos: selected.map((r) => r.id), preservedWasmCorpora: Array.isArray(existing.results) ? existing.results.length : 0, binaryResolved: Boolean(binPath), handshake, compareCodegraph }, null, 2) + '\n');
      return;
    }
    if (!binPath) throw new Error('matlock-mcp binary not found; pass --bin=<path> or set MATLOCK_MCP_BIN.');
    const handshake = await measureHandshake(binPath, tmpRoot), repoResults = [];
    for (const repo of selected) repoResults.push(await benchmarkSingleRepo(binPath, repo, opts.iterations, tmpRoot, compareCodegraph));
    const ciRunUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : '';
    const ossSection = {
      schemaVersion: '1.0.0', status: ciRunUrl ? 'verified_neutral_ci' : 'local_measured',
      runMeta: { timestampUtc: new Date().toISOString(), platform: `${process.platform}-${process.arch}`, nodeVersion: process.version, cpuCount: os.cpus().length, iterations: opts.iterations, ciRunUrl },
      handshake, compareCodegraph, repos: repoResults,
    };
    await writeBenchmarkArtifacts({ outJson: opts.outJson, outCsv: opts.outCsv, outMd: opts.outMd, ossSection, reposCatalog: catalog });
    process.stdout.write(JSON.stringify(ossSection, null, 2) + '\n');
  } finally {
    await fsp.rm(tmpRoot, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
  }
}

main().catch((err) => { process.stderr.write(`OSS benchmark error: ${String((err && err.stack) || err)}\n`); process.exit(1); });
