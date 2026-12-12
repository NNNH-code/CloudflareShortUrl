# Short Links · Cloudflare Worker + D1

[简体中文](README.md) | [繁體中文](README.zh-Hant.md) | **English** | [日本語](README.ja.md)

<p>
  <a href="https://workers.cloudflare.com/"><img src="https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers"></a>
  <a href="https://developers.cloudflare.com/d1/"><img src="https://img.shields.io/badge/Database-D1%20%C2%B7%20SQLite-003682?logo=sqlite&logoColor=white" alt="Cloudflare D1"></a>
  <a href="https://github.com/NNNH-code/CloudflareShortUrl?tab=MIT-1-ov-file"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

A URL shortener running on Cloudflare Workers with data stored in D1 (SQLite). It supports custom slugs, access passwords, expiry and click analytics, and ships with a visual admin console. All logic lives in a single `worker.js` — no build step, so you can paste it straight into the Cloudflare dashboard editor and deploy.

**Live demo**: <https://f0x.in/>

## Features

- **D1 storage**: listing, search, sorting, pagination and stats are pushed down to SQL, so the console stays fast as links grow
- **Short links**: custom slug, or an auto-generated 6-character slug (ambiguous characters like `0O1lI` removed)
- **Password protection**: PBKDF2-SHA256 with a random salt, minimum 4 characters, configurable iteration count
- **Expiry**: 1 hour / 1 day / 7 days / 30 days / custom / never; expired links return 410
- **Click analytics**: count plus last-visit time, written asynchronously so redirects stay fast; the same visitor is counted once per 30 seconds
- **Console**: search, filter, sort, pagination, modal create/edit, one-click copy, delete confirmation
- **User accounts**: username registration and sign-in; signed-in users get a personal "My links" console and can only view, edit or delete their own links; anonymous creation remains available
- **Admin entry**: not exposed on public pages; visit `/admin` directly to sign in
- **User management**: the admin console can search, inspect and delete registered users; every link is labelled with its creator (username / admin / guest)
- **Login**: HMAC signature plus a D1 session record that can be revoked; HttpOnly / SameSite=Lax / 12 hours; write endpoints validate `Origin`
- **Security**: CSP with nonces, X-Frame-Options, HSTS, nosniff, Referrer-Policy and Permissions-Policy
- **Rate limits**: 30 creates/hour/IP (60/hour/user for signed-in users), 10 logins/10 minutes/IP, 5 registrations/hour/IP, 20 password checks/10 minutes/IP+slug
- **UI**: dark mode, mobile card layout, toasts, skeleton screens
- **i18n**: Simplified Chinese / Traditional Chinese / English / Japanese, follows the browser language or can be switched manually
- **Zero dependencies**: no npm packages at runtime

## Screenshots

Screenshots use sample data.

![Landing page](docs/en/preview-home.png)

![Console](docs/en/preview-admin.png)

<p>
  <img src="docs/en/preview-mobile-home.png" width="300" alt="Mobile landing page">
  <img src="docs/en/preview-mobile.png" width="300" alt="Mobile console">
</p>

## Quick start

### Option 1: Cloudflare dashboard

1. **Create the database**: Dashboard → Storage & Databases → D1 → Create, e.g. `shortlinks`.
2. **Create the tables**: open the database → Console, paste the contents of `schema.sql` and run it (run the file in order; if the console only accepts one statement at a time, run them one by one).
3. **Bind**: Worker → Settings → Bindings → add **D1 database**, variable name `DB`.
4. **Secrets**: Worker → Settings → Variables and Secrets:
   - `ADMIN_PASSWORD` (required, type Secret): console login password;
   - `SESSION_SECRET` (optional, recommended): session signing key, a random string of 32+ characters. Falls back to `ADMIN_PASSWORD` if unset.
5. **Code**: Edit code → paste `worker.js` → Deploy, then open `/admin` to sign in.

### Option 2: wrangler

```bash
npm install
npx wrangler login

npm run db:create          # put the printed database_id into wrangler.toml
npm run db:init            # run schema.sql against the remote D1

npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET   # optional

npm run deploy
```

### Local development

```bash
cp .dev.vars.example .dev.vars    # Windows: copy .dev.vars.example .dev.vars
npm run db:init:local
npm run dev
```

`.dev.vars` is listed in `.gitignore` and won't be committed.

## Configuration

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `DB` | D1 binding | Yes | D1 database binding; the variable name must be `DB` |
| `ADMIN_PASSWORD` | Secret | Yes | Console login password |
| `SESSION_SECRET` | Secret | No | HMAC key for the session cookie; derived from `ADMIN_PASSWORD` if unset |
| `PBKDF2_ITERATIONS` | Variable | No | Password hash iterations, 10000–300000, default 10000; higher is slower and harder to brute-force |
| `SITE_UTC_OFFSET` | Variable | No | UTC offset in minutes used for the console's "today" stats, default 480 (UTC+8), range -840–840 |

> If `DB` isn't bound, the page shows a "one more step: bind a D1 database" setup hint instead of a blank page or an error.

## Routes

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Landing page |
| `POST` | `/api/shorten` | Create a short link, `{ url, slug?, password?, expiresAt? }`; a valid user cookie makes the current user the owner |
| `GET` | `/:slug` | Redirect / password page / expired page / 404 |
| `POST` | `/check_password` | Verify an access password (form: `slug`, `password`) |
| `GET` | `/login` | User sign-in page |
| `POST` | `/login` | User sign-in |
| `GET` | `/register` | User registration page |
| `POST` | `/register` | User registration |
| `GET` | `/me` | My links (redirects to `/login` when signed out) |
| `POST` | `/logout` | User sign-out |
| `GET` | `/admin` | Admin console (shows the login page when signed out) |
| `POST` | `/admin/login` | Sign in |
| `POST` | `/admin/logout` | Sign out |

## Admin API

All endpoints below require the login cookie; write operations validate `Origin` and reject cross-site requests with 403.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/admin/api/links` | List, params `page` `size` `q` `filter` `sort` |
| `POST` | `/admin/api/links` | Create |
| `PUT` | `/admin/api/links/:id` | Update: omitted `password` keeps the current password, `null` or an empty string clears it; omitted `expiresAt` keeps the current value, `null` means never expires |
| `DELETE` | `/admin/api/links/:id` | Delete |
| `GET` | `/admin/api/users` | List users, params `page` `size` `q` |
| `DELETE` | `/admin/api/users/:id` | Delete a user together with their links, sessions and ownership records |

`filter`: `all` / `active` / `expired` / `protected`; `sort`: `new` / `old` / `clicks`.

> In the admin modal: an empty password on create means public access; an empty password on edit keeps the current password; checking "Remove password" clears it and takes precedence over the password input.

Link responses include `creatorType` (`user` / `admin` / `guest`) and `ownerUsername`; the console shows a creator badge under each slug.


Expired links can still be edited (target URL, slug, password and so on); as long as the original expiry is left unchanged, the server will not reject the edit just because the link has expired.

## User API

User endpoints use a separate `sl_user` cookie and require registration or sign-in. Write operations validate `Origin` and reject cross-site requests with 403.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/my/links` | List only the current user's links; same query parameters as the admin list |
| `POST` | `/api/my/links` | Create a link owned by the current user |
| `PUT` | `/api/my/links/:id` | Update one of your own links; 404 when it belongs to someone else |
| `DELETE` | `/api/my/links/:id` | Delete one of your own links; 404 when it belongs to someone else |

Ownership is always taken from the verified server session; an `ownerId` in the request body is ignored. Anonymous creation still works, but anonymous links have no owner and can only be managed by an administrator.

## Data tables

- `links`: short-link records
- `sessions`: admin sessions
- `users`: user accounts
- `user_sessions`: user sessions
- `link_owners`: link-to-user ownership
- `link_admins`: marks links created from the admin console
- `rate_limits`: rate-limit counters for login, registration and creation

## Internationalization

Simplified Chinese is the default; `zh-Hant` (Traditional Chinese, including `zh-Hant-*` variants), `en` (English) and `ja` (Japanese) are also supported.

The language is resolved in this order, first match wins:

1. `?lang=en` query parameter (writes a one-year `sl_lang` cookie)
2. `sl_lang` cookie
3. `Accept-Language` header
4. Default `zh-Hans`

The switcher sits in the landing page footer, at the bottom of the login page, in the console top bar and on every status page. Pages render in Chinese first, then an inline script replaces text in place from the dictionary and syncs `<html lang>`; with JavaScript disabled it falls back to Chinese.

Copy lives in `DICT` at the top of `worker.js` (keys are the Chinese source strings). Dynamic strings with variables (e.g. "42 clicks", "3 minutes ago") are matched by regexes in `RULES`. To add a language, add its code to `LANGS` and `LANG_LABEL`, then fill in a translation for every `DICT` entry.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start locally (reads `.dev.vars`) |
| `npm run deploy` | Deploy to Cloudflare |
| `npm run db:init` | Run `schema.sql` against the remote D1 |
| `npm run db:init:local` | Run `schema.sql` against the local D1 |
| `npm run db:cleanup` | Delete expired links, expired sessions, rate-limit rows older than 24 hours, orphaned ownership records and admin-created link marks |
| `npm run tail` | Tail production logs |
| `npm run check` | Syntax check |

## FAQ

**The landing page says "one more step: bind a D1 database"**
The Worker has no D1 bound as `DB`. Add one under Settings → Bindings.

**The login page says `ADMIN_PASSWORD` isn't configured**
That secret hasn't been set yet. Add it and redeploy.

**Forgot the console password**
Reset `ADMIN_PASSWORD` in the Worker settings. If you also change `SESSION_SECRET`, every signed-in session is invalidated immediately.

**"Too many requests. Please try again later."**
You hit a rate limit. Wait for the `Retry-After` value in the response; the thresholds are constants near the top of `worker.js`.

## Project layout

```text
.
├── worker.js              # everything: routes, i18n dictionary, pages, D1 access
├── schema.sql             # D1 schema
├── cleanup.sql            # removes expired links, sessions, rate-limit rows, orphaned ownership records and admin-created link marks
├── wrangler.toml          # deployment config
├── package.json           # npm scripts
├── .dev.vars.example      # local dev variable example
├── docs/                  # screenshots (one folder per language)
└── .github/workflows/     # CI: syntax check
```

## License

[MIT](LICENSE)
