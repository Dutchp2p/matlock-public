<p><img src="https://matlock.dutchp2p.com/assets/img/logo.svg" width="56" height="56" alt="Matlock DevTools"></p>

# マトロック (Matlock DevTools)

[English](../../../README.md) · [Español](../es/README.md) · [Português](../pt/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [简体中文](../zh/README.md) · [العربية](../ar/README.md) · **日本語** · [한국어](../ko/README.md)

**AI エージェントは「本番投入の準備完了」と言っています。本当ですか？**

[![マトロック (Matlock DevTools)](https://matlock.dutchp2p.com/badge/verified.svg)](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)

**[公式サイト](https://matlock.dutchp2p.com/ja/)** · **[無料ローカルスキャン（アップロード 0）](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)** · **[はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started)** · **[ドキュメント＆ベンチマーク](https://matlock.dutchp2p.com/ja/docs#benchmarks)** · **[料金](https://matlock.dutchp2p.com/ja/pricing)** · **[オーナーズマニュアル](https://matlock.dutchp2p.com/ja/manual)** · **[サポート](https://matlock.dutchp2p.com/ja/contact/)**

> **注記:** The English version of this document is legally binding ([English](../../../README.md))。この日本語訳は便宜上の参考訳です。

**マトロック (Matlock DevTools)**（`matlock.dutchp2p.com`、Dutch P2P 提供）· **マトロック — エージェント＆開発者ツール。** マトロックは新規・既存ソフトウェアを安全かつオフラインで構築・保守するための 100% ローカルなコード＆アプリ開発ツールを提供し、開発時間を短縮し、AI エージェント出力の正確さを検証し、重要ファイルやテストの無断改変をロックし、レビュートークンを最大 96%（固定済みコア CI 9 リポジトリ／計 21 公開オープンソースリポジトリで 89%–98.6% 削減を検証済み、ウォームマップ中央値 50.5 ms）削減します。Windows、Linux、GoogleBook、macOS および 15+ 言語（TypeScript/JS、Python、Go、Rust、Dart/Flutter、Java/Kotlin、C/C++、C#/.NET、Ruby/Rails、PHP/Laravel、Swift/SwiftUI を含む）全体でエラー、露出シークレット、耐量子計算機暗号（PQC）対応準備（`--format=cbom`）、アプリストア・コンプライアンス却下リスクをアップロードゼロ・コミット阻害なしで検出します。ブラウザーメモリ内で [無料ローカルスキャン](https://matlock.dutchp2p.com/ja/#wasm-instant-audit) を実行して暫定 **解決進捗** スコアと印刷可能な **コードベースプロファイルレポート** を確認するか、[ドキュメント＆ベンチマーク](https://matlock.dutchp2p.com/ja/docs#benchmarks) で全機能とベンチマークをご覧ください。

> **公開ミラー（GitHub の言語欄に JavaScript が表示される理由）:** このリポジトリは検証済みドキュメント、MCP・IDE マニフェスト、再現可能なベンチマーク、世界の 22 CI/CD プロバイダーを網羅する 16 のスターター CI/CD テンプレート（`docs/ci_templates/`）、および GitHub Action（[action.yml](../../../action.yml)）をミラー配信しています。コンパイル済みネイティブバイナリ（Windows、Linux、GoogleBook、macOS `arm64`）およびブラウザー内スキャンエンジンは `SHA256SUMS` 検証付きで [はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started#download) から提供されます。

---

## 1. 開発者クイックスタート＆CI

> **ベータテスト実施中（ローンチ前の一時停止）:** ベータテスト期間中、デスクトップインストーラー、CLI/MCP パッケージ（`npx`、`uvx`、`ghcr.io`、Microsoft Store）、カタログ導入およびライブ決済は一時停止しています。[無料ローカルスキャン](https://matlock.dutchp2p.com/ja/#wasm-instant-audit)、ドキュメント、ベンチマーク、エージェントディスカバリー仕様は今すぐご利用いただけます。

```bash
# ローカル stdio のヘッドレス MCP（グローバル導入不要・開放ポート 0）
npx -y @dutchp2p/matlock-mcp --stdio --headless --no-coverage
uvx matlock-mcp --stdio --headless --no-coverage

# 主なワークステーション CLI フロー
matlock profile
matlock scan . --format=cbom
matlock test --impacted
matlock fix --safe --verify
matlock diff --format=pr-card
matlock precommit
matlock ui
matlock review
matlock connect
matlock doctor --repair
```

- **リリース検証＆ダウンロード（`SHA256SUMS`）:** [はじめる＆ダウンロード](https://matlock.dutchp2p.com/ja/get-started#download) — Windows 10/11（[Microsoft Store `9P5VNWVWLM4N`](https://apps.microsoft.com/detail/9P5VNWVWLM4N) でも提供）、Linux（`AppImage`/`.deb`）、GoogleBook（`.deb`）向けデスクトップ GUI；Linux `x64`/`arm64`・Windows `x64`・macOS `arm64` 向けオプトイン ローカルブラウザー UI（`matlock ui`）およびヘッドレス `matlock-mcp`。
- **24 IDE・コンテナ＆GitHub Action:** 1 クリック IDE 設定シートは [接続](https://matlock.dutchp2p.com/ja/get-started#connect-dispatch)、SHA-256 検証済み 2 行コンテナ導入は [CLI＆コンテナ クイックスタート](https://matlock.dutchp2p.com/ja/get-started#cli-quickstart)、CI は `Dutchp2p/matlock-public@v1`（[action.yml](../../../action.yml)）、自律エージェントドキュメントは [agents.md](https://matlock.dutchp2p.com/agents.md) / [/.well-known/auth.md](https://matlock.dutchp2p.com/.well-known/auth.md) をご覧ください。
- **再現可能なベンチマーク（トークン 89%–98.6% 削減）:** 固定済みコア CI 9 リポジトリ／計 21 公開オープンソースリポジトリでローカル計測（Ruby/Rails・PHP/Laravel・Swift/SwiftUI を含む 21 リポジトリのウォームマップ中央値 50.5 ms）。全結果は [ドキュメント＆ベンチマーク](https://matlock.dutchp2p.com/ja/docs#benchmarks) または [benchmarks/METHOD.md](../../../benchmarks/METHOD.md) で確認できます。

---

## 2. Issues・Pull Requests

不具合報告、誤検知報告、ご質問、アイデアは対応する全 9 言語で [GitHub Issues](https://github.com/Dutchp2p/matlock-public/issues) にて歓迎します。ドキュメント、翻訳、CI テンプレート、ベンチマークスクリプトの Pull Request もお待ちしています（`MATLOCK_OFFLINE=1` エアギャップ対応）— 詳細は [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) および [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) をご覧ください。直接のお問い合わせは [サポート](https://matlock.dutchp2p.com/ja/contact/) をご利用ください。

---

## 3. ポリシー・ディスカバリー・適用範囲

- **ポリシー＆コミュニティ:** [セキュリティポリシー](https://matlock.dutchp2p.com/ja/security) · [プライバシーポリシー](https://matlock.dutchp2p.com/ja/privacy) · [EULA](https://matlock.dutchp2p.com/ja/eula) · [販売条件](https://matlock.dutchp2p.com/ja/terms) · [`LICENSE`](../../../LICENSE) · [`CODE_OF_CONDUCT.md`](../../../CODE_OF_CONDUCT.md) · [`CONTRIBUTING.md`](../../../CONTRIBUTING.md) · [`ACCESSIBILITY.md`](../../../ACCESSIBILITY.md)
- **ディスカバリー＆パッケージ:** [`llms.txt`](../../../llms.txt) · [`server-card.json`](https://matlock.dutchp2p.com/.well-known/mcp/server-card.json) · [`agent-card.json`](https://matlock.dutchp2p.com/.well-known/agent-card.json) · npm `@dutchp2p/matlock-mcp` · PyPI `matlock-mcp` · GHCR `ghcr.io/dutchp2p/matlock-mcp`
- **別表記:** ماتلوك (アラビア語) · マトロック (日本語) · 매트록 (韓国語) · 马特洛克 (中国語)

> **適用範囲および法的通知:** 無料ローカルスキャンは実際の問題・リスク件数と暗号学的 SHA コミットメント証明を返します（座標 0、アップロード 0、コミット阻害 0）。完全なコードベースマップ、LSP トレース、Echo 検証、正確な座標、修復コンテキストは [マトロック プロ](https://matlock.dutchp2p.com/ja/pricing) または [M2M 利用枠](https://matlock.dutchp2p.com/.well-known/auth.md) で解放されます。マトロックは MITRE CWE、IEEE Std 1003.1 POSIX、CISA SSDF（`NIST SP 800-218`）、AICPA SOC 2 Trust Services Criteria（`CC6`、`CC7`、`CC8`、`C1`、`PI1`）、NIST SP 800-171 / 800-53、ISO/IEC 27001 附属書 A、非採点の耐量子計算機暗号（NIST FIPS 203、FIPS 204、FIPS 205）対応準備、およびストア・規制の事前チェックに基づき、コードベースおよびパイプラインの技術的統制を評価します。マトロックは欠陥ゼロのソフトウェアを保証せず、正式な第三者保証報告書の発行や、独立した公認会計士事務所（CPA）、C3PAO、FedRAMP 3PAO、または認定 ISO 認証機関による認証を提供するものではありません。
