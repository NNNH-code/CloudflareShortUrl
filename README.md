# 短链接 · Cloudflare Worker + D1

**简体中文** | [繁體中文](README.zh-Hant.md) | [English](README.en.md) | [日本語](README.ja.md)

<p>
  <a href="https://workers.cloudflare.com/"><img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <a href="https://developers.cloudflare.com/d1/"><img src="https://img.shields.io/badge/Database-D1%20%C2%B7%20SQLite-003682?logo=sqlite&logoColor=white" alt="Cloudflare D1"></a>
  <a href="https://github.com/NNNH-code/CloudflareShortUrl?tab=MIT-1-ov-file"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

一个跑在 Cloudflare Worker 上的短链接服务，数据存在 D1（SQLite）里。支持自定义后缀、访问密码、有效期、点击统计，自带一套可视化控制台。全部逻辑在单个 `worker.js` 中，没有构建步骤，可以直接粘进 Cloudflare 控制台的编辑器部署。

**示例站点**：<https://f0x.in/>

## 特性

- **D1 存储**：列表、搜索、排序、分页、统计全部下推到 SQL，链接数量增长不影响后台响应
- **短链**：自定义后缀，或自动生成 6 位随机后缀（去掉了 `0O1lI` 等易混字符）
- **密码保护**：PBKDF2-SHA256 + 随机盐，最少 4 位，迭代次数可配置
- **有效期**：1 小时 / 1 天 / 7 天 / 30 天 / 自定义 / 永久，过期返回 410
- **点击统计**：次数 + 最后一次访问时间，异步写入，不拖慢跳转；同一访客 30 秒内只计一次
- **控制台**：搜索、筛选、排序、分页、弹窗新建与编辑、一键复制、删除确认
- **用户系统**：用户名注册 / 登录，登录后进入「我的短链」，只能查看、修改、删除自己创建的链接；匿名创建仍然可用
- **管理员入口**：不在公开页面展示，直接访问 `/admin` 登录
- **用户管理**：管理员控制台可搜索、查看和删除注册用户；链接列表会标注创建者（用户名 / 管理员 / 游客）
- **登录**：HMAC 签名 + D1 会话记录（可吊销），HttpOnly / SameSite=Lax / 12 小时，写接口校验 Origin
- **安全**：CSP（含 nonce）、X-Frame-Options、HSTS、nosniff、Referrer-Policy、Permissions-Policy
- **限流**：创建 30 次/小时/IP（登录用户 60 次/小时/用户）、登录 10 次/10 分钟/IP、注册 5 次/小时/IP、密码校验 20 次/10 分钟/IP+短链
- **界面**：深色模式、移动端卡片式列表、Toast、骨架屏
- **多语言**：简体中文 / 繁體中文 / English / 日本語，自动跟随浏览器语言，也可手动切换
- **零依赖**：运行时不需要任何 npm 包

## 截图

界面截图使用示例数据。

![首页](docs/preview-home.png)

![控制台](docs/preview-admin.png)

<p>
  <img src="docs/preview-mobile-home.png" width="300" alt="手机端首页">
  <img src="docs/preview-mobile.png" width="300" alt="手机端控制台">
</p>

## 快速开始

### 方式一：Cloudflare 控制台

1. **建库**：Dashboard → Storage & Databases → D1 → Create，名字例如 `shortlinks`。
2. **建表**：进入数据库 → Console，把 `schema.sql` 的内容粘进去执行（按文件顺序执行；如果控制台只允许单条语句，就逐条运行）。
3. **绑定**：Worker → Settings → Bindings → 添加 **D1 database**，变量名填 `DB`。
4. **密钥**：Worker → Settings → Variables and Secrets：
   - `ADMIN_PASSWORD`（必填，类型选 Secret）：后台登录密码；
   - `SESSION_SECRET`（可选，建议）：会话签名密钥，32 位以上随机串。不填则回退用 `ADMIN_PASSWORD`。
5. **代码**：编辑代码 → 粘贴 `worker.js` → Deploy，然后访问 `/admin` 登录。

### 方式二：wrangler

```bash
npm install
npx wrangler login

npm run db:create          # 把输出的 database_id 填进 wrangler.toml
npm run db:init            # 在远端 D1 执行 schema.sql

npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET   # 可选

npm run deploy
```

### 本地开发

```bash
cp .dev.vars.example .dev.vars    # Windows: copy .dev.vars.example .dev.vars
npm run db:init:local
npm run dev
```

`.dev.vars` 已在 `.gitignore` 中，不会被提交。

## 配置

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `DB` | D1 binding | 是 | D1 数据库绑定，变量名必须是 `DB` |
| `ADMIN_PASSWORD` | Secret | 是 | 后台登录密码 |
| `SESSION_SECRET` | Secret | 否 | 会话 Cookie 的 HMAC 密钥，不填则用 `ADMIN_PASSWORD` 派生 |
| `PBKDF2_ITERATIONS` | Variable | 否 | 密码哈希迭代次数，范围 10000–300000，默认 10000；越高越慢、越难暴力破解 |
| `SITE_UTC_OFFSET` | Variable | 否 | 后台“今天”统计使用的 UTC 偏移（分钟），默认 480（UTC+8），范围 -840–840 |

> 如果没绑定 `DB`，页面会直接显示"还差一步：绑定 D1 数据库"的配置提示，而不是白屏或报错。

## 路由

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/` | 生成页 |
| `POST` | `/api/shorten` | 创建短链，`{ url, slug?, password?, expiresAt? }`；携带有效用户 Cookie 时自动归属当前用户 |
| `GET` | `/:slug` | 跳转 / 密码页 / 过期页 / 404 |
| `POST` | `/check_password` | 校验访问密码（表单：`slug`、`password`） |
| `GET` | `/login` | 用户登录页 |
| `POST` | `/login` | 用户登录 |
| `GET` | `/register` | 用户注册页 |
| `POST` | `/register` | 用户注册 |
| `GET` | `/me` | 我的短链（未登录跳转 `/login`） |
| `POST` | `/logout` | 用户退出 |
| `GET` | `/admin` | 管理员控制台（未登录显示登录页） |
| `POST` | `/admin/login` | 登录 |
| `POST` | `/admin/logout` | 退出 |

## 后台 API

以下接口都需要登录 Cookie，写操作会校验 `Origin`，跨站请求返回 403。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/admin/api/links` | 列表，参数 `page` `size` `q` `filter` `sort` |
| `POST` | `/admin/api/links` | 新建 |
| `PUT` | `/admin/api/links/:id` | 修改：`password` 省略表示保留原密码，`null` 或空串表示清除；`expiresAt` 省略表示保留原值，`null` 表示永久 |
| `DELETE` | `/admin/api/links/:id` | 删除 |
| `GET` | `/admin/api/users` | 用户列表，参数 `page` `size` `q` |
| `DELETE` | `/admin/api/users/:id` | 删除用户，连同其名下短链、会话和归属记录 |

`filter`：`all` / `active` / `expired` / `protected`；`sort`：`new` / `old` / `clicks`。

> 后台弹窗里：新建留空表示公开访问；编辑留空表示保留原密码；勾选“移除访问密码”表示清空，并优先于密码输入框。

链接列表返回 `creatorType`（`user` / `admin` / `guest`）和 `ownerUsername`，控制台会在链接下方显示创建者标签。


已过期的链接仍可修改目标地址、后缀、密码等字段；只要不改变原过期时间，服务端不会因为链接已过期而拒绝编辑。

## 用户 API

用户接口使用独立的 `sl_user` Cookie，需先注册或登录；写操作会校验 `Origin`，跨站请求返回 403。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/my/links` | 只列出当前用户的链接，参数同后台列表 |
| `POST` | `/api/my/links` | 新建并归属当前用户 |
| `PUT` | `/api/my/links/:id` | 修改自己的链接；不属于当前用户时返回 404 |
| `DELETE` | `/api/my/links/:id` | 删除自己的链接；不属于当前用户时返回 404 |

归属关系由服务端会话决定，请求体里传 `ownerId` 不会生效。匿名创建仍然可用，匿名链接没有归属用户，只能由管理员管理。

## 数据表

- `links`：短链接主体
- `sessions`：管理员会话
- `users`：普通用户账号
- `user_sessions`：普通用户会话
- `link_owners`：链接与用户的归属关系
- `link_admins`：管理员在控制台创建的链接标记
- `rate_limits`：登录、注册和创建接口的限流计数

## 多语言

默认简体中文，同时支持 `zh-Hant`（繁體中文，含 `zh-Hant-*` 变体）、`en`（English）、`ja`（日本語）。

语言按以下顺序判定，命中即停：

1. 网址参数 `?lang=en`（选择后写一年期 Cookie `sl_lang`）
2. Cookie `sl_lang`
3. 请求头 `Accept-Language`
4. 默认 `zh-Hans`

切换器在首页页脚、登录页底部、控制台顶栏和各类状态页底部。页面先按中文渲染，再由内联脚本按字典就地替换文本并同步 `<html lang>`；关闭 JavaScript 时回退为中文。

文案集中在 `worker.js` 顶部的 `DICT`（键为中文原文），带变量的动态文案（如"42 次点击""3 分钟前"）在 `RULES` 中用正则匹配。要新增语言，在 `LANGS`、`LANG_LABEL` 里加上语言代码，再给 `DICT` 的每条文案补上译文即可。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地启动（读取 `.dev.vars`） |
| `npm run deploy` | 部署到 Cloudflare |
| `npm run db:init` | 在远端 D1 执行 `schema.sql` |
| `npm run db:init:local` | 在本地 D1 执行 `schema.sql` |
| `npm run db:cleanup` | 删除过期链接、过期会话、24 小时前的限流、孤立归属和管理员创建标记 |
| `npm run tail` | 实时查看线上日志 |
| `npm run check` | 语法检查 |

## 常见问题

**打开首页显示"还差一步：绑定 D1 数据库"**
Worker 没有绑定名为 `DB` 的 D1，去 Settings → Bindings 添加。

**登录页提示没配置 `ADMIN_PASSWORD`**
这个 Secret 还没设置，添加后重新部署即可。

**忘记后台密码**
在 Worker 设置里重设 `ADMIN_PASSWORD`；如果同时换了 `SESSION_SECRET`，所有已登录会话会立即失效。

**提示“请求过于频繁，请稍后再试”**
触发了限流。按响应里的 `Retry-After` 等待即可；阈值在 `worker.js` 顶部常量中调整。

## 目录结构

```text
.
├── worker.js              # 全部逻辑：路由、多语言字典、页面、D1 读写
├── schema.sql             # D1 建表语句
├── cleanup.sql            # 清理过期链接、会话、限流、孤立归属和管理员创建标记
├── wrangler.toml          # 部署配置
├── package.json           # npm scripts
├── .dev.vars.example      # 本地开发变量示例
├── docs/                  # 截图（按语言分目录）
└── .github/workflows/     # CI：语法检查
```

## License

[MIT](LICENSE)
