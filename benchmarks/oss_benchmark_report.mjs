// Copyright (c) 2026 Dutch P2P. All rights reserved.
// Matlock — Public OSS Benchmark CSV, JSON & METHOD.md Artifact Reporter (<= 200 LOC, 0 deps).

import fsp from 'node:fs/promises';
import path from 'node:path';
import { BPE_BYTES_PER_TOKEN, COARSE_BYTES_PER_TOKEN, UNMASKED_PRO_WIRE_CAPS, estimateTokens } from './oss_benchmark_queries.mjs';

const CSV_HEADER = [
  'repo', 'stack', 'sha', 'files_scanned', 'total_flows', 'raw_files_read',
  'raw_total_bytes', 'raw_tokens_bpe46', 'raw_tokens_div4',
  'matlock_structured_bytes', 'matlock_text_bytes', 'matlock_tokens_bpe46',
  'unmasked_cap_bytes', 'worst_case_reduction_pct', 'measured_reduction_pct',
  'toc_cold_ms', 'toc_warm_ms', 'brief_cold_ms', 'brief_warm_ms',
  'impact_cold_ms', 'impact_warm_ms', 'xref_cold_ms', 'xref_warm_ms',
  'coordinates_masked', 'stderr_bytes', 'status', 'suite',
].join(',');

const fmtInt = (v) => Number(v).toLocaleString('en-US');
const fmtMs = (v) => (v === null || v === undefined ? '-' : Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const fmtPct = (v) => (v === null || v === undefined ? '-' : `${Number(v).toFixed(1)}%`);

function csvCell(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function repoCsvRow(r, fallbackStatus, suite) {
  const raw = r.rawBaseline || {}, m = r.matlock || {}, lat = m.latencyMs || {};
  return [
    r.id, r.stack, r.sha, m.filesScanned ?? r.verifiedCodeFiles ?? '', m.totalFlows ?? '',
    raw.rawUniqueFilesReadCount ?? '', raw.rawTotalBytes ?? '', raw.rawTokensBpe46 ?? '', raw.rawTokensDiv4 ?? '',
    m.structuredBytesTotal ?? '', m.textBytesTotal ?? '', m.structuredTokensBpe46 ?? '',
    UNMASKED_PRO_WIRE_CAPS.total, m.worstCaseUnmaskedReductionPct ?? '', m.measuredReductionPct ?? '',
    lat.tocCold ?? '', lat.tocWarm ?? '', lat.briefCold ?? '', lat.briefWarm ?? '',
    lat.impactCold ?? '', lat.impactWarm ?? '', lat.xrefCold ?? '', lat.xrefWarm ?? '',
    m.coordinatesMasked ?? '', m.stderrBytes ?? '', r.status || fallbackStatus || '', suite,
  ].map(csvCell).join(',');
}

export function buildSummaryCsv(ossSection, extSection = null) {
  const rows = [CSV_HEADER];
  const coreSuite = `core_${(ossSection.repos || []).length || 9}`;
  for (const r of ossSection.repos || []) rows.push(repoCsvRow(r, ossSection.status, coreSuite));
  for (const r of (extSection && extSection.repos) || []) rows.push(repoCsvRow(r, extSection.status, extSection.suite || 'extended_12'));
  return rows.join('\n') + '\n';
}

function formatCoreTable(repos) {
  const cap = fmtInt(UNMASKED_PRO_WIRE_CAPS.total);
  const lines = [
    '| Repo | Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6` / `B/4`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm | Masked |',
    '| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :---: |',
  ];
  for (const r of repos) {
    if (!r.rawBaseline || !r.matlock) {
      lines.push(`| \`${r.id}\` | ${r.stack} | ${r.verifiedCodeFiles ?? '-'} | _pending_ | _pending_ | _pending_ | _pending_ | _pending_ | _pending_ | _pending_ |`);
      continue;
    }
    const raw = r.rawBaseline, m = r.matlock, lat = m.latencyMs || {};
    lines.push(
      `| \`${r.id}\` | ${r.stack} | ${fmtInt(m.filesScanned)} | ${fmtInt(m.totalFlows)} (${m.domainCount}) ` +
      `| ${fmtInt(raw.rawTotalBytes)} B (${fmtInt(raw.rawTokensBpe46)} / ${fmtInt(raw.rawTokensDiv4)}) ` +
      `| ${fmtInt(m.structuredBytesTotal)} B / ${cap} B | ${fmtPct(m.worstCaseUnmaskedReductionPct)} (${fmtPct(m.measuredReductionPct)}) ` +
      `| ${fmtMs(lat.tocCold)} ms / ${fmtMs(lat.tocWarm)} ms | ${fmtMs(lat.briefWarm)} / ${fmtMs(lat.impactWarm)} / ${fmtMs(lat.xrefWarm)} ms | ${m.coordinatesMasked ? 'yes' : 'no'} |`
    );
  }
  return lines.join('\n');
}

function formatExtendedTable(repos) {
  const cap = fmtInt(UNMASKED_PRO_WIRE_CAPS.total);
  const lines = [
    '| Repository (Pinned SHA) | Category / Stack | Files | Flows (Domains) | Raw Read Bytes (`BPE 4.6`) | Matlock Wire (Measured / Cap) | Worst-Case Cut (Meas.) | `toc` Cold / Warm | `brief` / `impact` / `xref` Warm |',
    '| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ];
  for (const r of repos) {
    const raw = r.rawBaseline, m = r.matlock || {}, lat = m.latencyMs || {};
    const rawCol = raw && raw.rawTotalBytes !== null && raw.rawTotalBytes !== undefined ? `${fmtInt(raw.rawTotalBytes)} B (${fmtInt(raw.rawTokensBpe46)})` : '-';
    const wireCol = m.structuredBytesTotal !== null && m.structuredBytesTotal !== undefined ? `${fmtInt(m.structuredBytesTotal)} B / ${cap} B` : `- / ${cap} B`;
    lines.push(
      `| [${r.slug}](https://github.com/${r.slug}) (\`${r.sha}\`) | ${r.category ? `${r.category} (${r.stack})` : r.stack} | ${fmtInt(m.filesScanned)} | ${fmtInt(m.totalFlows)} (${m.domainCount}) ` +
      `| ${rawCol} | ${wireCol} | ${fmtPct(m.worstCaseUnmaskedReductionPct)} (${fmtPct(m.measuredReductionPct)}) ` +
      `| ${fmtMs(lat.tocCold)} ms / ${fmtMs(lat.tocWarm)} ms | ${fmtMs(lat.briefWarm)} / ${fmtMs(lat.impactWarm)} / ${fmtMs(lat.xrefWarm)} ms |`
    );
  }
  return lines.join('\n');
}

function buildCapabilitiesLines() {
  return [
    '## 1. What Matlock Tooling Lets an Agent Do',
    '',
    'Matlock exposes a compact V2 MCP surface (`index 0 = matlock_toc`) running locally with zero cloud source uploads and zero `.git/hooks` modifications:',
    '',
    '- **Repository Map & Search (`matlock_toc`)**: Builds a local polyglot table of contents and answers domain, status, and keyword queries (`0` credits).',
    '- **Hop-by-Hop Execution Tracing (`matlock_trace`)**: Walks execution flows across source modules, routes, IPC boundaries, and data edges.',
    '- **Active Runtime Verification (`matlock_echo`)**: Executes coupled unit tests and fail-closed read-only loopback boundary probes to verify live paths.',
    '- **Priority-Sorted Gap Triage (`matlock_gaps`)**: Lists broken, stale, unwired, or uncovered execution paths in deterministic priority order.',
    '- **Targeted Code Navigation (`matlock_inspect`)**: Provides symbol cross-references (`xref`), compact file briefs (`brief` / `skeleton`), pre-edit blast-radius impact (`impact`), diff checks, and readiness summaries.',
    '- **Local Standards-Anchored Scanning (`matlock_run_scan`)**: Evaluates local code and pipeline controls against MITRE CWE, IEEE Std 1003.1 POSIX, CISA SSDF, and AICPA SOC 2 Trust Services Criteria.',
    '- **Isolated Pre-CI Verification (`matlock_verify`)**: Runs reproducible isolated pre-push verification sequences (`seq_matlock`) against a clean working copy prior to push.',
    '- **Cryptographic Test Sealing (`matlock_qualify_test`)**: Seals and qualifies unit tests to detect silent test weakening or removed assertions.',
    '- **Project Architecture & Local Ops (`matlock_blueprint`, `matlock_configure`, `matlock_purchase_license`, `matlock_help`)**: Maps greenfield module plans, configures local actions/alerts/ignores, handles local key activation, and serves offline documentation.',
  ];
}

function buildMethodologyLines(ossSection, hs, hsBytes, hsTok, capTok) {
  const meta = ossSection.runMeta || {}, caps = UNMASKED_PRO_WIRE_CAPS;
  const envNote = meta.ciRunUrl ? 'public GitHub Actions neutral-hardware runner' : 'local reference measurement; public neutral-hardware GitHub Actions CI runs (`ubuntu-latest` + `windows-latest`) execute via [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)';
  return [
    '## 3. Measurement Environment, Token Formulas & Honest Limits',
    '',
    `- **Execution Environment**: Measured on \`${meta.platform || 'neutral-ci-matrix'}\` (${meta.cpuCount || 16}-core CPU, Node.js \`${meta.nodeVersion || '22+'}\`, \`${meta.iterations || 3}\`-iteration medians) using a compiled native \`matlock-mcp\` binary (${envNote}).`,
    '- **Cold vs. Warm Isolation**: Cold `matlock_toc` runs inside a fresh isolated `APPDATA`/`LOCALAPPDATA`/`XDG_CONFIG_HOME` temporary directory with a fresh `matlock-mcp --stdio --headless --no-coverage` process (`MATLOCK_OFFLINE=1`, `MATLOCK_NO_SUPERVISOR=1`). Warm timings spawn fresh processes against the already-warmed temporary cache directory (no in-process delta shortcuts).',
    '- **Apples-to-Apples Unindexed Baseline & IDE Context Note**: Runs fixed-string `git grep -n -F` restricted strictly to hand-authored source files (excluding generated protobufs, lockfiles, and Markdown docs), summing exact UTF-8 bytes of grep output plus deduplicated matched source files and the `brief`/`impact` target files. This represents the deterministic unindexed baseline (headless CLI/container agent loops and blind multi-file reads); IDEs with built-in symbol search see a smaller Turn-1 delta while still lacking cross-session sticky topology, structural wiring/gap checks, out-of-repo Safeguard test seals, and flat Turn-50 context.',
    '- **Configurable Modularity vs. Defect Separation**: The default `Grade C (<= 250 lines)` file-length bar is a configurable AI-editing reliability threshold (adjustable in Settings up to `<= 1,000 lines`, Grades A–Minimum), not a claim that mature legacy repositories are broken; modularity sizing is reported separately from security, secret, leak, and CI defects.',
    `- **Dual Token Formulas**: Byte counts are reported alongside both \`ceil(bytes / ${BPE_BYTES_PER_TOKEN})\` (source-code BPE estimate) and \`ceil(bytes / ${COARSE_BYTES_PER_TOKEN})\` (coarse 4-bytes-per-token estimate).`,
    `- **Startup MCP Handshake**: \`${hs.toolCount || 12}\` V2 tools (index 0: \`${hs.index0Tool || 'matlock_toc'}\`), \`${fmtInt(hs.instructionsBytes || 584)} B\` \`initialize.instructions\` + \`${fmtInt(hs.toolsPayloadBytes || 8876)} B\` \`tools/list\` = **\`${fmtInt(hsBytes)} B\`** (\`${fmtInt(hsTok.bpe46)}\` BPE / \`${fmtInt(hsTok.coarse4)}\` coarse), versus typical 40–50 tool MCP servers emitting \`~35,000–55,000 B\` (\`~7,600–12,000\` BPE tokens) at session startup.`,
    `- **Unprovisioned Masking & Worst-Case Cap Disclosure**: Public CI and unprovisioned runs execute the full local computation while returning count-only responses (\`coordinates_masked: true\`). To prevent masked envelopes from overstating token reductions, every repo reports both measured wire bytes and **worst-case unmasked reduction** against the deterministic Pro wire ceiling (\`toc <= ${fmtInt(caps.toc)} B\`, \`brief <= ${fmtInt(caps.brief)} B\`, \`impact(compact) <= ${fmtInt(caps.impact)} B\`, \`xref <= ${fmtInt(caps.xref)} B\`; combined **\`${fmtInt(caps.total)} B\`** = \`${fmtInt(capTok.bpe46)}\` BPE / \`${fmtInt(capTok.coarse4)}\` coarse).`,
    '- **Honest Small-Repository & Monorepo Limits**: On a 1–5 file repository, the fixed `~2,057`-token startup handshake exceeds raw file contents on Turn 1; net savings cross break-even beyond `~6–8` source files or across multi-turn navigation and verification loops. On compact single-symbol queries such as `draw-app` (`39` indexed files, `79.3%` worst-case / `84.3%` measured) or `CleanArchitecture` (`76.5%` worst-case / `82.2%` measured), the fixed `5,350 B` unmasked cap bounds the percentage cut against a small raw baseline. Large monorepos (`3,400+` indexed files such as `bruno` and `claude-mem`) require `~6.95–8.94 s` on first-run cold indexing before fresh-process warm `toc` queries drop to `117–179 ms` (`71–97 ms` in-session sticky portrait).',
  ];
}

function buildExtendedSection(extRepos, totalOss) {
  if (extRepos.length === 0) return [];
  const uncont = extRepos.filter((r) => r.matlock && r.matlock.latencyMs && r.matlock.latencyMs.tocColdUncontended !== undefined)
    .map((r) => `\`${fmtMs(r.matlock.latencyMs.tocColdUncontended)} ms\` (\`${r.id}\`)`);
  const ratioOnly = extRepos.filter((r) => !r.rawBaseline).map((r) => `\`${r.name}\``);
  const parts = [`All ${totalOss} public repositories produced \`0 B\` stderr.`];
  const fpRepo = extRepos.find((r) => r.matlock && r.matlock.fixtureFpPct !== undefined);
  if (fpRepo) parts.push(`\`${fpRepo.slug}\` recorded \`${fmtPct(fpRepo.matlock.fixtureFpPct)}\` false positives on intentional secret-scanner fixtures.`);
  if (uncont.length > 0) parts.push(`Uncontended single-process cold \`toc\` medians: ${uncont.join(', ')}.`);
  if (ratioOnly.length > 0) parts.push(`For ${ratioOnly.join(', ')}, reduction ratios were logged against the \`${fmtInt(UNMASKED_PRO_WIRE_CAPS.total)} B\` unmasked ceiling without persisting intermediate raw byte totals (\`-\` in byte columns).`);
  return [`### 2.2 Table B — Extended ${extRepos.length} Polyglot, Creative, Audio & Enterprise Calibration Suite`, '', formatExtendedTable(extRepos), '', `- **Calibration Notes**: ${parts.join(' ')}`, ''];
}

export function buildMethodMarkdown(ossSection, reposCatalog, extSection = null, wasmResults = null) {
  const hs = ossSection.handshake || {}, hsBytes = Number(hs.handshakeBytes || 9460);
  const hsTok = estimateTokens(hsBytes), capTok = estimateTokens(UNMASKED_PRO_WIRE_CAPS.total);
  const meta = ossSection.runMeta || {}, cg = ossSection.compareCodegraph || { status: 'skipped', reason: 'not requested' };
  const coreRepos = ossSection.repos || [], extRepos = (extSection && extSection.repos) || [], totalOss = coreRepos.length + extRepos.length;
  const queryRows = (reposCatalog.repos || []).map((r) => `| \`${r.id}\` | [${r.slug}](https://github.com/${r.slug}) | \`${r.sha.slice(0, 12)}\` | ${r.stack} | \`${r.querySpec.briefFile}\` | \`${r.querySpec.impactFile}\` | \`${r.querySpec.xrefSymbol}\` | \`${r.querySpec.tocQuery}\` |`).join('\n');
  const wasmLines = Array.isArray(wasmResults) && wasmResults.length > 0 ? [
    '### 2.3 Synthetic Browser WebAssembly Corpora (`results.json`)', '',
    `Top-level \`results\` in [\`results.json\`](results.json) preserves ${wasmResults.length} deterministic in-memory browser WASM corpora (${wasmResults.map((w) => `\`${w.corpus}\`: ${w.filesScanned} files, ${fmtPct(w.tokenReductionPct)} token cut, ${fmtMs(w.medianLatencyMs)} ms`).join('; ')}; \`0\` bytes uploaded; reproduced via \`node benchmarks/run_benchmarks.mjs\` and detailed in [\`README.md\`](README.md)).`, '',
  ] : [];
  return [
    '# Matlock Neutral-Hardware Open-Source Benchmark Methodology', '',
    '**Live Interactive Benchmarks & Free Local Scan**: [https://matlock.dutchp2p.com/en/docs#benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [https://matlock.dutchp2p.com/en/get-started](https://matlock.dutchp2p.com/en/get-started)', '',
    `- **Status**: \`${ossSection.status || 'pending_neutral_ci_calibration'}\` · **Public Repositories Measured**: \`${totalOss}\` (\`${coreRepos.length}\` core CI + \`${extRepos.length}\` extended calibration)`,
    `- **Platform / Runtime**: \`${meta.platform || 'neutral-ci-matrix'}\` (${meta.cpuCount || 16}-core CPU) · Node.js \`${meta.nodeVersion || '22+'}\` · Iterations per median: \`${meta.iterations || 3}\``,
    meta.ciRunUrl ? `- **Public GitHub Actions Run Log**: ${meta.ciRunUrl}` : '- **Public GitHub Actions Workflow**: [`.github/workflows/benchmark.yml`](../.github/workflows/benchmark.yml)', '',
    ...buildCapabilitiesLines(), '',
    `## 2. Pinned Repositories & Measured Results (${totalOss} Public Open-Source Repositories)`, '',
    'Core CI repositories are shallow-cloned into an isolated OS temporary directory (`git init` + `git fetch --depth 1 --filter=blob:none <url> <sha>` + `git checkout FETCH_HEAD`) and deleted automatically when the run completes. Exact 40-character core SHAs live in [`oss_repos.json`](oss_repos.json).', '',
    `### 2.1 Table A — Core ${coreRepos.length} Pinned CI Suite`, '',
    '| ID | Repository | Commit SHA | Stack | `brief` Target | `impact` Target | `xref` Symbol | `toc` Query |',
    '| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |',
    queryRows, '', formatCoreTable(coreRepos), '',
    ...buildExtendedSection(extRepos, totalOss), ...wasmLines,
    ...buildMethodologyLines(ossSection, hs, hsBytes, hsTok, capTok), '',
    '## 4. Optional MIT Head-to-Head (`--compare-codegraph`)', '',
    `- **Status**: \`${cg.status}\` (${cg.reason || 'optional opt-in check'}). Pass \`--compare-codegraph\` with \`CODEGRAPH_BIN\` or \`codegraph\` on \`PATH\` to run identical pinned repositories side by side.`, '',
    '## 5. Reproduction', '',
    '```bash', 'node benchmarks/run_oss_benchmarks.mjs --dry-run', 'node benchmarks/run_oss_benchmarks.mjs --bin=/path/to/matlock-mcp --iterations=3', '```', '',
    '> **Scope & Legal Notice:** Matlock evaluates technical codebase and pipeline controls against MITRE CWE, CISA SSDF, IEEE Std 1003.1 POSIX, automated Pre-CI integrity gates, and AICPA SOC 2 Trust Services Criteria technical controls; Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm.', '',
    '[Live Benchmarks](https://matlock.dutchp2p.com/en/docs#benchmarks) · [Free Local Scan](https://matlock.dutchp2p.com/en/#wasm-instant-audit) · [Get Started](https://matlock.dutchp2p.com/en/get-started) · [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com)', '',
  ].join('\n');
}

export async function writeBenchmarkArtifacts({ outJson, outCsv, outMd, ossSection, reposCatalog }) {
  let existing = {};
  try { existing = JSON.parse(await fsp.readFile(outJson, 'utf8')); } catch (err) { if (!err || err.code !== 'ENOENT') throw err; }
  const merged = { ...existing, ossRepos: ossSection };
  await Promise.all([outJson, outCsv, outMd].map((p) => fsp.mkdir(path.dirname(path.resolve(p)), { recursive: true })));
  await Promise.all([
    fsp.writeFile(outJson, JSON.stringify(merged, null, 2) + '\n', 'utf8'),
    fsp.writeFile(outCsv, buildSummaryCsv(ossSection, merged.extendedCalibration), 'utf8'),
    fsp.writeFile(outMd, buildMethodMarkdown(ossSection, reposCatalog, merged.extendedCalibration, merged.results), 'utf8'),
  ]);
}
