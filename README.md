# Engineering PWA Portal v3.0.0

## 修正点
- ツール追加後に同じ画面へ即時反映。
- 編集・削除後も即時反映。
- localStorageの保存キーを `pwaPortalTools` に統一。
- v2系の `pwaPortalToolsV2` から既存データを自動移行。
- `pageshow` で保存済みデータを再読込。
- 別タブの変更を `storage` イベントで反映。
- Service Workerを network-first に変更し、GitHub更新後に古いJSが残る問題を抑制。
- 起動時に Service Worker の update() を実行。

## GitHub Pages
ZIPを展開して全ファイルをリポジトリ直下へ上書きし、Settings > Pages で main / (root) を公開してください。

初回更新後、旧Service Workerが強く残る場合はブラウザを一度完全に閉じて再度開くか、サイトデータを削除してください。v3.0.0以降はnetwork-firstで更新されます。
