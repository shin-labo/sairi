# 伊藤沙莉 非公式ファンページ（スターター）

ファンによる非公式サイトです。本人・所属事務所・関係各社とは関係ありません。
写真・映像・記事本文は掲載せず、作品情報と更新情報へのリンクだけを扱います。

## 構成

```
index.html            トップ（今日の出演 / 更新情報 / テレビ出演 / 作品 / プロフィール / 史織の部屋）
guidelines.html       ガイドライン
assets/style.css      見た目
assets/app.js         今日の出演・テレビ出演・更新情報・作品一覧の描画
data/updates.json     更新情報（自動更新される）
data/tv.json          テレビ出演情報（自動更新される）
data/tv_extra.json    放送局の告知から手で足した放送（tv.jsonは毎朝上書きされるため別ファイル）
data/stage.json       舞台（演劇）の予定（手で追加。自動取得はなく、上書きされない）
data/streaming.json   配信情報（Huluは自動取得、他は検索リンク）
data/podcasts.json    ラジオ・ポッドキャスト（お互いさまっすの最新回を自動取得）
data/seen.json        重複チェック用（自動生成）
config/feeds.json     収集元の設定
scripts/collect.py    更新情報の収集スクリプト（標準ライブラリのみ）
scripts/tv.py         テレビ出演情報の取得（所属事務所の公式スケジュールから）
scripts/streaming.py  配信情報の取得（Huluの出演作品ページ）
scripts/podcasts.py   ポッドキャストの最新回（公開RSSから）
.github/workflows/updates.yml  毎朝6時に収集してコミット
```

## 公開の手順（無料）

1. GitHubで新しいリポジトリを作る（Public でOK）。
2. このフォルダの中身をpushする。
3. リポジトリの Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `/(root)` にする。
4. 数十秒で `https://<ユーザー名>.github.io/<リポジトリ名>/` が公開される。
5. 独自ドメインを使う場合：Pages の Custom domain に取得したドメインを入力し、DNSにCNAME（`<ユーザー名>.github.io`）を追加。HTTPSは自動。

ドメイン代の目安：年1,000〜1,500円（.com / .jp など）。ホスティングとCIは無料枠で足ります。

## 更新情報の自動化

- GitHub Actions が毎日 06:00 JST に `scripts/collect.py` を実行し、`data/updates.json` を更新してコミットします。
- 収集元は `config/feeds.json`。GoogleニュースのRSSを既定で入れています。
- テレビ出演は `scripts/tv.py` が所属事務所の公式ページの「テレビ」欄を毎朝読み取り、番組名・局・日時だけを `data/tv.json` に保存します（本文や画像は取得しません）。
- 未来の放送予定は更新情報には入れません（`collect.py` と `grok_x.py` が今日より後の日付を捨てます）。放送予定は「今日の出演情報」と「テレビ出演」で扱います。
- サイト上部の「今日の出演情報」は、`data/tv.json` と `data/tv_extra.json` から今日（JST）の放送を拾い、無ければ次回の予定を出します。
- 公式サイトにRSSがない場合は、変更検知サービス（changedetection.io など）でRSS化したURLを `sources` に追加してください。
- Discord通知を使う場合：リポジトリの Settings → Secrets and variables → Actions に `DISCORD_WEBHOOK` を登録します（Discordのチャンネル設定 → 連携サービス → ウェブフックでURLを取得）。

### 自動で拾えるもの / 拾えないもの

| 対象 | 自動化 | 補足 |
| --- | --- | --- |
| 公式サイトの更新、ニュース記事 | ○（RSS経由） | RSSがないサイトは変更検知でRSS化 |
| テレビ出演（番組名・局・日時） | ○（事務所公式から取得） | 民放各局の番組表はAPIがなく、地域差もあるため公式発表ベース |
| Huluの配信作品 | ○（出演作品ページから取得） | 作品名とリンクのみ |
| Netflix / Prime Video / U-NEXT | ×（検索リンクのみ） | 公開APIがないため、各サービスの検索ページへリンク |
| ポッドキャストの最新回 | ○（お互いさまっすは公開RSS） | saireek channelは2026年6月終了のためリンクのみ |
| Xの投稿 | △（有料API） | 2026年2月から従量課金。読み取り1件0.005ドル程度。検索は直近7日 |
| YouTubeの新着 | ○（チャンネルRSS） | `https://www.youtube.com/feeds/videos.xml?channel_id=...` |
| Instagramの投稿 | × | APIで任意アカウントを検索できない。スクレイピングは規約違反 |
| 他の俳優の投稿への写り込み | × | 手動確認。共演者・事務所・作品公式アカウントをリスト化して見る運用 |

## ローカル確認

```bash
python3 -m http.server 8000
# http://localhost:8000/
```

`data/updates.json` が読めない環境（file:// で直接開いた場合など）では、`index.html` に埋め込んだ予備データを表示します。

## 手動で残る作業

- コメント・Discordのモデレーション（承認制）
- Instagramの写り込み確認
- 作品情報の追加・修正（`assets/app.js` の `WORKS`）
- 掲載削除の依頼対応

## 注意

- 公式写真・ロゴ・記事本文の転載はしないでください。
- 収集した記事は見出しとリンクのみを表示し、本文は転載しません。
- 掲載内容に問題があれば、速やかに削除します。
