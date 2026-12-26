# Matlock DevTools End User License Agreement (EULA)

**Version 1.0** · Effective: October 18, 2026 · **English** (legally binding)  
**Licensor:** Matlock by Dutch P2P (State of Illinois, USA; "we", "us")  
**Contact:** dutch@dutchp2p.com · https://matlock.dutchp2p.com · Statutory German Impressum (§ 5 DDG): https://matlock.dutchp2p.com/de/impressum

**Languages:** **English (binding)** · [العربية](https://matlock.dutchp2p.com/ar/eula) · [Deutsch](https://matlock.dutchp2p.com/de/eula) · [Español](https://matlock.dutchp2p.com/es/eula) · [Français](https://matlock.dutchp2p.com/fr/eula) · [日本語](https://matlock.dutchp2p.com/ja/eula) · [한국어](https://matlock.dutchp2p.com/ko/eula) · [Português](https://matlock.dutchp2p.com/pt/eula) · [中文](https://matlock.dutchp2p.com/zh/eula)

The English version of this agreement is legally binding. Translated documents and localized web pages are provided for convenience.

**Official Web Edition:** [EULA](https://matlock.dutchp2p.com/en/eula) · [Terms of Sale](https://matlock.dutchp2p.com/en/terms) · [Pricing](https://matlock.dutchp2p.com/en/pricing) · [Contact](https://matlock.dutchp2p.com/en/contact/)

---

## 1. Agreement, Software Scope & Eligibility (Age 16+)

This agreement governs your use of the native **Matlock DevTools** desktop application (Windows, Linux, and GoogleBook), the opt-in Local Browser UI (`matlock ui`, bound strictly to local loopback `127.0.0.1`), the display-free `matlock-mcp` local `stdio` MCP runtime (Linux `x64`/`arm64`, Windows `x64`, and macOS `arm64`), the client-side **Free Local Browser Scan** ([https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit)), and their updates and documentation (together, the "Software").

You accept this agreement by checking the consent box and clicking **I agree** on first launch of the desktop app, or by installing, accessing, or using any part of the Software. By accepting, you represent and warrant that:

1. You are **at least 16 years of age** (or the age of legal majority in your jurisdiction);
2. You comply with applicable US and international export control and sanctions laws (Section 9); and
3. You are authorized to inspect the local project folders and run the local commands or scripts you select.

If you do not agree or do not meet these requirements, click **Decline & Exit** (or close the web page) and do not use the Software. For Microsoft Store builds, Microsoft's standard store terms apply between you and Microsoft; this agreement governs between you and Dutch P2P.

## 2. License Grant

- **Free Diagnostic Tier:** You may install and use the free features of the Software (desktop Free Diagnostic Tier, opt-in Local Browser UI `matlock ui`, CLI free mode, and client-side Free Local Browser Scan with provisional scores) on any number of computers for personal or commercial development at no cost and with no time limit.
- **Matlock Pro (Workstation License):** Upon purchasing a paid Matlock Pro license under the [Terms of Sale](https://matlock.dutchp2p.com/en/terms), we grant you a personal, non-exclusive, non-transferable, revocable license to use Matlock Pro features on supported desktop and headless workstation environments (native desktop UI on Windows, Linux `x64`/`arm64`, and GoogleBook, plus opt-in `matlock ui` Local Browser UI and display-free `matlock-mcp` across Linux `x64`/`arm64`, Windows `x64`, GoogleBook, and macOS `arm64`; mobile and browser OS platforms are excluded; there is no web account sign-in or hosted browser Pro tier). Current pricing, license term length, concurrent workstation seat allowance, and self-service device move limits are defined on [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and confirmed at checkout prior to payment. A paid license includes maintenance updates for Version 1 during its active term and does not obligate Dutch P2P to provide separate future add-ons or major architectural extensions without charge.
- **Autonomous Headless Agents (`matlock-mcp`):** Display-free headless invocations unlock with either an active Workstation Pro key (`MATLOCK_LICENSE_KEY`) or a prepaid unbound headless gas key (`MATLOCK_GAS_KEY`) as specified in [Terms of Sale](https://matlock.dutchp2p.com/en/terms), [https://matlock.dutchp2p.com/en/agents](https://matlock.dutchp2p.com/en/agents), and [https://matlock.dutchp2p.com/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md). Keep keys private. Programmatic invocations and settlement transactions executed by an autonomous agent bind the host operator upon finality.

## 3. License Restrictions

You may not, and may not assist anyone else to:

1. Share, sell, rent, lend, or publish your license key or Activation Token, use another party's key, or exceed the concurrent workstation seat allowance published at [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing);
2. Bypass, disable, or tamper with license verification, device binding, clock rollback checks, Safeguard seals, Test Integrity seals, or feature gates (including rolling back system clocks, copying signed license files to unauthorized machines, patching binaries or in-browser scan modules, or creating key generators);
3. Reverse engineer, decompile, disassemble, or extract compiled built-in verification rules from native binaries or in-browser scan modules, except to the narrow extent mandatory applicable law expressly permits despite this restriction;
4. Redistribute the Software, installers, binaries, or in-browser scan bundles, or offer the Software as a hosted, cloud, or multi-tenant service;
5. Remove or alter copyright, trademark, or license notices; or
6. Use the Software in violation of applicable law or without authorization on the target codebase or system.

## 4. Your Code, Local Commands & Open-Source Components

- **Read-Only Default, Opt-In Safe Fixes & Safeguard Rollback:** Scanning only reads your project by default (`0` source files formatted, moved, or deleted; zero `.git/hooks` installed). Opt-in **Apply Safe Fixes** (`Preview Diff` -> `Apply Safe Fixes`, `matlock fix --safe --verify`, or `seq_safe_fix_tier1`) runs only when explicitly triggered, skips Safeguarded tests, retains a local undo copy, and reverts regressions automatically. On Desktop, optional **Restore** and optional **Auto-revert tampered Safeguarded tests on runs** are off by default and require human enablement; in headless AI agent mode (`--headless` or `check --auto-revert`), Matlock automatically restores tampered verified Safeguarded tests from your local snapshot vault (saving a local undo copy) and halts the tampered run.
- **Commands & Scripts You Run:** Actions, Walk-Away Sequences, Routines, verification runs, custom test scripts, Local Browser UI (`matlock ui`) commands, and local Alert notifications execute on your computer under your standard OS user permissions without privilege elevation. You are solely responsible for all commands, scripts, backups, timers, and alert destinations you run or approve.
- **Your Ownership & Permissive Runtime (`0` GPL):** You retain 100% ownership of your source code, custom checks, configurations, and outputs; we claim zero rights over your projects. Matlock DevTools links exclusively permissive open-source runtime components (`Flutter` and `Dart` SDK components under the 3-Clause BSD License, with zero `GPL`, `LGPL`, or `AGPL` copyleft dependencies).

## 5. Updates & Expiry

- **Updates:** Free maintenance updates ship through the Microsoft Store (Windows) or verified HTTPS checksum and signature checks (Linux and GoogleBook), preserving local settings and valid licenses.
- **Expiry & Revocation:** Paid licenses never auto-renew. Upon expiry (`0` post-expiry extension days), the Software returns calmly to the Free Diagnostic Tier without deleting local projects, settings, actions, history, or custom tests. Commercial purchase, renewal stacking, device moves, refunds, and revocation for chargebacks or breach are governed by the [Terms of Sale](https://matlock.dutchp2p.com/en/terms).

## 6. Privacy & Security

Your source code never leaves your computer by default (`0` bytes uploaded). Data handling, optional scrubbed diagnostics, retention schedules, cookies, and privacy rights are governed by the [Privacy Policy](https://matlock.dutchp2p.com/en/privacy); security architecture, containment, and vulnerability disclosure are set out in the [Security Policy](https://matlock.dutchp2p.com/en/security), both incorporated by reference.

## 7. Disclaimer of Warranties ("AS IS") & High-Risk Systems Exclusion

THE SOFTWARE IS PROVIDED "AS IS" AND "AS AVAILABLE", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, QUIET ENJOYMENT, AND NON-INFRINGEMENT.

Matlock DevTools is a deterministic static analysis and developer workflow aid that evaluates technical codebase and pipeline controls against published industry specifications (MITRE CWE, CISA SSDF, IEEE Std 1003.1 POSIX, automated Pre-CI integrity gates, AICPA SOC 2 Trust Services Criteria, NIST SP 800-171 / 800-53, ISO/IEC 27001 Annex A, and non-scoring Post-Quantum Cryptography (NIST FIPS 203, FIPS 204, and FIPS 205) technical inventory checks with optional CycloneDX 1.6 CBOM export). Passing a scan, exporting a CBOM, or achieving a `100.0 / 100.0` **Resolution Progress** score indicates only that active technical checks detected zero matching patterns; Matlock does not guarantee defect-free software, does not provide formal FIPS validation or cryptographic certification, and does not issue formal third-party attestation reports or certifications from an independent licensed CPA firm, C3PAO, FedRAMP 3PAO, or accredited ISO certification body.

- **Living Intelligence Packs & Opt-In CI Posting:** Signed advisory and end-of-life (`EOL`) metadata packs (`intel_pack.v1` / `intel_pack.browser.v1`) reflect public advisories (`OSV`, `GHSA`, `CISA KEV`) and vendor lifecycle schedules provided "AS IS" without warranty of completeness. Time-bounded human-only waivers and opt-in CI pull-request summary posting (`--post-pr-comment`) remain solely under operator responsibility.
- **High-Risk Systems Exclusion:** The Software is not fault-tolerant and is not certified for fail-safe operation in hazardous environments (including nuclear facilities, aircraft navigation or communications, air traffic control, direct life-support or medical devices, autonomous vehicles, or weapons systems) where failure could directly cause death, personal injury, or severe physical or environmental damage.

## 8. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, CODE, DATA, GOODWILL, OR BUSINESS INTERRUPTION, ARISING OUT OF OR RELATED TO THE SOFTWARE OR THIS AGREEMENT, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, OUR TOTAL AGGREGATE LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THE SOFTWARE OR THIS AGREEMENT SHALL NOT EXCEED THE FEES ACTUALLY PAID FOR YOUR LICENSE DURING THE TWELVE (12) MONTHS PRECEDING THE CLAIM (OR `$0.00 USD` FOR FREE DIAGNOSTIC TIER USERS).

**Mandatory Statutory Carve-Outs:** Nothing in this agreement excludes or limits liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, wilful misconduct, gross negligence, or any non-waivable statutory consumer right under applicable mandatory law.

## 9. Term, Termination & Export Controls (EAR / OFAC)

- **Term & Termination:** This agreement remains in effect until terminated. It terminates automatically if you breach Section 3, or anytime you uninstall the Software and delete its local configuration and browser storage. Sections 3, 4, 7, 8, 9, and 10 survive termination.
- **Export Controls:** You represent and warrant that you are not located in, ordinarily resident in, or acting for an embargoed country or territory, and are not listed on any US restricted party list (including OFAC `SDN` and BIS Denied Persons / Entity Lists under `15 C.F.R. Parts 730–774`), and agree not to export or transfer the Software in violation of applicable export laws.

## 10. Governing Law, CISG Exclusion & Entire Agreement

This agreement is governed by the laws of the State of Illinois, USA, excluding its conflict-of-law rules and **expressly excluding the UN Convention on Contracts for the International Sale of Goods (`CISG`)**, with exclusive venue in competent state or federal courts in the State of Illinois, USA, except where mandatory local consumer protection laws grant access to your local courts.

We may update this agreement for future versions (presented for acceptance); updates do not shorten an already active paid term. Together with the [Terms of Sale](https://matlock.dutchp2p.com/en/terms), [Privacy Policy](https://matlock.dutchp2p.com/en/privacy), and [Security Policy](https://matlock.dutchp2p.com/en/security), this constitutes the entire agreement regarding the Software. If any provision is unenforceable, the remainder stays in force. We may assign this agreement in a merger, acquisition, or asset transfer while preserving your license rights.

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com
