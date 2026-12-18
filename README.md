# ゲーム機年表
日米の代表的な家庭用・携帯ゲーム機を、ブラウンボックス（試作）からNintendo Switch 2まで収録した静的サイトです。

## 開く
ZIPを展開して `index.html` を開くだけで動作します。HTML、CSS、JavaScriptだけで構成され、外部ライブラリ、ビルド、APIキー、サーバーは不要です。参考資料を開くとき以外は通信しません。

## GitHub Pagesで公開する
1. 新規の公開リポジトリ（例：`game-platform-timeline`）を作り、`index.html`、`style.css`、`data.js`、`app.js`、`README.md`、`.nojekyll` をルートへ追加して `main` にコミットします。既存リポジトリを使う場合は、既存サイトの公開元を上書きしないように配置してください。
2. リポジトリの **Settings → Pages → Build and deployment** で **Deploy from a branch** を選び、**Branch: main / (root)** を指定して **Save**。
3. デプロイ完了後、Settings → Pages の **Visit site** を確認します。プロジェクトサイトのURLは通常 `https://ユーザー名.github.io/リポジトリ名/` です。

[GitHub Docs：公開元を設定する](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## データを追加する
`data.js` の `platformRows` にパイプ区切りで1行追加します。順番と書式はファイル先頭に記載。日付の精度は `YYYY`、`YYYY-MM`、`YYYY-MM-DD` のいずれかです。資料で未発売を確認できた地域は `-` を入れます（画面では「未発売」）。正式な発売も未発売も資料で特定できない地域は空欄にします（画面では「掲載なし」）。試作機は発売日を空欄にし、開発年を入力します。日付の根拠のうち重要な例外は、各カードの説明欄に記載します。

## 更新とプレビュー

このプロジェクトでは、依頼された変更を検証後、追加の公開指示を待たずに main に反映します。GitHub Pages の公開サイトをプレビューとして確認します。
