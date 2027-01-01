# Ethereal 公式ホームページ

深夜の Ethereal Cafe と、おでかけのポケットに収まる静かな道具たちを紹介するゼロ依存の静的サイトです。

- **公開先**: `https://ethereal-kardia.github.io/`
- **リポジトリ**: `https://github.com/ethereal-kardia`
- **公開リポジトリ**: `https://github.com/ethereal-kardia/ethereal-kardia.github.io`

このファイルは「メンテナンスマップ」です。数ヶ月後に見返しても、どの編集をどのファイルで行えばよいか一目で分かるようにしています。

---

## 編集早見表（どの編集をどのファイルで行うか）

| やりたいこと | 編集するファイル |
| --- | --- |
| サイト名・キャッチコピー・entrance の導入文・世界観の物語・カルディアのプロフィール・GitHub リンク・フッター文言 | `content/site.json` |
| 哲学（Philosophy）の3項目・見出し・本文 | `content/philosophy.json` |
| ツールの追加・削除・説明文・ハイライト・`visible` による公開／非公開の切り替え | `content/tools.json` |
| 配色・フォント・余白・角丸などのデザイントークン | `css/tokens.css` |
| 基本スタイル・タイポグラフィ・コンテナ・フォーカス表示 | `css/base.css` |
| 4セクション（Entrance / Philosophy / Tools / World）のレイアウト | `css/sections.css` |
| ナビ・ツールカード・ボタン・バッジなどの部品 | `css/components.css` |
| JSON の読み込み・描画・環境演出・リリースバッジの挙動 | `js/main.js`（ほか `js/` 配下モジュール） |
| 構造（セクション追加・ID の変更など）やフォールバック本文 | `index.html` |
| 画像アセット（エンブレム・カルディア・favicon） | `assets/images/` |

> 原則として、**文言・世界観・ツールの公開可否は `content/*.json` だけで完結**させる。表示の崩れや装飾の相談は `css/`、挙動の相談は `js/` を確認する。

---

## ローカルプレビュー

リポジトリ直下で次のコマンドを実行し、ブラウザで `http://localhost:8000/` を開きます。

```bash
python3 -m http.server 8000
```

- JSON を `fetch` で読み込むため、`file://` ではなく必ずこのサーバ経由で確認してください。
- `content/*.json` を編集したあとはブラウザを再読み込み（必要ならハードリロード）すれば反映されます。

---

## ツールの公開／非公開の切り替え

`content/tools.json` 内の各アイテムに `"visible"` フィールドがあります。

- `"visible": true` … ツール棚に表示される
- `"visible": false` … `tools.json` には残るが、ホームページには表示されない

現在 `"visible": false` で温存しているアイテムは **Ethereal Window**（`ethereal-window`）です。準備が整ったら `"visible": true` に変えるだけで公開できます。

---

## 定期見直しスケジュール

| 時期 | 内容 |
| --- | --- |
| 2026-12-31 | 初回公開。ツール3点（Ethereal Launcher / Ethereal Lapdock / Agent Inbox）を表示。 |
| **2027年2月末** | **定期見直し**。`ethereal-window` の公開可否を判断し、必要なら `visible` を切り替える。ツール要約の更新、カフェの文言 refinement もこのタイミングで行う。 |

次回以降の定期見直しでも、まずこの表を確認し、`content/tools.json` の `"visible"` 値と各ツールの要約が現状と合っているかを確認してください。

---

## トラブルシュート

- **ページが白く表示される / 本文が出ない**: `js/main.js` が JSON を読めていない可能性があります。`content/*.json` の JSON 構文エラーを確認してください。JSON が読めない場合でも `index.html` 内の静的フォールバック本文が表示され、画面上部に控えめな通知が現れます。
- **画像が表示されない**: `assets/images/` に指定ファイルが在るか、パスが `content/site.json` の `image` / `emblem.image` と一致しているかを確認してください。
- **ツールが期待通り表示されない**: `content/tools.json` の `"visible"` 値と、`index.html` のフォールバック棚（静的記述）の双方を確認してください。