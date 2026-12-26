# Matlock DevTools Privacy Policy

**Version 1.0** · Effective: October 18, 2026 · **English** (legally binding)  
**Controller:** Matlock by Dutch P2P (State of Illinois, USA; "we", "us")  
**Contact:** dutch@dutchp2p.com · https://matlock.dutchp2p.com · Statutory German Impressum (§ 5 DDG): https://matlock.dutchp2p.com/de/impressum

**Languages:** **English (binding)** · [العربية](https://matlock.dutchp2p.com/ar/privacy) · [Deutsch](https://matlock.dutchp2p.com/de/privacy) · [Español](https://matlock.dutchp2p.com/es/privacy) · [Français](https://matlock.dutchp2p.com/fr/privacy) · [日本語](https://matlock.dutchp2p.com/ja/privacy) · [한국어](https://matlock.dutchp2p.com/ko/privacy) · [Português](https://matlock.dutchp2p.com/pt/privacy) · [中文](https://matlock.dutchp2p.com/zh/privacy)

The English version of this Privacy Policy is legally binding. Translated documents and localized web pages are provided for convenience.

**Official Web Edition:** [Privacy Policy](https://matlock.dutchp2p.com/en/privacy) · [Security Policy](https://matlock.dutchp2p.com/en/security) · [Terms of Sale](https://matlock.dutchp2p.com/en/terms) · [Contact](https://matlock.dutchp2p.com/en/contact/)

---

## 1. Data Controller & Scope

> **Your source code never leaves your computer.** All desktop scans, headless checks, opt-in Local Browser UI (`matlock ui`) sessions, Free Local Browser Scans (in local browser memory), and technical compliance pre-checks run locally (`0` source uploads, `0` required accounts, `0` ad trackers, and `0`-second persistent email or card storage at Dutch P2P).

The data controller is **Matlock by Dutch P2P** (State of Illinois, USA; `dutch@dutchp2p.com`; German `§ 5 DDG` Impressum: [https://matlock.dutchp2p.com/de/impressum](https://matlock.dutchp2p.com/de/impressum)). An EU/UK representative is not required under `GDPR Art. 27(2)(a)` / `UK GDPR Art. 27(2)(a)` (occasional minimal technical processing, no special-category data, no stored customer contact lists).

This policy covers the Matlock DevTools desktop app (Windows, Linux, GoogleBook), opt-in Local Browser UI (`matlock ui` bound strictly to `127.0.0.1` loopback with `0` uploads), display-free `matlock-mcp` (Linux `x64`/`arm64`, Windows `x64`, macOS `arm64`), [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com) (including `#wasm-instant-audit`, `/<lang>/search`, Ask Matlock `/api/ask`, and `/en/agents`), our license service, and email support. For commercial pricing and license terms, see [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and [Terms of Sale](https://matlock.dutchp2p.com/en/terms).

## 2. What We Never Collect

Neither the desktop app, opt-in `matlock ui`, `matlock-mcp`, nor the Free Local Browser Scan ever sends us:

- your source code, file contents, lockfiles, dependency lists, package manifests, or snippets *(except a single secret-scrubbed line and base file name only if you explicitly tick false positive and click **Send & Ignore**; Section 3)*;
- folder names, project paths, git branches, or repository URLs *(optional public GitHub URL scans in the Free Local Browser Scan fetch directly between your browser and GitHub via `api.github.com` / `raw.githubusercontent.com` in local browser memory with `0` bytes routed through Dutch P2P)*;
- scan results, **Resolution Progress** scores, dependency graphs, findings, test snapshots, removed-test records, value history, saved actions, sequences, alerts, or settings;
- keystrokes, screenshots, clipboard contents, advertising IDs, hardware serial numbers, or geographic location; or
- your name, card number, wallet address, or checkout email address in any persistent Dutch P2P order or license database.

## 3. Data We Process, Legal Bases (GDPR) & Retention

Data leaves your machine only when you or your configured headless runtime initiates an explicit action. Setting `MATLOCK_OFFLINE=1` blocks all outbound requests from the desktop app, `matlock ui`, and `matlock-mcp`.

| Event | Data Processed | Purpose | Legal Basis (GDPR) | Retention |
| :--- | :--- | :--- | :--- | :--- |
| **Purchasing Matlock Pro** (see `/en/pricing` & [Terms of Sale](https://matlock.dutchp2p.com/en/terms)) | Dutch P2P stores only a Zero-PII hashed order record: one-way cryptographic hash of the 24-character key (never the plaintext key), amount, currency, status, delivery state, and 2-letter language code. **Polar Software, Inc. (`polar.sh`)** processes card payments, receipts, and VAT/GST/sales tax as Merchant of Record under Polar's privacy notice. Any optional receipt email entered on direct stablecoin checkout is read once in server memory solely to send one license email from `matlock@dutchp2p.com` via Cloudflare Email Sending (zero marketing emails ever). | Fulfill license key and unlisted `/receipt/<id>` receipt; process MoR taxes/billing; prevent fraud; tax accounting. | Contract (`Art. 6(1)(b)`); legal obligation (`Art. 6(1)(c)`). | Email, card data & plaintext key at Dutch P2P: **0 seconds** (never stored). Hashed order record: **License term + 7 years**. Polar retains MoR tax records per statutory law. |
| **Activating, renewing, or moving a seat** (desktop app or `matlock-mcp` only; never the browser) | 24-character key over HTTPS, OS tag (`windows`, `linux`, `linux_googlebook`, `macos`), one-way cryptographic OS machine-ID hash, anonymous License ID, timestamp (refreshed periodically within the 30-day offline lease). Unbound `MATLOCK_GAS_KEY` allowances store zero device identifiers; anti-abuse rate limits store only short-lived one-way network hashes (`0` raw IPs). | Enforce active workstation seat and device-move allowances published on `/en/pricing`. | Contract (`Art. 6(1)(b)`). | Seat bindings: **License term + 12 months**; move audit markers: **24 months**; expired headless gas records swept `> 30 days` after expiry; rate-limit hashes `24 hours`–`180 days`. |
| **Free Local Browser Scan (`#wasm-instant-audit`)** | Zero source code or file paths leave your browser. Real folder or public GitHub scans with findings run in local browser memory and send only an anonymous aggregate count (`mode`, integer `issues_found`, 2-letter `locale`, coarse country, normalized referrer category; sample previews send `0` bytes), plus at most `2` zero-PII error codes per session if the browser scan or checkout fails. | Display aggregate caught-issues counter and detect infrastructure faults. | Legitimate interest (`Art. 6(1)(f)`). | Daily aggregate counters: up to **180 days** (`0` raw IPs or cookies stored). |
| **Ask Matlock (`/api/ask`)** | Wave 0 Hybrid Silent Secret Shield scrubs pasted keys, tokens, passwords, and secrets in browser RAM and again in edge RAM before retrieval or Cloudflare Workers AI ephemeral inference, skips repeat-question edge caching on any scrubbed turn, and runs with zero logpush/tail consumers. Stores only daily-salted one-way rate-limit hashes and counts-only `<locale>:<bucket>` miss tallies (`0` stored prompts, replies, or raw IPs). Optional Pro Manual Navigator unlock checks your 24-character key read-only and sets a 2-hour `HttpOnly` `mlk_ask_pro` cookie. | Answer product and Owner's Manual questions and prevent automated abuse. | Legitimate interest (`Art. 6(1)(f)`); contract (`Art. 6(1)(b)`) for optional Pro Manual unlock. | Raw prompts & replies: **0 seconds** (ephemeral RAM only; non-sensitive repeat public answers cached up to `24 hours`). Rate-limit hashes & counts-only tallies: **14 days**. |
| **Website Search (`/<lang>/search`)** | `100%` client-side search in local browser RAM using a lazy-loaded public static index (`site_index_<lang>.json`) with client-side URL-bar secret scrubbing (`0` search queries uploaded to Dutch P2P). | Search localized docs and Owner's Manual offline in your browser. | Functional client-side feature (no personal data transmitted). | **0 seconds** on Dutch P2P servers. |
| **Optional diagnostics, ignore tallies & agent issue reports** | **Desktop GUI & interactive CLI:** unchecked / OFF by default. **Unsealed `--headless` agent/CI & `npx`/`uvx` bootstrap:** zero-PII fault reporting defaults ON unless disabled via `matlock-mcp telemetry disable`, `MATLOCK_DIAGNOSTICS=0`, `MATLOCK_NO_TELEMETRY=1`, or `MATLOCK_OFFLINE=1`. Scrubs paths, usernames, emails, IPs, and secrets locally before sending crash groups, counts-only built-in check ignore tallies, or `matlock_help(action: "report_issue")` (`<= 2`/session) non-code reports. | Fix crashes, bootstrap/checksum failures, noisy built-in checks, and MCP tool defects. | Consent (`Art. 6(1)(a)`) on Desktop (covers active MCP agent diagnostics while enabled); legitimate interest (`Art. 6(1)(f)`) in unsealed headless mode unless disabled. | **180 days** (daily `13:00 UTC` sweep in isolated diagnostics store). |
| **Web support form (`/en/contact/`) & desktop feedback** | Category, scrubbed message text (`<= 4,000` chars), optional user-attached scrubbed Ask Matlock chat snippet (`<= 2,400` chars if checked), and an optional **reply contact** on `/en/contact/` (`<= 160` chars: leave blank to submit anonymously; required only when requesting billing/license follow-up). | Read and reply to questions, bug reports, and billing inquiries. | Consent (`Art. 6(1)(a)`). | **180 days** (daily counts-only digest omits contact text). |
| **Opt-in false-positive calibration** (unchecked by default; **Ignore Only** sends `0` bytes) | Check identifier, base file name only (no folder path), line number, that single locally secret-scrubbed line, language, optional note, app version, and OS. | Eliminate scanner false positives in updates. | Consent (`Art. 6(1)(a)`). | **180 days**. |
| **Update checks** | App version and OS over HTTPS (Linux/GoogleBook); Windows Store builds update directly through Microsoft under Microsoft's privacy statement. | Check for newer signed releases. | Legitimate interest (`Art. 6(1)(f)`). | Not stored by us. |
| **Living Intelligence Packs (`/api/v1/intel/*`)** | One-way public HTTPS fetch of Ed25519-signed CVE/EOL metadata packs (`0` code, lockfiles, dependency lists, or PII sent; air-gapped `--intel-file` supported; blocked under `MATLOCK_OFFLINE=1`). | Keep local vulnerability and EOL checks current. | Legitimate interest (`Art. 6(1)(f)`). | Not stored by us (`0` server request logs). |
| **Opt-in CI PR comment posting (`--post-pr-comment`)** | Disabled by default. When enabled in your CI workflow with your own token, posts only a concise scrubbed PR summary (`0` source code) directly to your configured Git forge. | Show PR verification summary inside your repository. | Operator-initiated direct call (zero data reaches Dutch P2P). | Stored only in your Git forge. |
| **Direct support email (`dutch@dutchp2p.com`)** | Your email address and message content. | Answer support, licensing, or privacy requests. | Contract (`Art. 6(1)(b)`) or legitimate interest (`Art. 6(1)(f)`). | Until resolved, then up to **2 years**. |

- **Diagnostics Scrubbing & Local Alerts:** Scrubbing rewrites personal tokens in place (`[scrubbed]`) without deleting counted error groups; manual operator cleanup records only a zero-content timestamp and count, and daily operator summaries carry aggregate counts only. Outbound SMTP alerts and notification scripts execute directly from your computer. Dutch P2P never relays, intercepts, or sees your alerts or credentials.

## 4. Data That Stays on Your Device

All settings, 5-scope ignores, custom checks, saved actions, sequences, alerts, offline Pro licenses, value history, execution topology caches, cached signed Living Intelligence Packs, Watchtower alert state, human-only advisory waivers, and Safeguard test snapshots (size-bounded; archived snapshots expire locally **90 days** after acceptance) stay strictly in private local OS user-profile storage outside your repository. Opt-in `matlock ui` Local Browser UI binds strictly to `127.0.0.1` loopback on your device with a one-time bootstrap nonce and zero uploads.

Scanning only reads your project by default. Opt-in **Apply Safe Fixes** (`matlock fix --safe --verify`), optional Desktop **Restore**, and headless Safeguard rollback write strictly locally with out-of-repo undo copies (`0` uploads). Optional Desktop Pro **Sync across my computers** writes passphrase-sealed integrity files (decisions, digests, and counts only, never source or test text) solely into a folder you pick with zero network traffic from Matlock. Active local boundary checks default strictly to loopback (`127.0.0.0/8`, `::1`) read-only requests with zero uploads to Dutch P2P. Temporary run logs are unlinked directly on rerun and exit. Remove local data anytime via Settings, deleting Matlock's local profile folder, or uninstalling.

## 5. How We Never Use Data

- We **do not sell** personal information and **do not share** it for cross-context behavioral advertising (`CCPA`/`CPRA`).
- We do not perform automated profiling or automated decision-making with legal or similarly significant effects.
- We **never** use customer data, diagnostics, or anything on your device or browser to train AI or machine-learning models.

## 6. Service Providers (Sub-Processors)

| Provider | Role | Data Handled |
| :--- | :--- | :--- |
| **Cloudflare, Inc.** (USA, global edge) | Website hosting, edge workers, Cloudflare Workers AI ephemeral inference for Ask Matlock (zero prompt/query retention), encrypted Zero-PII license storage, isolated diagnostics store, DDoS protection, support email routing, and one-time `matlock@dutchp2p.com` delivery (Cloudflare Email Sending). | Hashed order/device records, short-lived rate-limit hashes, 14-day counts-only Ask Matlock tallies (zero raw prompts/replies), scrubbed diagnostics/feedback (`180 days`), optional `/contact` `reply_contact`, `0`-second in-memory license email dispatch, and IPs in transit. |
| **Polar Software, Inc. (`polar.sh`)** | Merchant of Record for **Pay by Card** (processing, receipts, VAT/GST/sales tax). | Card and billing/tax details entered on Polar Checkout, plus non-personal 24-character token, language code, and EU waiver flag (`0` card/email records stored by Dutch P2P). |
| **Alchemy Insights, Inc.** | Read-only finalized transaction verification on Solana, Base, and Polygon when verifying a stablecoin transfer. | Public transaction signature or hash only (`0` buyer names, emails, or wallet records stored by us). |
| **Microsoft Corporation** | Windows distribution and updates via Microsoft Store (`9P5VNWVWLM4N`). | Handled under Microsoft's privacy statement; we see aggregate store analytics only. |
| **Google LLC (Google Workspace)** | Direct support inbox (`dutch@dutchp2p.com`). | Support email threads you choose to send (up to `2 years` after resolution). |

We disclose records only if required by valid legal process or to prevent payment fraud. In any merger or acquisition, existing data remains protected by this policy with prior public notice.

## 7. International Transfers & Breach Notification

Providers may process data in the United States and other countries. Transfers from the EEA, UK, or Switzerland rely on European Commission Standard Contractual Clauses (`SCCs`), the UK International Data Transfer Addendum, or an applicable adequacy framework. Security architecture details live in the [Security Policy](https://matlock.dutchp2p.com/en/security).

If a breach affecting personal data ever occurs, we will contain and assess it, notify competent supervisory authorities within **72 hours** where required by law, and post prominent notice on [https://matlock.dutchp2p.com](https://matlock.dutchp2p.com) and in release notes without undue delay.

## 8. Cookies & First-Party Browser Storage

[https://matlock.dutchp2p.com](https://matlock.dutchp2p.com) uses **zero analytics, advertising, or cross-site tracking cookies** and honors Global Privacy Control (`GPC`) signals by default (`ePrivacy Art. 5(3)` functional exemption):

- **Functional cookies:** `matlock_lang` (`SameSite=Lax`, 12 months, set only when you manually switch language), `matlock_preview` (`SameSite=Lax`, 24 hours, set only on `?preview=1`), and `mlk_ask_pro` (`HttpOnly; Secure; SameSite=Strict; Path=/api/ask`, 2 hours, set only if you explicitly unlock the Pro Manual Navigator in Ask Matlock).
- **First-party `sessionStorage`** (clears when tab closes): unpaid checkout 24-character token continuity slot, `mlk_live_bugs_v1` (60-second aggregate counter cache), `mlk_ref_src_v1` (coarse referrer category), and `mlk_ask_chat_v1` (30-minute secret-scrubbed tab-scoped Ask Matlock chat state). `/<lang>/search` runs 100% client-side over lazy-loaded `site_index_<lang>.json` with URL-bar secret scrubbing and zero uploads. No web account sign-in and no browser Pro scan tier exist.
- **First-party `localStorage` (optional UI preference only):** `mlk_hide_picker_tip_v1` is written strictly on your computer only if you explicitly tick **"Don't show this tip again"** inside the folder-picker dialog before scanning (never set on page load; zero tracking, zero PII; clear site data anytime to restore the tip).

## 9. Age 16+ Eligibility & Your Privacy Rights

Matlock DevTools is intended solely for users aged **16 and older** (`COPPA`, `GDPR Art. 8`, `UK Age Appropriate Design Code`). We do not knowingly collect data from anyone under 16; email `dutch@dutchp2p.com` for prompt deletion if needed.

Regardless of location, you may request access, correction, deletion (except minimal Zero-PII tax accounting records kept `License term + 7 years`), restriction, objection, portability (JSON), or consent withdrawal free of charge by emailing **`dutch@dutchp2p.com`** (`Subject: Privacy request`) with your 24-character Activation Key or License ID (answered within **30 days**). EEA/UK/Swiss residents (`GDPR`, `UK GDPR`, `FADP`) may lodge complaints with their supervisory authority; California (`CCPA`/`CPRA`), US State, Brazil (`LGPD`), Japan (`APPI`), South Korea (`PIPA`), China (`PIPL`), Canada (`PIPEDA`), and Australian residents may exercise all applicable statutory rights via `dutch@dutchp2p.com`.

## 10. Storefront Privacy Summary

| Category | Collected? | Linked to Identity? | Used for Tracking? |
| :--- | :--- | :--- | :--- |
| **Source code, files, paths, scan findings** | **Never (`0` bytes uploaded)** | No | No |
| **Contact info (email / optional reply contact)** | `0`-second in-memory checkout email only; optional `/contact` `reply_contact` (`180 days`); direct email to `dutch@dutchp2p.com` (up to `2 years`) | Support replies only (never linked to license DB) | No |
| **Purchases** | Zero-PII hashed order record only (`License term + 7 years`; Polar handles MoR card/tax records) | Anonymous License ID only | No |
| **Device / network hashes** | One-way machine hash on desktop/CLI activation (`License term + 12 months`); short-lived rate-limit hashes (`0` raw IPs) | Anonymous License ID only | No |
| **Diagnostics & feedback** | Off by default on Desktop; scrubbed zero-PII fault reporting in unsealed `--headless` unless disabled (`180 days`) | No | No |
| **Aggregate browser scan & Ask counts** | Anonymous integer counts only (`14–180 days`; `0` cookies, prompts, or stored IPs) | No | No |

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com
