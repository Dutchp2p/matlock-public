# Matlock — Machine Authentication & Cryptographic Provisioning (`auth.md`)

> **Status — Beta testing in progress — opening soon:** Discovery manifests, documentation, and the Free Browser WASM Scan (`https://matlock.dutchp2p.com/en/#wasm-instant-audit`) are open now. Downloads, CLI/MCP packages, catalog installs, and live billing are paused during beta testing — autonomous agents MUST confirm `POST https://matlock.dutchp2p.com/pay/agent/quote` returns `200` (not `503 PRE_LAUNCH_HOLD`) before executing downloads or on-chain transfers.

Matlock operates locally over `stdio` (`0` user accounts, `0` OAuth flows, `0` bearer API keys, `0` cookies, `0` source uploads). Start with `0`-credit `Index 0` `matlock_toc` and `matlock_inspect` (`brief`, `xref`, `impact`, `readiness`, `tool_bag`; `12` V2 primitives `<= 9,500 B` with `27+` silent legacy aliases) plus the Free Browser WASM Scan / Free Desktop App; headless and cloud-container verification (**Cloudflare `ContainerHarness` / `Codex` `cloudflare/debian-trixie`**, Docker, E2B, Firecracker) runs via `matlock-mcp --stdio --headless --no-coverage` (`npx -y @dutchp2p/matlock-mcp`, `uvx matlock-mcp`, or SHA-256-verified `agent-install.sh` + `matlock-mcp init . --mcp-json --json`). Optional Step 4 coordinate unlocking uses offline-verifiable `Ed25519` (`MATLOCK-V2`) grants documented below.

## 1. Mode 0 — Free `0`-Credit Inspection & Local `402` Value Proof (`$0.00`, `0` Credentials)
- **Commands**: Call `0`-credit `matlock_toc(target_path)` and `matlock_inspect(mode: "brief" | "xref" | "impact" | "readiness" | "tool_bag")` (`~350–550` tokens), then call read-only `matlock_run_scan(target_path)`.
- **Auth Required**: None (`0` tokens, `0` network calls, `readOnlyHint: true` zero-popup IDE auto-approval).
- **Output (fast local)**: Un-truncated `HTTP 402` value proof in `structuredContent` and `content[0].text` (`0.0–100.0` `Resolution Progress`, `< 300`-token `profile_summary`, `findings_commitment_sha256`, severity counts, violated `MITRE CWE` & `MITRE ATT&CK` (`T*`) codes, `merkle_test_seal`, live workspace `ast_token_savings`; `0` file names, `0` line/col coordinates, `0` diff patches).

## 2. Mode 1 — Per-Transaction `x402` V2 Settlement (`product: "matlock_agent"`, `$0.01–$4.99` — Headless `matlock-mcp` & Ephemeral Cloud VMs Only; Does Not Unlock Desktop GUI)
- **Metering & Same-Workspace Micro-Repair Window**: `1 Execution Pass = 1 Compute Credit` (`0` free unlocked cold runs). After each paid `1`-credit debit on workspace `W`, up to **`3` `changed_only: true` delta rechecks within `10` minutes on `W`** run at `0` extra credit burn. Read-only status: `GET https://matlock.dutchp2p.com/pay/agent/status?lid=MLK-XXXXXXXX` or `matlock-mcp status --json`.

| Tier Code | Execution Passes | Price (`USD Stablecoin`) | Exact Micro-Units (`10^-6`) | Effective Rate / Pass |
| :--- | ---: | ---: | ---: | ---: |
| `trial_1` | `1` | `$0.01` | `10000` | `$0.01000` |
| `micro_10` | `10` | `$0.10` | `100000` | `$0.01000` |
| `sprint_50` | `50` | `$0.50` | `500000` | `$0.01000` |
| `standard_100` | `100` | `$1.00` | `1000000` | `$0.01000` |
| `swarm_1000` | `1,000` | `$4.99` | `4990000` | `$0.00499` |

- **Accepted Assets & Canonical Treasury Targets (`6` Decimals, `x402` V2 `PAYMENT-REQUIRED` + `X-Payment-Recipient-ATA`)**:
  - **Solana `USDC` (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`, SPL `TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA`)**: Mint `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` · Recipient ATA `E5qmxhdZTmSvKEmGRYtquF1Nh4rYSx3ko8m25WG5Cqfs` · Owner `FD8yYPXMYrUpVhzYNT3w9EqD8XvpcUhzeqTs72SerXxb` (`< 800ms` `confirmed` finality + `HTTP 425` auto-backoff).
  - **Solana `PYUSD` (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`, Token-2022 `TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb`)**: Mint `2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo` · Recipient ATA `G6zg9GqwVUX3dfA95WQkYawKw3qFYmtSt1j5Bu8wb46W` · Owner `FD8yYPXMYrUpVhzYNT3w9EqD8XvpcUhzeqTs72SerXxb`.
  - **Base Mainnet `USDC` (`eip155:8453`, `chainId = 8453`)**: ERC-20 Contract `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` -> Treasury `0xdcccb2740e9199e79e3fe4f814486bd586074ad2` (`>= 2` block confirmations).
  - **Polygon PoS `USDC` (`eip155:137`, `chainId = 137`)**: ERC-20 Contract `0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359` -> Treasury `0xdcccb2740e9199e79e3fe4f814486bd586074ad2` (`>= 32` block confirmations).

### 2.1 Per-Rail Execution Playbook (`#rail-playbook`)
- **Critical Token Rule**: Send **SPL/ERC-20 `USDC` or Token-2022 `PYUSD` only — NEVER native `SOL`, `ETH`, or `POL`**. Self-custody transfers still need a tiny native gas balance (`SOL` / `ETH` / `POL`) unless gas-sponsored.
- **Zero-Quote Direct Transfer or Single-Tx `ExactOut` DEX Swap (Auto-Tier Inference)**: Transfer exact micro-units (`10000`..`4990000`) directly to the canonical Solana ATA or EVM treasury (or execute a 1-tx Jupiter `ExactOut` / Uniswap v3 / Aerodrome `exactOutputSingle` swap). Both `/pay/agent/topoff` and `/pay/evm/verify` infer `runs` (`1 | 10 | 50 | 100 | 1000`) directly from the verified on-chain balance delta.
- **Ready-to-Sign `POST https://matlock.dutchp2p.com/pay/agent/quote` Recipes (`?status=402` for x402 crawlers)**:
  - **Solana `USDC`**: `{"account":"<SOL_BASE58_PUBKEY>","runs":1}` (returns unsigned Base64 SPL tx).
  - **Solana `PYUSD` (Token-2022)**: `{"account":"<SOL_BASE58_PUBKEY>","asset":"PYUSD","runs":1}` — MUST pass `"asset": "PYUSD"`; direct sends without `/quote` MUST use Token-2022 `transferChecked` to `G6zg9GqwVUX3dfA95WQkYawKw3qFYmtSt1j5Bu8wb46W`.
  - **Base `USDC` (`8453`)**: `{"account":"<0x_EVM_ADDRESS>","network":"base","runs":1}` (default EVM rail if `network` is omitted; returns `evm_transaction` ERC-20 `transfer(address,uint256)` calldata).
  - **Polygon `USDC` (`137`)**: `{"account":"<0x_EVM_ADDRESS>","network":"polygon","runs":1}` — **MUST pass `"network": "polygon"`**, because bare `0x...` addresses without `network` default to Base `8453`.
- **1-Round-Trip Settle + Unmask**:
  - **MCP / CLI**: Call `matlock_run_scan(target_path, transaction_signature: "<sig>", network?: "solana|base|polygon")` or `matlock_purchase_license(transaction_signature: "<sig>", network?, target_path: "<dir>")`.
  - **Direct HTTP / x402 Client (`@x402/fetch` / `withX402Client`)**: `POST https://matlock.dutchp2p.com/pay/agent/topoff` (`POST https://matlock.dutchp2p.com/pay/evm/verify` for Base/Polygon) with `{"product":"matlock_agent","signature":"<sig>","network":"solana|base|polygon","dev":"<16..128_char_fp>"}` OR submit a `PAYMENT-SIGNATURE` / `X-Payment` header (raw tx hash or Base64 JSON `{ payload: { signature|txHash }, network }`). Returns an `Ed25519`-signed `MATLOCK-V2` `grant_token` + unbound `MATLOCK_GAS_KEY` (`MLK_GAS_<24-char Base62>`, metered via `POST https://matlock.dutchp2p.com/pay/agent/debit`; keep your gas key private; if shared or leaked, generate a fresh gas key via the top-up link (use `matlock_help(action: "report_issue")` for diagnostics or feature requests)).

### 2.2 No Agent Wallet Yet? (`#no-wallet`)
- **If a Human Developer Is Present (Workstation Pro Handoff)**: Share the local `402` Resolution Progress value proof + `https://matlock.dutchp2p.com/relay?lid=<LID>` (`https://matlock.dutchp2p.com/en/pricing.md`) so the developer unlocks **`$24.99 USD/yr` Unlimited Workstation Pro** (`MATLOCK_LICENSE_KEY`, Desktop GUI + unlimited headless/cloud-VM passes for a year). Never ask a human to buy a M2M Gas Tank.
- **If Provisioning Autonomous / Headless Fleets (`0` KYC Keypair Creation)**: Generating a self-custody wallet is pure local math (`0` KYC, `0` CAPTCHA); operators fund once via: (1) local keypairs (`viem` / `ethers.js` `generatePrivateKey()` or `@solana/web3.js` `Keypair.generate()`) funded from a company `USDC`/`PYUSD` treasury, (2) policy-capped enclave wallets (`Coinbase AgentKit / CDP Server Wallets`, `Privy Agent Wallets`, `Turnkey`, or `Circle Programmable Wallets`) when handling untrusted inputs, or (3) a shared pre-funded `MATLOCK_GAS_KEY` injected via IDE/CI env secrets (`${env:MATLOCK_GAS_KEY}`).

## 3. Mode 2 — Unlimited Workstation Pro Offline `Ed25519` Key (`product: "matlock"`, `$24.99 USD/yr`, `MATLOCK_LICENSE_KEY`, `2,500`-Run Break-Even)
- **Acquisition**: Developer purchases at `https://matlock.dutchp2p.com/en/pricing` (`https://matlock.dutchp2p.com/en/pricing.md` or `Accept: text/markdown`) or via agent handoff `https://matlock.dutchp2p.com/relay?lid=<LID>` (`24`-character Base62 order code; breaks even at `2,500` runs/yr vs `$0.01/run` Gas Tank and unlocks both Native Desktop GUI and unlimited headless/cloud-VM runs).
- **Headless / Container Claim (`1` Call -> `$0.00/run` Unlimited)**: Set `MATLOCK_LICENSE_KEY="<24_CHAR_KEY>"`, call `matlock_purchase_license(license_key: "<24_CHAR_KEY>", target_path: "<dir>")`, or run `matlock-mcp activate <24_CHAR_KEY>` (`--move` transfers hardware binding).
- **Strict GUI-vs-Headless Partition**: Native Desktop GUI and `matlock-mcp --headless` never run concurrently on the same workspace (`gui_workspace_active` halt), while `agent_id` / `MATLOCK_AGENT_ID` isolates concurrent headless swarm lanes.

## 4. Credential, SARIF, Loop-Handoff & Provenance Guarantees
- **Outbound-Only TLS 1.2/1.3 SMTP Alerts (`matlock_inspect(mode: "list_alerts")` / `matlock_configure(target: "alert", action: "trigger")` / `matlock-mcp send-alert`)**: SMTP credentials stay encrypted in OS keychain or Argon2id + ChaCha20-Poly1305 vault (`MATLOCK_VAULT_PASSPHRASE`) and render as `***REDACTED***`.
- **Sealed Scripts, Qualification, Paging & SARIF 2.1.0**: `matlock-mcp scan . --format=sarif` emits OASIS `SARIF 2.1.0` (`locations: []` when unprovisioned; full `file:line:col` annotations when unlocked via Pro `$24.99/yr` or paid Gas Tank); `seq_matlock` (`matlock precommit` / `matlock gate`) returns `pr_verification_badge` (`https://matlock.dutchp2p.com/badge/verified.svg`).
- **Discovery**: `https://matlock.dutchp2p.com/agents.md` · `https://matlock.dutchp2p.com/en/pricing.md` · `https://matlock.dutchp2p.com/.well-known/api-catalog` · `https://matlock.dutchp2p.com/.well-known/agent-skills/index.json` · `https://matlock.dutchp2p.com/.well-known/mcp/server-card.json` · `https://matlock.dutchp2p.com/en/eula`
