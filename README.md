# Engineering PWA Portal v2.0.0
GitHub Pagesへそのまま配置できる静的PWAです。

## 公開手順
1. ZIPを展開し、全ファイルをGitHubリポジトリ直下へアップロードします。
2. Settings > Pages を開きます。
3. Build and deploymentで Deploy from a branch を選びます。
4. Branchを main、Folderを /(root) に設定してSaveします。

## ツール登録
公開したポータルで「ツールを追加」を押し、各PWAのGitHub Pages URLを登録してください。編集・削除も画面上で行えます。

## データ保存と移行
登録内容はブラウザのlocalStorageに保存されます。同じURLでも別端末・別ブラウザには自動同期されません。「設定をJSON出力」でバックアップし、別端末では「設定をJSON読込」を使ってください。

## 更新時の注意
`sw.js`のキャッシュ名を変更すると旧キャッシュを確実に更新できます。例: pwa-portal-v2.0.1。
