# Matlock Security Policy

**Version 1.0** · Effective: October 18, 2026 · **English** (legally binding)  
**Publisher:** Matlock by Dutch P2P (State of Illinois, USA)  
**Security Contact:** dutch@dutchp2p.com (`[SECURITY]`) · RFC 9116: https://matlock.dutchp2p.com/.well-known/security.txt

**Languages:** **English (binding)** · [العربية](https://matlock.dutchp2p.com/ar/security) · [Deutsch](https://matlock.dutchp2p.com/de/security) · [Español](https://matlock.dutchp2p.com/es/security) · [Français](https://matlock.dutchp2p.com/fr/security) · [日本語](https://matlock.dutchp2p.com/ja/security) · [한국어](https://matlock.dutchp2p.com/ko/security) · [Português](https://matlock.dutchp2p.com/pt/security) · [中文](https://matlock.dutchp2p.com/zh/security)

The English version of this Security Policy is legally binding. Translated documents and localized web pages are provided for convenience.

**Official Web Edition:** [Security Policy](https://matlock.dutchp2p.com/en/security) · [Privacy Policy](https://matlock.dutchp2p.com/en/privacy) · [EULA](https://matlock.dutchp2p.com/en/eula) · [Terms of Sale](https://matlock.dutchp2p.com/en/terms)

---

## 1. Local-First Execution, Network Boundary & Standards Scope

> **We never see your code.** Scans, builds, tests, and Browser WebAssembly (`WASM`) audits execute 100% on your own machine or in local browser memory with zero source-code uploads.

- **Zero Open Listening Ports (`stdio` Only):** The native desktop app (Windows, Linux, GoogleBook) and display-free `matlock-mcp` binary (Linux `x64`, Windows `x64`, macOS `arm64`) never start a `localhost` HTTP server, never open WebSockets, and expose all `12` V2 MCP tools (`27+` silent legacy aliases) exclusively over local `stdio` pipes (`netstat -ano` shows zero listening sockets).
- **Strict Air-Gap Control (`MATLOCK_OFFLINE=1`):** Setting `MATLOCK_OFFLINE=1` blocks all outbound network traffic across desktop and headless runtimes, including license lease refreshes, update checks, Living Intelligence Pack fetches, and optional diagnostics. For full data-flow disclosures and retention periods, see the [Privacy Policy](https://matlock.dutchp2p.com/en/privacy).
- **Read-Only by Default & Zero Git Hooks:** Scanning (`matlock scan` and Browser `WASM`) only reads your workspace and never installs `.git/hooks` or blocks local `git commit` checkpoints. Opt-in **Apply Safe Fixes** (`matlock fix --safe --verify`) runs strictly when explicitly triggered, excludes Safeguarded tests, retains a local undo backup outside your repository, and reverts regressions automatically.
- **Standards Attribution & Non-Attestation Scope:** Matlock evaluates technical codebase and pipeline controls against **MITRE CWE**, **CISA SSDF (`NIST SP 800-218`)**, **IEEE Std 1003.1 POSIX**, automated **Pre-CI** integrity gates, and **AICPA SOC 2 Trust Services Criteria (`CC6`/`CC7`/`CC8`/`C1`/`PI1`)** technical controls (reporting deterministic **Resolution Progress** scores). Matlock does not guarantee defect-free software, issue formal third-party attestation reports, or provide certifications from an independent licensed CPA firm.

## 2. Process Containment, Human Approval & Loopback Verification

- **Isolated Process Trees & Zero Privilege Elevation:** Actions, Sequences, custom tests, and commands run under your standard OS user account (never requesting `sudo` or Windows UAC) inside isolated OS process groups with `stdin` closed (`<nul` / `/dev/null`), exclusive single-run FIFO locking, bounded output memory, and direct unlinking of temporary run logs. Clicking **Stop**, hitting a timeout, or closing Matlock terminates the entire child process tree cleanly (`CWE-775`). Optional **Cold Box** verification stages clean workspace files in an isolated temporary directory with clean CI defaults and verifies zero leaked handles or child processes before cleanup.
- **Up-Front Human Approval for AI Commands:** Any Desktop Action created or modified over local `stdio` MCP is marked `"Ask me before this runs"` automatically. Before execution begins, Matlock pauses once with a native **[Approve & Run] / [Deny Action]** prompt (Deny focused by default, Enter never approves, single-run cryptographically bound approval token tied to the local installation seal and command fingerprint).
- **Safe Paths & Fail-Closed Loopback Boundary Probes:** Matlock refuses symlinks and path-traversal attempts outside authorized directories. Active local boundary verification defaults strictly to loopback addresses (`127.0.0.0/8`, `::1`) and read-only HTTP verbs (`GET`, `HEAD`, `OPTIONS`) with zero request bodies, zero redirects, zero credential or cookie forwarding, DNS `A`/`AAAA` resolution with IP pinning (preventing DNS rebinding), and unconditional blocking of cloud metadata endpoints (`169.254.169.254`, `169.254.170.2`, `100.100.100.200`, `fd00:ec2::254`, `metadata.google.internal`) and container host gateways (`host.docker.internal`, `gateway.docker.internal`, `host.containers.internal`). In-repository probe configs are never trusted; non-loopback read-only sandbox hosts require explicit out-of-repo human opt-in and are blocked when `MATLOCK_OFFLINE=1`.

## 3. Anti-Tamper Safeguard, Test Integrity & OWASP MCP Alignment

- **Compiled Checks & Out-of-Repo Sealed State:** Built-in checks across all supported languages and Cross-OS Pre-CI are compiled directly into the native binary and ignore inline `// ignore` or `/* nolint */` comments. Ignores, human-only time-bounded advisory waivers, custom checks, Actions, Sequences, Alerts, and security switches are stored atomically in private local OS user-profile directories outside your repository (never inside the git repo where an agent operates) and protected by device-bound cryptographic integrity seals. Unsealed edits or injected items are quarantined, fail closed (`MCP` off, `Safeguard` on, `Restore` off), and require explicit human review (`0` agent self-exemptions).
- **Test Integrity, Safeguard Rollback & Passphrase-Sealed Sync:** Verified passing tests qualify for Safeguard protection against a sealed baseline and rolling out-of-repo snapshot vault. On Desktop, removed, skipped, or weakened tests record persistent review findings until resolved by a human (optional Restore and optional Auto-revert are off by default); in `--headless` agent mode, tampered verified Safeguarded tests roll back automatically from the local snapshot vault (saving a local undo copy) and halt the run. Optional Desktop Pro **Sync across my computers** writes passphrase-authenticated integrity files (removed-test decisions, digests, and counts only — zero source or test text, zero network calls by Matlock).
- **Honest Threat-Model Limit:** Same-user OS processes have OS permission to write files inside your user profile. Local seals detect, quarantine, and refuse tampered state before execution rather than physically blocking another process running as your OS user. Sync files are authenticated rather than encrypted (keep the sync folder private and do not lose your passphrase).
- **OWASP MCP / Agentic Top 10 (`ASI01–ASI10`) Alignment:** Byte-locked `12`-tool V2 MCP schema (`ASI02`), refusal of untrusted in-repo overrides (`ASI01`), fail-closed loopback boundary checks (`ASI05`), device-bound Safeguard seals and human approval gates (`ASI06`, `ASI09`), fail-open zero-download local LSP enrichment with scrubbed child environments stripping developer/cloud secrets (`ASI03`, `ASI04`, `ASI10`), and bounded execution with loop breakers and `MATLOCK_OFFLINE=1` (`ASI07`, `ASI08`).

## 4. Release Integrity, Supply Chain & Offline License Security

- **Verifiable Binaries, SLSA Provenance & CycloneDX SBOM:** Official releases ship with published `SHA256SUMS` manifests, Microsoft Store signed MSIX (`9P5VNWVWLM4N`), cryptographically signed GitHub SLSA build provenance (`gh attestation verify <binary> --repo Dutchp2p/matlock-public`), and a deterministic **CycloneDX** SBOM (`sbom.cdx.json`) verifying zero `GPL`/`LGPL`/`AGPL` copyleft dependencies and zero third-party telemetry packages. Linux/GoogleBook updates verify HTTPS origin, byte size, checksum, and release signature before atomic replacement.
- **Signed Living Intelligence Packs & Static Fork-PR Isolation:** Optional advisory/EOL packs (`intel_pack.v1` / `intel_pack.browser.v1`) use a dedicated Ed25519 signing key isolated from license and release keys, verified fail-closed via a multi-key keyring with monotonic anti-rollback (`pack_seq`). Tampered or rolled-back packs quarantine cleanly (`matlock doctor --repair`). Advisory waivers require human Desktop approval with mandatory expiry. In CI/CD, PR diff inspection runs 100% statically without executing untrusted fork build scripts (`CWE-829` / `CWE-94`), and oversized lockfiles hitting memory safety caps emit explicit `LOCKFILE_TRUNCATED_BY_CAP` partial-coverage diagnostics instead of silently passing.
- **Asymmetric Offline License Verification & Edge Hardening:** Paid licenses use server-signed asymmetric signatures; client binaries ship only the public verification key and verify licenses locally within a 30-day offline seat lease against one-way workstation identifiers, clock rollback checks, and the compiled revocation list (failing cleanly to Free on error or expiry). Current pricing, license terms, and workstation seat allowances are published at [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and [Terms of Sale](https://matlock.dutchp2p.com/en/terms). Our edge service enforces `HSTS`, strict `CSP`, `X-Content-Type-Options: nosniff`, zero request-body logging, cryptographic webhook/settlement replay verification, and isolated scrubbed diagnostics.

## 5. Coordinated Vulnerability Disclosure (RFC 9116) & Supported Versions

If you discover a security vulnerability in Matlock or `https://matlock.dutchp2p.com`, please report it privately rather than opening a public issue:

- **Private Channels:** Email **`dutch@dutchp2p.com`** with `[SECURITY]` in the subject line, or submit a private report via [GitHub Security Advisories](https://github.com/Dutchp2p/matlock-public/security/advisories/new) (listed in [`/.well-known/security.txt`](https://matlock.dutchp2p.com/.well-known/security.txt)). Include affected version, OS, reproduction steps, and impact. For general questions or non-security bugs, use [https://matlock.dutchp2p.com/en/contact/](https://matlock.dutchp2p.com/en/contact/).

| Milestone | Target Response Window |
| :--- | :--- |
| Initial acknowledgement | Within 3 business days (72 hours target) |
| Triage & severity assessment | Within 10 business days |
| Patch for confirmed Critical / High issues | Within 30 days |
| Patch for confirmed Medium / Low issues | Within 90 days |

| Version | Security Updates |
| :--- | :--- |
| `1.0.x` (current release) | Supported |
| Pre-release / modified builds | Not supported — update to `1.0.x` |

- **Good-Faith Safe Harbor:** We will not pursue legal action against good-faith researchers who test only their own devices, avoid accessing other users' data or disrupting availability (no DoS or spam), and allow reasonable remediation time prior to public disclosure. Bypassing license gates on a local binary is a license breach under the [EULA](https://matlock.dutchp2p.com/en/eula), not an eligible vulnerability. Use of Matlock is governed by the [EULA](https://matlock.dutchp2p.com/en/eula), [Terms of Sale](https://matlock.dutchp2p.com/en/terms), and [Privacy Policy](https://matlock.dutchp2p.com/en/privacy).

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com
