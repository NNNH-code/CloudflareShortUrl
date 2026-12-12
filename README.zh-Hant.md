# 短連結 · Cloudflare Worker + D1

[简体中文](README.md) | **繁體中文** | [English](README.en.md) | [日本語](README.ja.md)

<p>
  <a href="https://workers.cloudflare.com/"><img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <a href="https://developers.cloudflare.com/d1/"><img src="https://img.shields.io/badge/Database-D1%20%C2%B7%20SQLite-003682?logo=sqlite&logoColor=white" alt="Cloudflare D1"></a>
  <a href="https://github.com/NNNH-code/CloudflareShortUrl?tab=MIT-1-ov-file"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

一個跑在 Cloudflare Worker 上的短連結服務，資料存在 D1（SQLite）裡。支援自訂後綴、存取密碼、有效期限、點擊統計，內建一套視覺化控制台。全部邏輯都在單一 `worker.js` 中，沒有建置步驟，可以直接貼進 Cloudflare 控制台的編輯器部署。

**範例網站**：<https://f0x.in/>

## 功能

- **D1 儲存**：列表、搜尋、排序、分頁、統計全部下推到 SQL，連結數量成長不影響後台回應
- **短連結**：自訂後綴，或自動產生 6 位隨機後綴（去掉了 `0O1lI` 等易混淆字元）
- **密碼保護**：PBKDF2-SHA256 + 隨機鹽，最少 4 位，迭代次數可設定
- **有效期限**：1 小時 / 1 天 / 7 天 / 30 天 / 自訂 / 永久，過期回傳 410
- **點擊統計**：次數 + 最後一次造訪時間，非同步寫入，不拖慢跳轉；同一訪客 30 秒內只計一次
- **控制台**：搜尋、篩選、排序、分頁、彈窗新增與編輯、一鍵複製、刪除確認
- **使用者系統**：以使用者名稱註冊 / 登入，登入後進入「我的短連結」，只能查看、修改、刪除自己建立的連結；匿名建立仍然可用
- **管理員入口**：不在公開頁面展示，直接造訪 `/admin` 登入
- **使用者管理**：管理員控制台可搜尋、查看和刪除註冊使用者；連結列表會標註建立者（使用者名稱 / 管理員 / 訪客）
- **登入**：HMAC 簽章 + D1 工作階段記錄（可撤銷），HttpOnly / SameSite=Lax / 12 小時，寫入介面會驗證 Origin
- **安全**：CSP（含 nonce）、X-Frame-Options、HSTS、nosniff、Referrer-Policy、Permissions-Policy
- **限流**：建立 30 次/小時/IP（登入使用者 60 次/小時/使用者）、登入 10 次/10 分鐘/IP、註冊 5 次/小時/IP、密碼驗證 20 次/10 分鐘/IP+短連結
- **介面**：深色模式、行動版卡片式列表、Toast、骨架屏
- **多語言**：簡體中文 / 繁體中文 / English / 日本語，自動跟隨瀏覽器語言，也可手動切換
- **零依賴**：執行時不需要任何 npm 套件

## 截圖

介面截圖使用範例資料。

![首頁](docs/zh-Hant/preview-home.png)

![控制台](docs/zh-Hant/preview-admin.png)

<p>
  <img src="docs/zh-Hant/preview-mobile-home.png" width="300" alt="手機版首頁">
  <img src="docs/zh-Hant/preview-mobile.png" width="300" alt="手機版控制台">
</p>

## 快速開始

### 方式一：Cloudflare 控制台

1. **建立資料庫**：Dashboard → Storage & Databases → D1 → Create，名稱例如 `shortlinks`。
2. **建立資料表**：進入資料庫 → Console，把 `schema.sql` 的內容貼進去執行（依檔案順序執行；如果主控台只允許單一語句，就逐條執行）。
3. **綁定**：Worker → Settings → Bindings → 新增 **D1 database**，變數名稱填 `DB`。
4. **密鑰**：Worker → Settings → Variables and Secrets：
   - `ADMIN_PASSWORD`（必填，類型選 Secret）：後台登入密碼；
   - `SESSION_SECRET`（選填，建議）：工作階段簽章密鑰，32 位元以上隨機字串。不填則回退使用 `ADMIN_PASSWORD`。
5. **程式碼**：編輯程式碼 → 貼上 `worker.js` → Deploy，然後造訪 `/admin` 登入。

### 方式二：wrangler

```bash
npm install
npx wrangler login

npm run db:create          # 把輸出的 database_id 填進 wrangler.toml
npm run db:init            # 在遠端 D1 執行 schema.sql

npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET   # 選填

npm run deploy
```

### 本機開發

```bash
cp .dev.vars.example .dev.vars    # Windows: copy .dev.vars.example .dev.vars
npm run db:init:local
npm run dev
```

`.dev.vars` 已在 `.gitignore` 中，不會被提交。

## 設定

| 名稱 | 類型 | 必填 | 說明 |
| --- | --- | --- | --- |
| `DB` | D1 binding | 是 | D1 資料庫綁定，變數名稱必須是 `DB` |
| `ADMIN_PASSWORD` | Secret | 是 | 後台登入密碼 |
| `SESSION_SECRET` | Secret | 否 | 工作階段 Cookie 的 HMAC 密鑰，不填則用 `ADMIN_PASSWORD` 派生 |
| `PBKDF2_ITERATIONS` | Variable | 否 | 密碼雜湊迭代次數，範圍 10000–300000，預設 10000；越高越慢、越難暴力破解 |
| `SITE_UTC_OFFSET` | Variable | 否 | 後台「今天」統計使用的 UTC 偏移（分鐘），預設 480（UTC+8），範圍 -840–840 |

> 如果沒綁定 `DB`，頁面會直接顯示「還差一步：綁定 D1 資料庫」的設定提示，而不是白屏或報錯。

## 路由

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| `GET` | `/` | 產生頁 |
| `POST` | `/api/shorten` | 建立短連結，`{ url, slug?, password?, expiresAt? }`；攜帶有效使用者 Cookie 時自動歸屬目前使用者 |
| `GET` | `/:slug` | 跳轉 / 密碼頁 / 過期頁 / 404 |
| `POST` | `/check_password` | 驗證存取密碼（表單：`slug`、`password`） |
| `GET` | `/login` | 使用者登入頁 |
| `POST` | `/login` | 使用者登入 |
| `GET` | `/register` | 使用者註冊頁 |
| `POST` | `/register` | 使用者註冊 |
| `GET` | `/me` | 我的短連結（未登入導向 `/login`） |
| `POST` | `/logout` | 使用者登出 |
| `GET` | `/admin` | 管理員控制台（未登入顯示登入頁） |
| `POST` | `/admin/login` | 登入 |
| `POST` | `/admin/logout` | 登出 |

## 後台 API

以下介面都需要登入 Cookie，寫入操作會驗證 `Origin`，跨站請求回傳 403。

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| `GET` | `/admin/api/links` | 列表，參數 `page` `size` `q` `filter` `sort` |
| `POST` | `/admin/api/links` | 新增 |
| `PUT` | `/admin/api/links/:id` | 修改：`password` 省略表示保留原密碼，`null` 或空字串表示清除；`expiresAt` 省略表示保留原值，`null` 表示永久 |
| `DELETE` | `/admin/api/links/:id` | 刪除 |
| `GET` | `/admin/api/users` | 使用者列表，參數 `page` `size` `q` |
| `DELETE` | `/admin/api/users/:id` | 刪除使用者，連同其名下短連結、工作階段和歸屬記錄 |

`filter`：`all` / `active` / `expired` / `protected`；`sort`：`new` / `old` / `clicks`。

> 後台彈窗裡：新增留空表示公開存取；編輯留空表示保留原密碼；勾選「移除存取密碼」表示清空，並優先於密碼輸入框。

連結列表回傳 `creatorType`（`user` / `admin` / `guest`）和 `ownerUsername`，控制台會在連結下方顯示建立者標籤。


已過期的連結仍可修改目標網址、後綴、密碼等欄位；只要不改變原過期時間，伺服端不會因為連結已過期而拒絕編輯。

## 使用者 API

使用者介面使用獨立的 `sl_user` Cookie，需先註冊或登入；寫入操作會驗證 `Origin`，跨站請求回傳 403。

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| `GET` | `/api/my/links` | 只列出目前使用者的連結，參數同後台列表 |
| `POST` | `/api/my/links` | 新增並歸屬目前使用者 |
| `PUT` | `/api/my/links/:id` | 修改自己的連結；不屬於目前使用者時回傳 404 |
| `DELETE` | `/api/my/links/:id` | 刪除自己的連結；不屬於目前使用者時回傳 404 |

歸屬關係由伺服端工作階段決定，請求內容傳 `ownerId` 不會生效。匿名建立仍然可用，匿名連結沒有歸屬使用者，只能由管理員管理。

## 資料表

- `links`：短連結主體
- `sessions`：管理員工作階段
- `users`：一般使用者帳號
- `user_sessions`：一般使用者工作階段
- `link_owners`：連結與使用者的歸屬關係
- `link_admins`：管理員在控制台建立的連結標記
- `rate_limits`：登入、註冊和建立介面的限流計數

## 多語言

預設簡體中文，同時支援 `zh-Hant`（繁體中文，含 `zh-Hant-*` 變體）、`en`（English）、`ja`（日本語）。

語言依以下順序判定，命中即停：

1. 網址參數 `?lang=en`（選擇後寫入一年期 Cookie `sl_lang`）
2. Cookie `sl_lang`
3. 請求標頭 `Accept-Language`
4. 預設 `zh-Hans`

切換器在首頁頁尾、登入頁底部、控制台頂欄和各種狀態頁底部。頁面先以中文渲染，再由內嵌腳本依字典就地替換文字並同步 `<html lang>`；關閉 JavaScript 時回退為中文。

文案集中在 `worker.js` 頂部的 `DICT`（鍵為中文原文），帶變數的動態文案（如「42 次點擊」「3 分鐘前」）在 `RULES` 中以正規表示式比對。要新增語言，在 `LANGS`、`LANG_LABEL` 裡加上語言代碼，再為 `DICT` 的每條文案補上譯文即可。

## 常用指令

| 指令 | 作用 |
| --- | --- |
| `npm run dev` | 本機啟動（讀取 `.dev.vars`） |
| `npm run deploy` | 部署到 Cloudflare |
| `npm run db:init` | 在遠端 D1 執行 `schema.sql` |
| `npm run db:init:local` | 在本機 D1 執行 `schema.sql` |
| `npm run db:cleanup` | 刪除過期連結、過期工作階段、24 小時前的限流、孤立歸屬和管理員建立標記 |
| `npm run tail` | 即時查看線上日誌 |
| `npm run check` | 語法檢查 |

## 常見問題

**開啟首頁顯示「還差一步：綁定 D1 資料庫」**
Worker 沒有綁定名為 `DB` 的 D1，去 Settings → Bindings 新增。

**登入頁提示未設定 `ADMIN_PASSWORD`**
這個 Secret 還沒設定，新增後重新部署即可。

**忘記後台密碼**
在 Worker 設定裡重設 `ADMIN_PASSWORD`；如果同時換了 `SESSION_SECRET`，所有已登入的工作階段會立即失效。

**提示「請求過於頻繁，請稍後再試」**
觸發了限流。依回應中的 `Retry-After` 等待即可；閾值在 `worker.js` 頂部常數中調整。

## 目錄結構

```text
.
├── worker.js              # 全部邏輯：路由、多語言字典、頁面、D1 讀寫
├── schema.sql             # D1 建表語句
├── cleanup.sql            # 清理過期連結、工作階段、限流、孤立歸屬和管理員建立標記
├── wrangler.toml          # 部署設定
├── package.json           # npm scripts
├── .dev.vars.example      # 本機開發變數範例
├── docs/                  # 截圖（依語言分目錄）
└── .github/workflows/     # CI：語法檢查
```

## License

[MIT](LICENSE)
