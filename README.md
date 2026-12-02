# Engineering PWA Portal v1.0.0
GitHub Pages用の静的PWAポータルです。

## 登録URLの設定
`tools.js` を開き、各ツールの `url: "#"` を実際のGitHub Pages URLへ置換してください。

## GitHub Pagesで公開
1. 本ZIPを展開し、全ファイルをリポジトリ直下へ配置。
2. GitHubの Settings > Pages を開く。
3. Build and deployment: Deploy from a branch。
4. Branch: main、Folder: /(root) を選択してSave。

## ツール追加
`tools.js` の `TOOLS` 配列に1件追加します。カテゴリは自動でフィルタボタンに追加されます。
