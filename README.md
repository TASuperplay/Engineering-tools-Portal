# PWA Tools Portal v4.0.0

## tools.json手動置換をスキップする方式
ツール一覧をURLの #tools=... 部分にも保存します。ツール追加・編集時に現在のURLが自動更新されます。

1. ポータルでツールを追加・保存。
2. 「共有URLをコピー」または「共有」を押す。
3. その共有URLをモバイルで開き、ブックマークまたはホーム画面へ追加。

これによりGitHubのtools.jsonを毎回手で置換する必要はありません。

### 重要な仕様
GitHub Pagesは静的ホスティングなので、ブラウザからGitHubリポジトリのファイルを認証なしに書き換えることはできません。本版はサーバー書き込みを不要にするため、設定を共有URLへ埋め込む方式です。URLの #fragment は通常HTTPリクエストとしてサーバーへ送信されません。

ツール数が非常に増えるとURLが長くなるため、その段階ではGitHub API + Personal Access Token、GitHub Actions、またはFirebase/Supabase等のバックエンド方式への移行を推奨します。
