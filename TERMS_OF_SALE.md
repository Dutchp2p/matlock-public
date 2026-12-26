# Matlock DevTools Terms of Sale

**Version 1.0** · Effective: October 18, 2026 · **English** (legally binding)  
**Seller:** Matlock by Dutch P2P (State of Illinois, USA; "we", "us")  
**Contact:** dutch@dutchp2p.com · https://matlock.dutchp2p.com · Statutory German Impressum (§ 5 DDG): https://matlock.dutchp2p.com/de/impressum

**Languages:** **English (binding)** · [العربية](https://matlock.dutchp2p.com/ar/terms) · [Deutsch](https://matlock.dutchp2p.com/de/terms) · [Español](https://matlock.dutchp2p.com/es/terms) · [Français](https://matlock.dutchp2p.com/fr/terms) · [日本語](https://matlock.dutchp2p.com/ja/terms) · [한국어](https://matlock.dutchp2p.com/ko/terms) · [Português](https://matlock.dutchp2p.com/pt/terms) · [中文](https://matlock.dutchp2p.com/zh/terms)

The English version of these Terms of Sale is legally binding. Translated documents and localized web pages are provided for convenience.

**Official Web Edition:** [Terms of Sale](https://matlock.dutchp2p.com/en/terms) · [EULA](https://matlock.dutchp2p.com/en/eula) · [Pricing](https://matlock.dutchp2p.com/en/pricing) · [Contact](https://matlock.dutchp2p.com/en/contact/)

---

## 1. Eligibility (Age 16+), Export Compliance & Tiers

- **Eligibility & Export Compliance:** By downloading, installing, accessing, or purchasing Matlock DevTools, you affirm that you are **at least 16 years of age** (or the age of legal majority in your jurisdiction), are not located in an embargoed or sanctioned jurisdiction or listed on any US BIS Denied Persons / Entity List (`15 C.F.R. Parts 730–774`) or OFAC Specially Designated Nationals (`SDN`) list, and are authorized to inspect the local folders and run the local commands you select.
- **Free Diagnostic Tier:** Free to use without registration, credit card, or time limit across the native desktop app (Windows, Linux, GoogleBook), opt-in Local Browser UI (`matlock ui`), display-free headless `matlock-mcp` (Linux `x64`/`arm64`, Windows `x64`, macOS `arm64`), and the client-side **Free Local Browser Scan** running in browser memory ([https://matlock.dutchp2p.com/en/#wasm-instant-audit](https://matlock.dutchp2p.com/en/#wasm-instant-audit)) so you can evaluate local counts and provisional scores on your own codebase before buying. [*]
- **Matlock Pro & Headless Allowances:** Paid Workstation Pro licenses unlock full desktop and local headless Pro features across supported workstation platforms (native desktop UI on Windows, Linux `x64`/`arm64`, and GoogleBook; opt-in `matlock ui` Local Browser UI and display-free headless `matlock-mcp` across Linux `x64`/`arm64`, Windows `x64`, GoogleBook, and macOS `arm64`; mobile and browser OS platforms are excluded). Current pricing, billing currency, license term length, workstation seat allowance, and self-service device move allowance are published at [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and confirmed in checkout prior to payment. Autonomous headless agent allowances (`MATLOCK_GAS_KEY`) are documented at [https://matlock.dutchp2p.com/en/agents](https://matlock.dutchp2p.com/en/agents) and [https://matlock.dutchp2p.com/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md).

## 2. Pricing, Checkout & Payment Rails

- **Current Pricing & License Terms:** All commercial prices, local billing currencies, applicable taxes or VAT, license durations, workstation seat counts, and device transfer allowances are governed by the live offer displayed on [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and confirmed on the checkout screen before payment. Price updates never alter an already purchased active term.
- **Account-Free Checkout & Payment Methods:** No user account is required. You may purchase via **Pay by Card** (processed by **Polar Software, Inc. (`polar.sh`)** acting as Merchant of Record handling card processing, checkout receipts, and VAT/GST/sales tax calculation and remittance), or via direct zero-fee USD stablecoin settlement (**PayPal `PYUSD`** on Solana, **Solana `USDC`**, **Base `USDC`**, or **Polygon `USDC`**) verified against finalized on-chain transfers.
- **24-Character Key Delivery & Desktop Activation:** Upon verified payment, a unique contiguous 24-character Activation Key is displayed immediately on the confirmation screen with an unlisted `/receipt/<id>` digital receipt (or activated directly inside the desktop `Upgrade` modal). Whenever an optional receipt email address is entered on direct checkout, our edge service uses it once in memory solely to send one license email from `matlock@dutchp2p.com` (`0`-second persistent email or card storage at Dutch P2P; human support uses `dutch@dutchp2p.com`). Activation occurs exclusively in the native desktop app (`Settings -> License -> Activate`), `matlock ui`, or CLI (`matlock key` / `matlock-mcp activate`); the website has no web account sign-in and no hosted browser Pro tier. Keep your 24-character key or receipt, as Dutch P2P stores only a one-way cryptographic hash of the key.

## 3. Digital Delivery, All Sales Final & EU/UK Withdrawal Waiver

- **Immediate Digital Delivery:** Once payment confirms, your 24-character key claims a cryptographically signed offline license verified locally on startup within a 30-day offline seat lease.
- **All Sales Final:** Because the Free Diagnostic Tier allows unlimited pre-purchase evaluation on your own projects and an activated offline signed license cannot be remotely pulled back prior to expiry, **all sales are final and non-refundable once activated**, except where mandatory consumer protection law in your jurisdiction requires otherwise.
- **EU, EEA & UK 14-Day Right of Withdrawal Waiver:** If you are a consumer in the European Union, EEA, or United Kingdom, ticking the unticked immediate-delivery consent checkbox at paid checkout and claiming your license key constitutes your express prior consent to immediate performance of the digital content/license contract and your acknowledgement that you lose your 14-day statutory right of withdrawal upon activation (`Directive 2011/83/EU Art. 16(m)` and `UK Consumer Contracts Regulations Reg. 37`).

### 3.1 Autonomous Electronic Agent Transactions

- **Operator Authority (`15 U.S.C. § 7001(h)` & `UETA § 14`):** Under the U.S. ESIGN Act (`15 U.S.C. § 7001(h)`) and `UETA § 14`, purchases or compute top-offs executed by autonomous software agents, CI/CD runners, or MCP clients (`matlock-mcp`) legally bind the human individual or organization that configured, funded, or deployed the agent. Dutch P2P never generates or custodies agent private keys.
- **Immediate Allowance Delivery & Finality:** Headless `MATLOCK_GAS_KEY` compute credits settle on-chain across Solana `USDC`, Solana PayPal `PYUSD`, Base `USDC`, and Polygon `USDC` (sub-cent net transfers accumulate toward the next full credit; keep your gas key private and generate a fresh key via top-up if exposed). All autonomous compute-pass top-offs are final, non-refundable, and non-reversible upon on-chain finality, except where mandatory law requires otherwise.
- **Advisory Pre-Audit Scope:** Matlock DevTools provides deterministic local diagnostics and technical pre-checks (including EU CRA, Google Play, Apple App Store, Microsoft Store, Age Assurance, and non-scoring Post-Quantum Cryptography `PQC` technical pre-checks). Passing a local scan or sequence does not warrant that remote third-party CI/CD pipelines, compilers, or store reviews will succeed and does not constitute formal regulatory certification or attestation from an independent licensed CPA firm, C3PAO, FedRAMP 3PAO, or accredited ISO certification body.

## 4. Prepaid Term, Zero Auto-Renewal, Expiry & Device Moves

- **Zero Automatic Recurring Billing:** Matlock Pro is strictly prepaid. Dutch P2P never stores a payment method and never auto-charges your card or wallet at the end of a license term.
- **Early Renewal Stacking & Calm Expiry:** Within the pre-expiry renewal window shown in `Settings -> License`, renewing early stacks the full newly purchased term onto your current expiration date so zero remaining days are lost. Immediately upon expiry (`0` post-expiry extension days), Matlock steps back to the Free Diagnostic Tier without deleting your local projects, settings, saved actions, history, or custom tests.
- **Self-Service Device Moves:** Workstation seat limits and self-service device move allowances are specified for each license term on [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing). Eligible transfers are performed via `Settings -> License -> Move license to this device` (or `matlock-mcp activate <KEY> --move`) using your saved 24-character key.

## 5. Chargebacks, Fraud & Revocation

- If a payment is reversed via chargeback, payment dispute, or fraud, or if a license is shared or used in breach of the [EULA](https://matlock.dutchp2p.com/en/eula), the corresponding hashed order token and anonymous License ID may be added to the compiled offline revocation list and disabled in subsequent updates.

## 6. Warranties, Liability Cap & Governing Law

- Software use is governed by the warranty disclaimers, High-Risk Systems Exclusion, damages exclusions, mandatory statutory carve-outs, and aggregate liability cap (**the fees actually paid for your license during the 12 months preceding the claim**, or `$0.00 USD` for Free Diagnostic Tier users) in the [End User License Agreement (EULA)](https://matlock.dutchp2p.com/en/eula), together with the [Privacy Policy](https://matlock.dutchp2p.com/en/privacy) and [Security Policy](https://matlock.dutchp2p.com/en/security).
- These Terms of Sale are governed by the laws of the State of Illinois, USA, excluding its conflict-of-law rules and **expressly excluding the UN Convention on Contracts for the International Sale of Goods (`CISG`)**, with exclusive venue in competent state or federal courts in the State of Illinois, USA, except where mandatory local consumer protection laws grant access to your local courts.

## 7. Specified Commercial Transactions Act Disclosure (Japan, Article 11)

| Statutory Item | Disclosure |
| :--- | :--- |
| **Seller / Legal Entity** | Dutch P2P (State of Illinois, United States; Merchant of Record for card checkout: **Polar Software, Inc. (`polar.sh`)**). Representative's physical address and telephone number are disclosed without delay upon verifiable request sent to `dutch@dutchp2p.com` per METI guidance under Article 11. |
| **Contact** | `dutch@dutchp2p.com` (support and statutory inquiries; automated one-time license delivery uses `matlock@dutchp2p.com`) · https://matlock.dutchp2p.com/en/contact/ |
| **Selling Price & License Term** | Current price, billing currency, license term length, workstation seat allowance, and applicable consumption tax / VAT / GST are displayed prior to confirmation on [https://matlock.dutchp2p.com/en/pricing](https://matlock.dutchp2p.com/en/pricing) and in checkout (prepaid, zero auto-renewal). |
| **Additional Fees** | None charged by Dutch P2P (standard internet access, card-issuer FX fees, or blockchain network gas fees are borne by the purchaser). |
| **Payment Methods & Timing** | **Pay by Card** via Merchant of Record **Polar Software, Inc. (`polar.sh`)**, guided **PayPal `PYUSD`**, or direct USD stablecoin settlement (**Solana `USDC`/`PYUSD`**, **Base `USDC`**, **Polygon `USDC`**) payable at checkout. |
| **Delivery Timing** | Immediately upon verified payment: 24-character key displayed on screen with an unlisted `/receipt/<id>` link (plus one optional receipt email from `matlock@dutchp2p.com`) for offline activation in the desktop app, `matlock ui`, or CLI (`matlock-mcp`). |
| **Operating Environment** | Native Desktop GUI & Pro: Windows 10/11 (`x64`, Microsoft Store MSIX) or 64-bit Linux / GoogleBook Linux (`glibc 2.35+`, AppImage or `.deb`); opt-in Local Browser UI (`matlock ui`) & display-free headless `matlock-mcp`: Linux `x64`/`arm64`, Windows `x64`, GoogleBook, and macOS `arm64` (`0` native macOS/iOS desktop GUI); modern browser for the Free Local Browser Scan only. |
| **Returns & Cancellations** | Digital content delivered immediately upon purchase; all sales are final once activated, except where mandatory consumer law requires otherwise (Section 3). Defective builds are remedied free of charge via signed updates. |

---

© 2026 Dutch P2P. All rights reserved. · https://matlock.dutchp2p.com

* The Free Local Browser Scan runs static checks in local browser memory only. Because a browser cannot access your local Git index or run your test suite, its score is Provisional and may differ from the desktop application.
