<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock"></p>

# マトロック (Matlock) — エージェント＆開発者ツール（日本語）

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · **日本語** · [한국어](../ko/README.md)

**AI エージェントは「本番投入の準備完了」と言っています。本当ですか？** · *効率的。正確。基準どおり。*

[![マトロック (Matlock)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)

**[公式サイト](https://matlock.dutchp2p.com/ja/)** · **[無料ブラウザスキャン（アップロード 0）](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)** · **[はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started)** · **[ドキュメント＆ベンチマーク](https://matlock.dutchp2p.com/ja/docs#benchmarks)** · **[料金](https://matlock.dutchp2p.com/ja/pricing)** · **[マニュアル](https://matlock.dutchp2p.com/ja/manual)** · **[サポート](https://matlock.dutchp2p.com/ja/contact/)**

> **注記:** The English version of this document is legally binding ([English](../../../README.md))。この日本語訳は便宜上の参考訳です。

**マトロック (Matlock) — エージェント＆開発者ツール。** あらゆる AI コーディングエージェントに新規・既存ソフトウェアを安全かつオフラインで構築・保守するための `12` のローカル／コンテナツール（`matlock_toc`..`matlock_help`）を提供 — 自動更新コードベース地図、プッシュ前の Pre-CI/CD ドライラン、Safeguard テスト保護、組み込みコンプライアンス検証を備えています（コンテキストトークン `89%–98%` 削減；アップロード `0`、コミット阻害 `0`）。[matlock.dutchp2p.com](https://matlock.dutchp2p.com/ja/#wasm-instant-audit) の無料ローカルスキャンで暫定 **解決進捗** と印刷可能な **コードベースプロファイルレポート** を即時確認できるほか、詳細は [機能一覧](https://matlock.dutchp2p.com/ja/#capabilities) と [ドキュメント](https://matlock.dutchp2p.com/ja/docs) をご覧ください。

> **公開ミラー（GitHub の言語欄に JavaScript が表示される理由）:** このリポジトリは検証済みドキュメント、MCP/IDE マニフェスト、再現可能なベンチマーク、`22` 種類の CI/CD テンプレート（`docs/ci_templates/`）、GitHub Action（[action.yml](../../../action.yml)）を配布しています。ネイティブバイナリ（Windows・Linux・GoogleBook・macOS `arm64`）とブラウザ WASM エンジンは `SHA256SUMS` 検証付きで [はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started#download) から入手できます。

---

## 1. 開発者クイックスタート＆CI

> **ベータテスト実施中 — まもなく公開：** ベータテスト期間中、デスクトップ版インストーラー、CLI/MCP パッケージ（`npx`・`uvx`・`ghcr.io`・Microsoft Store）、カタログ導入およびライブ決済は一時停止しています。[無料ブラウザスキャン](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)、ドキュメント、ベンチマーク、エージェント発見仕様は今すぐご利用いただけます。

```bash
# ローカル stdio のヘッドレス MCP（グローバル導入不要・開放ポート 0）
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 主なワークステーション CLI フロー
matlock profile
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
```

- **リリース検証＆ダウンロード（`SHA256SUMS`）:** [はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started#download) — Windows 10/11（[Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N) 対応）、Linux（`AppImage`/`.deb`）、GoogleBook（`.deb`）向け GUI；Linux `x64`/`arm64`・Windows `x64`・macOS `arm64` 向けヘッドレス `matlock-mcp`。
- **24 IDE・コンテナ＆GitHub Action:** 1 クリック設定シートは [接続](https://matlock.dutchp2p.com/ja/get-started#connect-dispatch)、`SHA-256` 検証済み 2 行コンテナ導入は [CLI＆コンテナ クイックスタート](https://matlock.dutchp2p.com/ja/get-started#cli-quickstart)、CI は `Dutchp2p/matlock-public@v1`（[action.yml](../../../action.yml)）、自律エージェント仕様は [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md) を参照してください。
- **再現可能なベンチマーク（トークン `89%–98%` 削減）:** SHA 固定の `6` 公開 OSS リポジトリでローカル実測（ウォームマップ `39–76 ms`）— 詳細は [ドキュメント＆ベンチマーク](https://matlock.dutchp2p.com/ja/docs#benchmarks) または [benchmarks/METHOD.md](../../../benchmarks/METHOD.md) をご覧ください。

---

## 2. Issues・Pull Requests

不具合報告、誤検知報告、ご質問、機能提案は対応する `9` 言語すべてで [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues) にて歓迎します。ドキュメント、翻訳、CI テンプレート、ベンチマークスクリプトの Pull Request もお待ちしています（`MATLOCK_OFFLINE=1` エアギャップ対応）。直接のお問い合わせは [サポート](https://matlock.dutchp2p.com/ja/contact/) をご利用ください。

---

## 3. ポリシー・ディスカバリー・適用範囲

- **ポリシー＆ディスカバリー:** [セキュリティ](https://matlock.dutchp2p.com/ja/security) · [プライバシー](https://matlock.dutchp2p.com/ja/privacy) · [EULA](https://matlock.dutchp2p.com/ja/eula) · [販売条件](https://matlock.dutchp2p.com/ja/terms) · [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **別表記:** ماتلوك (アラビア語) · マトロック (日本語) · 매트록 (韓国語) · 马特洛克 (中国語)

> **適用範囲および法的通知:** 無料ローカルスキャンは実際の件数と暗号学的 SHA 証明を返します（座標 `0`、アップロード `0`、コミット阻害 `0`）。完全コードベース地図、LSP トレース、Echo 検証、正確な座標、修復コンテキストは [マトロック Pro](https://matlock.dutchp2p.com/ja/pricing) または [M2M クレジット](https://matlock.dutchp2p.com/.well-known/auth.md) で解放されます。マトロックは MITRE CWE、IEEE Std 1003.1 POSIX、CISA SSDF（`NIST SP 800-218`）、AICPA SOC 2 Trust Services Criteria（`CC6`、`CC7`、`CC8`、`C1`、`PI1`）、NIST SP 800-171 / 800-53、ISO/IEC 27001 附属書 A、ならびに各ストア・規制の技術的事前確認に基づきコードベースおよびパイプラインの技術的統制を評価します。マトロックは無欠陥ソフトウェアを保証せず、正式な第三者保証報告書を発行せず、独立公認会計士事務所（CPA）、C3PAO、FedRAMP 3PAO、その他認定機関による認証を提供するものではありません。
