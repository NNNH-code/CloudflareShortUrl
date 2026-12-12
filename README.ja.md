# 短縮リンク · Cloudflare Worker + D1

[简体中文](README.md) | [繁體中文](README.zh-Hant.md) | [English](README.en.md) | **日本語**

<p>
  <a href="https://workers.cloudflare.com/"><img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <a href="https://developers.cloudflare.com/d1/"><img src="https://img.shields.io/badge/Database-D1%20%C2%B7%20SQLite-003682?logo=sqlite&logoColor=white" alt="Cloudflare D1"></a>
  <a href="https://github.com/NNNH-code/CloudflareShortUrl?tab=MIT-1-ov-file"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

Cloudflare Worker 上で動く URL 短縮サービスです。データは D1（SQLite）に保存します。カスタムスラッグ、アクセスパスワード、有効期限、クリック統計に対応し、管理コンソールも付属します。ロジックはすべて単一の `worker.js` にあり、ビルド不要で Cloudflare ダッシュボードのエディタに貼り付けるだけでデプロイできます。

**デモサイト**：<https://f0x.in/>

## 機能

- **D1 ストレージ**：一覧・検索・並べ替え・ページング・統計をすべて SQL 側で処理するため、リンクが増えても管理画面の応答は変わりません
- **短縮リンク**：カスタムスラッグ、または 6 文字のランダムスラッグを自動生成（`0O1lI` など紛らわしい文字は除外）
- **パスワード保護**：PBKDF2-SHA256 + ランダムソルト、最低 4 文字、反復回数は設定可能
- **有効期限**：1 時間 / 1 日 / 7 日 / 30 日 / カスタム / 無期限。期限切れは 410 を返します
- **クリック統計**：回数と最終アクセス日時を非同期で記録し、リダイレクトを遅らせません。同じ訪問者は 30 秒に 1 回だけ計測します
- **コンソール**：検索・絞り込み・並べ替え・ページング・モーダルでの作成と編集・ワンクリックコピー・削除確認
- **ユーザー機能**：ユーザー名で登録・ログインし、ログイン後は「マイリンク」で自分が作成したリンクのみ表示・編集・削除できます。匿名作成も引き続き可能
- **管理者入口**：公開ページには置かず、`/admin` に直接アクセスしてログイン
- **ユーザー管理**：管理者コンソールで登録ユーザーを検索・確認・削除でき、各リンクには作成者（ユーザー名 / 管理者 / ゲスト）が表示されます
- **ログイン**：HMAC 署名 + D1 のセッション記録（失効可能）。HttpOnly / SameSite=Lax / 12 時間。書き込み API は `Origin` を検証
- **セキュリティ**：nonce 付き CSP、X-Frame-Options、HSTS、nosniff、Referrer-Policy、Permissions-Policy
- **レート制限**：作成 30 回/時/IP（ログイン済みユーザーは 60 回/時/ユーザー）、ログイン 10 回/10 分/IP、登録 5 回/時/IP、パスワード確認 20 回/10 分/IP+スラッグ
- **UI**：ダークモード、モバイル向けカード表示、トースト、スケルトン
- **多言語**：简体中文 / 繁體中文 / English / 日本語。ブラウザの言語に自動追従し、手動切り替えも可能
- **依存ゼロ**：実行時に npm パッケージは不要

## スクリーンショット

スクリーンショットはサンプルデータを使用しています。

![トップページ](docs/ja/preview-home.png)

![コンソール](docs/ja/preview-admin.png)

<p>
  <img src="docs/ja/preview-mobile-home.png" width="300" alt="モバイル版トップページ">
  <img src="docs/ja/preview-mobile.png" width="300" alt="モバイル版コンソール">
</p>

## クイックスタート

### 方法 1：Cloudflare ダッシュボード

1. **データベース作成**：Dashboard → Storage & Databases → D1 → Create。名前は例として `shortlinks`。
2. **テーブル作成**：データベースを開き → Console で `schema.sql` の内容を貼り付けて実行（ファイルの順番どおりに実行。コンソールが 1 文ずつしか受け付けない場合は 1 文ずつ実行してください）。
3. **バインディング**：Worker → Settings → Bindings → **D1 database** を追加し、変数名を `DB` にします。
4. **シークレット**：Worker → Settings → Variables and Secrets：
   - `ADMIN_PASSWORD`（必須、種類は Secret）：管理画面のログインパスワード；
   - `SESSION_SECRET`（任意、推奨）：セッション署名キー。32 文字以上のランダム文字列。未設定の場合は `ADMIN_PASSWORD` から導出されます。
5. **コード**：Edit code → `worker.js` を貼り付け → Deploy。その後 `/admin` にアクセスしてログインします。

### 方法 2：wrangler

```bash
npm install
npx wrangler login

npm run db:create          # 出力された database_id を wrangler.toml に記入
npm run db:init            # リモートの D1 で schema.sql を実行

npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET   # 任意

npm run deploy
```

### ローカル開発

```bash
cp .dev.vars.example .dev.vars    # Windows: copy .dev.vars.example .dev.vars
npm run db:init:local
npm run dev
```

`.dev.vars` は `.gitignore` に含まれているため、コミットされません。

## 設定

| 名前 | 種類 | 必須 | 説明 |
| --- | --- | --- | --- |
| `DB` | D1 binding | はい | D1 データベースのバインディング。変数名は `DB` 必須 |
| `ADMIN_PASSWORD` | Secret | はい | 管理画面のログインパスワード |
| `SESSION_SECRET` | Secret | いいえ | セッション Cookie の HMAC キー。未設定なら `ADMIN_PASSWORD` から導出 |
| `PBKDF2_ITERATIONS` | Variable | いいえ | パスワードハッシュの反復回数。10000–300000、既定 10000。高いほど遅く、総当たり攻撃に強くなります |
| `SITE_UTC_OFFSET` | Variable | いいえ | 管理画面の「今日」統計に使う UTC オフセット（分）。既定 480（UTC+8）、範囲 -840–840 |

> `DB` が未バインドの場合、白画面やエラーではなく「あと一歩：D1 データベースをバインドしてください」という設定案内を表示します。

## ルート

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/` | 生成ページ |
| `POST` | `/api/shorten` | 短縮リンクを作成、`{ url, slug?, password?, expiresAt? }`。有効なユーザー Cookie があれば現在のユーザーに紐づきます |
| `GET` | `/:slug` | リダイレクト / パスワードページ / 期限切れページ / 404 |
| `POST` | `/check_password` | アクセスパスワードを検証（フォーム：`slug`、`password`） |
| `GET` | `/login` | ユーザーログインページ |
| `POST` | `/login` | ユーザーログイン |
| `GET` | `/register` | ユーザー登録ページ |
| `POST` | `/register` | ユーザー登録 |
| `GET` | `/me` | マイリンク（未ログイン時は `/login` へ） |
| `POST` | `/logout` | ユーザーログアウト |
| `GET` | `/admin` | 管理者コンソール（未ログイン時はログインページ） |
| `POST` | `/admin/login` | ログイン |
| `POST` | `/admin/logout` | ログアウト |

## 管理 API

以下の API はすべてログイン Cookie が必要です。書き込み操作は `Origin` を検証し、クロスサイトリクエストは 403 を返します。

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/admin/api/links` | 一覧。パラメータ `page` `size` `q` `filter` `sort` |
| `POST` | `/admin/api/links` | 作成 |
| `PUT` | `/admin/api/links/:id` | 更新：`password` を省略すると現在のパスワードを保持、`null` または空文字で解除。`expiresAt` を省略すると現在値を保持、`null` で無期限 |
| `DELETE` | `/admin/api/links/:id` | 削除 |
| `GET` | `/admin/api/users` | ユーザー一覧。パラメータ `page` `size` `q` |
| `DELETE` | `/admin/api/users/:id` | ユーザーを削除。そのユーザーのリンク、セッション、所有関係も削除 |

`filter`：`all` / `active` / `expired` / `protected`；`sort`：`new` / `old` / `clicks`。

> 管理画面のダイアログでは、新規作成時にパスワードを空欄にすると公開、編集時に空欄にすると現在のパスワードを維持します。「パスワードを削除」にチェックすると消去され、入力欄より優先されます。

リンク一覧は `creatorType`（`user` / `admin` / `guest`）と `ownerUsername` を返し、コンソールでは slug の下に作成者ラベルを表示します。


期限切れのリンクでも、リンク先 URL・スラッグ・パスワードなどは編集できます。元の有効期限を変更しない限り、期限切れを理由に編集が拒否されることはありません。

## ユーザー API

ユーザー API は専用の `sl_user` Cookie を使い、登録またはログインが必要です。書き込み操作は `Origin` を検証し、クロスサイトリクエストは 403 を返します。

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/api/my/links` | 現在のユーザーのリンクのみ一覧表示。パラメータは管理 API と同じ |
| `POST` | `/api/my/links` | 現在のユーザーに紐づくリンクを作成 |
| `PUT` | `/api/my/links/:id` | 自分のリンクを更新。他人のリンクは 404 |
| `DELETE` | `/api/my/links/:id` | 自分のリンクを削除。他人のリンクは 404 |

所有者は必ず検証済みのサーバーセッションから決まります。リクエスト本文の `ownerId` は無視されます。匿名作成も可能ですが、匿名リンクには所有者がなく、管理者だけが管理できます。

## データテーブル

- `links`：短縮リンク本体
- `sessions`：管理者セッション
- `users`：ユーザーアカウント
- `user_sessions`：ユーザーセッション
- `link_owners`：リンクとユーザーの所有関係
- `link_admins`：管理者コンソールから作成されたリンクの印
- `rate_limits`：ログイン・登録・作成 API のレート制限カウンター

## 多言語

既定は简体中文で、`zh-Hant`（繁體中文、`zh-Hant-*` 系を含む）、`en`（English）、`ja`（日本語）にも対応しています。

言語は次の順で判定され、最初に一致したものが使われます：

1. URL パラメータ `?lang=en`（選択すると 1 年間有効な Cookie `sl_lang` を書き込み）
2. Cookie `sl_lang`
3. リクエストヘッダー `Accept-Language`
4. 既定値 `zh-Hans`

切り替えはトップページのフッター、ログインページ下部、コンソール上部バー、各種ステータスページ下部にあります。ページはいったん中国語でレンダリングされ、インラインスクリプトが辞書に従ってテキストを置換し `<html lang>` を同期します。JavaScript を無効にすると中国語のまま表示されます。

文言は `worker.js` 冒頭の `DICT` にまとまっています（キーは中国語の原文）。変数を含む動的な文言（「42 回クリック」「3 分前」など）は `RULES` の正規表現で処理します。言語を追加するには、`LANGS` と `LANG_LABEL` に言語コードを追加し、`DICT` の各項目に訳文を入れてください。

## コマンド

| コマンド | 説明 |
| --- | --- |
| `npm run dev` | ローカル起動（`.dev.vars` を読み込み） |
| `npm run deploy` | Cloudflare へデプロイ |
| `npm run db:init` | リモート D1 で `schema.sql` を実行 |
| `npm run db:init:local` | ローカル D1 で `schema.sql` を実行 |
| `npm run db:cleanup` | 期限切れリンク、期限切れセッション、24 時間より古いレート制限、孤立した所有関係、管理者作成リンクの印を削除 |
| `npm run tail` | 本番ログをリアルタイム表示 |
| `npm run check` | 構文チェック |

## FAQ

**トップページに「あと一歩：D1 データベースをバインドしてください」と出る**
`DB` という名前で D1 がバインドされていません。Settings → Bindings で追加してください。

**ログインページに `ADMIN_PASSWORD` が未設定と出る**
この Secret がまだ設定されていません。追加して再デプロイしてください。

**管理画面のパスワードを忘れた**
Worker の設定で `ADMIN_PASSWORD` を再設定してください。同時に `SESSION_SECRET` を変更すると、ログイン中のセッションはすべて即座に無効になります。

**「リクエストが多すぎます。しばらくしてから再試行してください」と表示される**
レート制限に達しています。応答の `Retry-After` の時間だけ待ってください。しきい値は `worker.js` 冒頭の定数で変更できます。

## ディレクトリ構成

```text
.
├── worker.js              # すべてのロジック：ルーティング、多言語辞書、ページ、D1 アクセス
├── schema.sql             # D1 スキーマ
├── cleanup.sql            # 期限切れリンク、セッション、レート制限、孤立した所有関係、管理者作成リンクの印を削除
├── wrangler.toml          # デプロイ設定
├── package.json           # npm scripts
├── .dev.vars.example      # ローカル開発用変数の例
├── docs/                  # スクリーンショット（言語ごと）
└── .github/workflows/     # CI：構文チェック
```

## ライセンス

[MIT](LICENSE)
