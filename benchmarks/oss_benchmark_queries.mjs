// Copyright (c) 2026 Dutch P2P. All rights reserved.
// Matlock — Verified Cross-Cutting Query Specs & Raw Git Baseline Helpers (<= 160 LOC, 0 deps).

import { execFileSync } from 'node:child_process';
import fsp from 'node:fs/promises';
import path from 'node:path';

export const BPE_BYTES_PER_TOKEN = 4.6;
export const COARSE_BYTES_PER_TOKEN = 4;
export const UNMASKED_PRO_WIRE_CAPS = Object.freeze({ toc: 1150, brief: 1900, impact: 1400, xref: 900, total: 5350 });

const SHA40_RE = /^[0-9a-f]{40}$/;
const CODE_EXT_RE = /\.(ts|tsx|js|mjs|cjs|py|go|rs|dart|java|kt|cs|cpp|cc|c|h|rb|php|swift|proto|yml|yaml)$/i;

export const OSS_QUERY_SPECS = Object.freeze({
  hono: Object.freeze({
    briefFile: 'src/hono-base.ts', impactFile: 'src/context.ts', xrefSymbol: 'HonoRequest', tocQuery: 'router',
    sourcePathspecs: ['*.ts', '*.tsx', '*.js', '*.mjs', '*.cjs'], excludePathspecs: [':!**/*.md', ':!**/*lock*'],
  }),
  fastapi: Object.freeze({
    briefFile: 'fastapi/routing.py', impactFile: 'fastapi/dependencies/utils.py', xrefSymbol: 'Dependant', tocQuery: 'dependencies',
    sourcePathspecs: ['*.py'], excludePathspecs: [':!docs/**', ':!**/*.md'],
  }),
  gin: Object.freeze({
    briefFile: 'gin.go', impactFile: 'context.go', xrefSymbol: 'HandlerFunc', tocQuery: 'gin',
    sourcePathspecs: ['*.go'], excludePathspecs: [':!docs/**', ':!**/*.md'],
  }),
  ripgrep: Object.freeze({
    briefFile: 'crates/core/search.rs', impactFile: 'crates/ignore/src/walk.rs', xrefSymbol: 'WalkBuilder', tocQuery: 'search',
    sourcePathspecs: ['*.rs'], excludePathspecs: [':!**/*.md'],
  }),
  'flutter-samples': Object.freeze({
    briefFile: 'compass_app/app/lib/routing/router.dart',
    impactFile: 'compass_app/app/lib/data/repositories/booking/booking_repository.dart',
    xrefSymbol: 'BookingRepository', tocQuery: 'booking',
    sourcePathspecs: ['*.dart'], excludePathspecs: [':!**/*.md'],
  }),
  'opentelemetry-demo': Object.freeze({
    briefFile: 'src/checkout/main.go', impactFile: 'src/cart/src/cartstore/ICartStore.cs',
    xrefSymbol: 'EmptyCart', tocQuery: 'checkout', sourcePathspecs: ['src/'],
    excludePathspecs: [':!**/generated/**', ':!**/genproto/**', ':!**/protos/**', ':!**/*.pb.*', ':!**/*.md', ':!**/*lock*', ':!**/*.json'],
  }),
  lobsters: Object.freeze({
    briefFile: 'app/controllers/stories_controller.rb', impactFile: 'app/models/vote.rb',
    xrefSymbol: 'Vote', tocQuery: 'stories',
    sourcePathspecs: ['*.rb'], excludePathspecs: [':!**/*.md'],
  }),
  koel: Object.freeze({
    briefFile: 'app/Services/Playlist/PlaylistService.php', impactFile: 'app/Models/Playlist.php',
    xrefSymbol: 'PlaylistService', tocQuery: 'playlist',
    sourcePathspecs: ['*.php'], excludePathspecs: [':!**/*.md'],
  }),
  icecubes: Object.freeze({
    briefFile: 'Packages/Env/Sources/Env/CurrentAccount.swift', impactFile: 'Packages/Env/Sources/Env/Router.swift',
    xrefSymbol: 'AppAccount', tocQuery: 'account',
    sourcePathspecs: ['*.swift'], excludePathspecs: [':!**/*.md'],
  }),
});

export function estimateTokens(bytes) {
  const safe = Math.max(0, Number(bytes) || 0);
  return { bpe46: safe === 0 ? 0 : Math.ceil(safe / BPE_BYTES_PER_TOKEN), coarse4: safe === 0 ? 0 : Math.ceil(safe / COARSE_BYTES_PER_TOKEN) };
}

export function median(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  const sorted = [...values].map(Number).sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return Number((sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
}

export function validateRepoSpecs(repos) {
  if (!Array.isArray(repos) || repos.length === 0) throw new Error('oss_repos.json must define a non-empty repos array.');
  for (const r of repos) {
    if (!r || typeof r.id !== 'string' || !SHA40_RE.test(String(r.sha || ''))) {
      throw new Error(`Invalid pinned repo entry or non-40-char SHA for "${r && r.id}".`);
    }
    const spec = OSS_QUERY_SPECS[r.id];
    if (!spec) throw new Error(`Missing query spec in oss_benchmark_queries.mjs for repo "${r.id}".`);
    const q = r.querySpec || {};
    for (const k of ['briefFile', 'impactFile', 'xrefSymbol', 'tocQuery']) {
      if (!q[k] || q[k] !== spec[k]) throw new Error(`Query spec mismatch on "${r.id}.${k}": json="${q[k]}" vs module="${spec[k]}".`);
    }
  }
  return repos.length;
}

function runGit(cwd, args) {
  return execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
    cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
}

export async function shallowClonePinnedRepo(repo, destDir) {
  await fsp.mkdir(destDir, { recursive: true });
  const t0 = performance.now();
  runGit(destDir, ['init', '-q']);
  runGit(destDir, ['fetch', '--depth', '1', '--filter=blob:none', repo.url, repo.sha]);
  runGit(destDir, ['checkout', '-q', 'FETCH_HEAD']);
  const cloneMs = Number((performance.now() - t0).toFixed(1));
  const allFiles = runGit(destDir, ['ls-files']).split(/\r?\n/).filter(Boolean);
  return { cloneMs, totalFiles: allFiles.length, codeFiles: allFiles.filter((f) => CODE_EXT_RE.test(f)).length };
}

export async function measureRawGitGrepBaseline(repoDir, spec) {
  await Promise.all([fsp.access(path.join(repoDir, spec.briefFile)), fsp.access(path.join(repoDir, spec.impactFile))]);
  const pathspecs = [...(spec.sourcePathspecs || []), ...(spec.excludePathspecs || [])];
  const t0 = performance.now();
  let grepOut = '';
  try {
    grepOut = runGit(repoDir, ['grep', '-n', '-F', '--', spec.xrefSymbol, '--', ...pathspecs]);
  } catch (err) {
    if (err && Number(err.status) === 1) grepOut = '';
    else throw err;
  }
  const rawGrepMs = Number((performance.now() - t0).toFixed(2));
  const rawGrepOutputBytes = Buffer.byteLength(grepOut, 'utf8');
  const matchedSet = new Set();
  for (const line of grepOut.split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (colon > 0) matchedSet.add(line.slice(0, colon));
  }
  const matchedFiles = [...matchedSet].sort();
  const uniqueReadFiles = [...new Set([...matchedFiles, spec.briefFile, spec.impactFile])].sort();
  let rawMatchedFilesBytes = 0, rawUniqueFilesBytes = 0;
  for (const rel of uniqueReadFiles) {
    const size = (await fsp.readFile(path.join(repoDir, rel))).byteLength;
    rawUniqueFilesBytes += size;
    if (matchedSet.has(rel)) rawMatchedFilesBytes += size;
  }
  const rawTotalBytes = rawGrepOutputBytes + rawUniqueFilesBytes;
  const tok = estimateTokens(rawTotalBytes);
  return {
    rawGrepMs, rawGrepOutputBytes, rawMatchedFilesCount: matchedFiles.length, rawMatchedFilesBytes,
    rawUniqueFilesReadCount: uniqueReadFiles.length, rawUniqueFilesBytes, rawTotalBytes,
    rawTokensBpe46: tok.bpe46, rawTokensDiv4: tok.coarse4,
  };
}
