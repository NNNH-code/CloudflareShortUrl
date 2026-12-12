const LANGS = ['zh-Hans', 'zh-Hant', 'en', 'ja'];

const LANG_LABEL = {
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
  en: 'English',
  ja: '日本語'
};

const DICT = {
  'zh-Hant': {
    '短链接生成器': '短連結產生器',
    '短链接': '短連結',
    '把冗长的网址压缩成一条干净、好分享的链接': '把冗長的網址壓縮成一條乾淨、好分享的連結',
    '切换主题': '切換主題',
    '目标网址': '目標網址',
    '自定义后缀': '自訂後綴',
    '可选': '選填',
    '留空自动生成': '留空自動產生',
    '访问密码': '存取密碼',
    '不填则公开访问': '不填則公開存取',
    '显示': '顯示',
    '隐藏': '隱藏',
    '有效期': '有效期限',
    '1 小时': '1 小時',
    '1 天': '1 天',
    '7 天': '7 天',
    '30 天': '30 天',
    '永久': '永久',
    '生成短链接': '產生短連結',
    '生成中…': '產生中…',
    '管理后台': '管理後台',
    '请输入目标网址': '請輸入目標網址',
    '请填写目标网址': '請填寫目標網址',
    '网址需要以 http:// 或 https:// 开头': '網址需要以 http:// 或 https:// 開頭',
    '后缀只能包含字母、数字、下划线和短横线': '後綴只能包含字母、數字、底線和連字號',
    '生成失败，请稍后再试': '產生失敗，請稍後再試',
    '网络异常，请重试': '網路異常，請重試',
    '短链接已生成': '短連結已產生',
    '复制': '複製',
    '已复制': '已複製',
    '复制失败，请手动选择链接': '複製失敗，請手動選取連結',
    '二维码': '二維碼',
    '二维码生成中…': '二維碼產生中…',
    '二维码组件加载失败，直接复制链接即可': '二維碼元件載入失敗，直接複製連結即可',
    '二维码生成失败': '二維碼產生失敗',
    '打开': '開啟',
    '再建一条': '再建一條',

    '链接不存在': '連結不存在',
    '这条短链接可能从未创建过，或者已经被删除。': '這條短連結可能從未建立過，或者已經被刪除。',
    '返回首页': '返回首頁',
    '链接已过期': '連結已過期',
    '这条短链接已超过有效期，无法继续访问。': '這條短連結已超過有效期限，無法繼續存取。',
    '密码保护': '密碼保護',
    '此链接受密码保护': '此連結受密碼保護',
    '输入访问密码后即可跳转到目标页面。': '輸入存取密碼後即可跳轉到目標頁面。',
    '密码不正确，请重试': '密碼不正確，請重試',
    '请输入访问密码': '請輸入存取密碼',
    '访问链接': '存取連結',
    '需要绑定 D1 数据库': '需要綁定 D1 資料庫',
    '还差一步：绑定 D1 数据库': '還差一步：綁定 D1 資料庫',
    '数据存放在 Cloudflare D1 中，请先完成下面的配置。': '資料存放在 Cloudflare D1 中，請先完成下面的設定。',
    '在 Cloudflare 控制台创建 D1 数据库，名称随意，例如 shortlinks': '在 Cloudflare 控制台建立 D1 資料庫，名稱隨意，例如 shortlinks',
    '在 D1 的 Console 里执行 schema.sql 建表': '在 D1 的 Console 裡執行 schema.sql 建表',
    '给 Worker 绑定变量 DB，指向刚才的数据库': '給 Worker 綁定變數 DB，指向剛才的資料庫',
    '确认 ADMIN_PASSWORD 已设置为 Secret，然后重新部署': '確認 ADMIN_PASSWORD 已設定為 Secret，然後重新部署',
    '刷新重试': '重新整理重試',

    '短链接控制台': '短連結控制台',
    '控制台': '控制台',
    '搜索后缀或目标网址': '搜尋後綴或目標網址',
    '新建': '新建',
    '退出': '登出',
    '全部链接': '全部連結',
    '今日新增': '今日新增',
    '累计点击': '累計點擊',
    '全部': '全部',
    '有效': '有效',
    '已过期': '已過期',
    '有密码': '有密碼',
    '最新创建': '最新建立',
    '最早创建': '最早建立',
    '点击最多': '點擊最多',
    '新建链接': '新建連結',
    '用户管理': '使用者管理',
    '搜索': '搜尋',
    '管理员': '管理員',
    '游客': '訪客',
    '搜索用户名': '搜尋使用者名稱',
    '暂无用户': '尚無使用者',
    '还没有普通用户注册。': '還沒有一般使用者註冊。',
    '删除用户': '刪除使用者',
    '用户已删除': '使用者已刪除',
    '用户不存在': '使用者不存在',
    '短链': '短鏈',
    '状态': '狀態',
    '创建时间': '建立時間',
    '操作': '操作',
    '加载中…': '載入中…',
    '暂无数据': '暫無資料',
    '上一页': '上一頁',
    '下一页': '下一頁',
    '没有匹配的链接': '沒有符合的連結',
    '还没有短链接': '還沒有短連結',
    '换个关键词再试试': '換個關鍵字再試試',
    '点击右上角「新建链接」创建第一条': '點擊右上角「新建連結」建立第一條',
    '加载失败': '載入失敗',
    '重试': '重試',
    '新建短链接': '新建短連結',
    '编辑短链接': '編輯短連結',
    '短链后缀': '短鏈後綴',
    '例如 promo2024': '例如 promo2024',
    '留空表示公开访问': '留空表示公開存取',
    '留空表示保持当前密码': '留空表示保持目前密碼',
    '移除访问密码': '移除存取密碼',
    '过期时间': '過期時間',
    '留空为永久': '留空為永久',
    '取消': '取消',
    '保存': '儲存',
    '删除链接': '刪除連結',
    '确认删除': '確認刪除',
    '后缀不能为空': '後綴不能為空',
    '链接已创建': '連結已建立',
    '已保存修改': '已儲存修改',
    '保存失败': '儲存失敗',
    '已复制短链接': '已複製短連結',
    '复制失败，请手动选择': '複製失敗，請手動選取',
    '已删除': '已刪除',
    '删除失败': '刪除失敗',
    '登录已过期': '登入已過期',
    '非法请求来源': '非法請求來源',
    '接口不存在': '介面不存在',
    '请求方法不支持': '請求方法不支援',
    '请求格式不正确': '請求格式不正確',
    '刚刚': '剛剛',
    '密码': '密碼',
    '点击复制': '點擊複製',
    '编辑': '編輯',
    '删除': '刪除',

    '登录 · 短链接控制台': '登入 · 短連結控制台',
    '输入管理密码以继续': '輸入管理密碼以繼續',
    '管理密码': '管理密碼',
    '登录': '登入',
    '注册': '註冊',
    '注册账号': '註冊帳號',
    '创建账号': '建立帳號',
    '登录后管理你自己生成的短链接': '登入後管理你自己產生的短連結',
    '创建账号，管理你自己生成的短链接': '建立帳號，管理你自己產生的短連結',
    '已有账号？登录': '已有帳號？登入',
    '还没有账号？注册': '還沒有帳號？註冊',
    '用户名': '使用者名稱',
    '确认密码': '確認密碼',
    '3–32 个字符': '3–32 個字元',
    '至少 8 位': '至少 8 位',
    '请输入密码': '請輸入密碼',
    '再次输入密码': '再次輸入密碼',
    '用户名至少需要 3 个字符': '使用者名稱至少需要 3 個字元',
    '用户名只能包含字母、数字、下划线和短横线': '使用者名稱只能包含字母、數字、底線和連字號',
    '密码至少需要 8 位': '密碼至少需要 8 位',
    '两次输入的密码不一致': '兩次輸入的密碼不一致',
    '用户名已被占用': '使用者名稱已被佔用',
    '用户名或密码不正确，请重试。': '使用者名稱或密碼不正確，請重試。',
    '请先登录': '請先登入',
    '我的短链接': '我的短連結',
    '我的短链': '我的短鏈',
    '站点还没有配置会话密钥，暂时无法登录。': '站點還沒有設定工作階段密鑰，暫時無法登入。',
    '站点还没有配置会话密钥，暂时无法注册。': '站點還沒有設定工作階段密鑰，暫時無法註冊。',
    '← 返回首页': '← 返回首頁',
    '刷新': '重新整理',
    '还没有配置 ADMIN_PASSWORD，请先在 Worker 设置里添加这个 Secret。': '還沒有設定 ADMIN_PASSWORD，請先在 Worker 設定裡加入這個 Secret。',
    '密码不正确，请重试。': '密碼不正確，請重試。',
    '服务暂时不可用': '服務暫時無法使用',
    '出了点问题': '出了點問題',
    '服务暂时不可用，请稍后刷新重试。': '服務暫時無法使用，請稍後重新整理重試。',
    '服务器内部错误，请稍后重试': '伺服器內部錯誤，請稍後重試',

    '网址格式不正确，需要以 http:// 或 https:// 开头': '網址格式不正確，需要以 http:// 或 https:// 開頭',
    '只支持 http:// 或 https:// 链接': '只支援 http:// 或 https:// 連結',
    '不能把短链指向本服务自己': '不能把短鏈指向本服務自己',
    '过期时间格式不正确': '過期時間格式不正確',
    '过期时间必须晚于当前时间': '過期時間必須晚於目前時間',
    '后缀只能用字母、数字、下划线或短横线，最长 64 位': '後綴只能用字母、數字、底線或連字號，最長 64 位',
    '这个后缀已经被占用了，换一个吧': '這個後綴已經被佔用了，換一個吧',
    '生成失败，请重试': '產生失敗，請重試',
    '该后缀是系统保留路径': '該後綴是系統保留路徑',
    '这个后缀已经被占用了': '這個後綴已經被佔用了',
    '密码太长了': '密碼太長了',
    '网址不能包含用户名或密码': '網址不能包含使用者名稱或密碼',
    '密码至少需要 4 位': '密碼至少需要 4 位',
    '请求过于频繁，请稍后再试': '請求過於頻繁，請稍後再試',
    '没有需要修改的内容': '沒有需要修改的內容',
    '登录已过期，请重新登录': '登入已過期，請重新登入'
  },

  en: {
    '短链接生成器': 'Short link generator',
    '短链接': 'Short link',
    '把冗长的网址压缩成一条干净、好分享的链接': 'Turn long URLs into clean, shareable links',
    '切换主题': 'Toggle theme',
    '目标网址': 'Destination URL',
    '自定义后缀': 'Custom slug',
    '可选': 'optional',
    '留空自动生成': 'Auto-generate',
    '访问密码': 'Access password',
    '不填则公开访问': 'Leave blank for public access',
    '显示': 'Show',
    '隐藏': 'Hide',
    '有效期': 'Expires',
    '1 小时': '1 hour',
    '1 天': '1 day',
    '7 天': '7 days',
    '30 天': '30 days',
    '永久': 'Never',
    '生成短链接': 'Shorten',
    '生成中…': 'Creating…',
    '管理后台': 'Admin',
    '请输入目标网址': 'Enter a destination URL',
    '请填写目标网址': 'Enter a destination URL',
    '网址需要以 http:// 或 https:// 开头': 'URL must start with http:// or https://',
    '后缀只能包含字母、数字、下划线和短横线': 'Slug can only contain letters, numbers, hyphens and underscores',
    '生成失败，请稍后再试': 'Failed to create. Please try again.',
    '网络异常，请重试': 'Network error. Please try again.',
    '短链接已生成': 'Short link created',
    '复制': 'Copy',
    '已复制': 'Copied',
    '复制失败，请手动选择链接': 'Copy failed. Please select the link manually.',
    '二维码': 'QR code',
    '二维码生成中…': 'Generating QR code…',
    '二维码组件加载失败，直接复制链接即可': 'Failed to load the QR component. Just copy the link.',
    '二维码生成失败': 'Failed to generate QR code',
    '打开': 'Open',
    '再建一条': 'Create another',

    '链接不存在': 'Link not found',
    '这条短链接可能从未创建过，或者已经被删除。': 'This short link was never created, or it has been deleted.',
    '返回首页': 'Back to home',
    '链接已过期': 'Link expired',
    '这条短链接已超过有效期，无法继续访问。': 'This short link has expired and can no longer be visited.',
    '密码保护': 'Password protected',
    '此链接受密码保护': 'This link is password protected',
    '输入访问密码后即可跳转到目标页面。': 'Enter the access password to continue.',
    '密码不正确，请重试': 'Incorrect password. Try again.',
    '请输入访问密码': 'Enter access password',
    '访问链接': 'Continue',
    '需要绑定 D1 数据库': 'D1 database required',
    '还差一步：绑定 D1 数据库': 'One more step: bind a D1 database',
    '数据存放在 Cloudflare D1 中，请先完成下面的配置。': 'Data is stored in Cloudflare D1. Finish the setup below first.',
    '在 Cloudflare 控制台创建 D1 数据库，名称随意，例如 shortlinks': 'Create a D1 database in the Cloudflare dashboard (any name, e.g. shortlinks)',
    '在 D1 的 Console 里执行 schema.sql 建表': 'Run schema.sql in the D1 console',
    '给 Worker 绑定变量 DB，指向刚才的数据库': 'Bind the DB variable on the Worker to that database',
    '确认 ADMIN_PASSWORD 已设置为 Secret，然后重新部署': 'Make sure ADMIN_PASSWORD is set as a Secret, then redeploy',
    '刷新重试': 'Retry',

    '短链接控制台': 'Short link console',
    '控制台': 'Console',
    '搜索后缀或目标网址': 'Search slug or URL',
    '新建': 'New',
    '退出': 'Sign out',
    '全部链接': 'Total links',
    '今日新增': 'Added today',
    '累计点击': 'Total clicks',
    '全部': 'All',
    '有效': 'Active',
    '已过期': 'Expired',
    '有密码': 'Protected',
    '最新创建': 'Newest first',
    '最早创建': 'Oldest first',
    '点击最多': 'Most clicked',
    '新建链接': 'New link',
    '用户管理': 'User management',
    '搜索': 'Search',
    '管理员': 'Admin',
    '游客': 'Guest',
    '搜索用户名': 'Search username',
    '暂无用户': 'No users',
    '还没有普通用户注册。': 'No user accounts have been registered yet.',
    '删除用户': 'Delete user',
    '用户已删除': 'User deleted',
    '用户不存在': 'User not found',
    '短链': 'Slug',
    '状态': 'Status',
    '创建时间': 'Created',
    '操作': 'Actions',
    '加载中…': 'Loading…',
    '暂无数据': 'No data',
    '上一页': 'Prev',
    '下一页': 'Next',
    '没有匹配的链接': 'No matching links',
    '还没有短链接': 'No links yet',
    '换个关键词再试试': 'Try a different keyword',
    '点击右上角「新建链接」创建第一条': 'Click "New link" at the top right to create your first one',
    '加载失败': 'Failed to load',
    '重试': 'Retry',
    '新建短链接': 'New short link',
    '编辑短链接': 'Edit short link',
    '短链后缀': 'Slug',
    '例如 promo2024': 'e.g. promo2024',
    '留空表示公开访问': 'Leave blank for public access',
    '留空表示保持当前密码': 'Leave blank to keep the current password',
    '移除访问密码': 'Remove password',
    '过期时间': 'Expires at',
    '留空为永久': 'leave blank for never',
    '取消': 'Cancel',
    '保存': 'Save',
    '删除链接': 'Delete link',
    '确认删除': 'Delete',
    '后缀不能为空': 'Slug cannot be empty',
    '链接已创建': 'Link created',
    '已保存修改': 'Changes saved',
    '保存失败': 'Failed to save',
    '已复制短链接': 'Short link copied',
    '复制失败，请手动选择': 'Copy failed. Please select manually.',
    '已删除': 'Deleted',
    '删除失败': 'Failed to delete',
    '登录已过期': 'Session expired',
    '非法请求来源': 'Invalid request origin',
    '接口不存在': 'API not found',
    '请求方法不支持': 'Method not allowed',
    '请求格式不正确': 'Invalid request body',
    '刚刚': 'just now',
    '密码': 'Password',
    '点击复制': 'Click to copy',
    '编辑': 'Edit',
    '删除': 'Delete',

    '登录 · 短链接控制台': 'Sign in · Short link console',
    '输入管理密码以继续': 'Enter the admin password to continue',
    '管理密码': 'Admin password',
    '登录': 'Sign in',
    '注册': 'Sign up',
    '站点还没有配置会话密钥，暂时无法登录。': 'This site has no session secret configured, so sign-in is unavailable.',
    '站点还没有配置会话密钥，暂时无法注册。': 'This site has no session secret configured, so registration is unavailable.',
    '注册账号': 'Create account',
    '创建账号': 'Create account',
    '登录后管理你自己生成的短链接': 'Sign in to manage the links you create',
    '创建账号，管理你自己生成的短链接': 'Create an account to manage the links you create',
    '已有账号？登录': 'Already have an account? Sign in',
    '还没有账号？注册': 'No account yet? Sign up',
    '用户名': 'Username',
    '确认密码': 'Confirm password',
    '3–32 个字符': '3–32 characters',
    '至少 8 位': 'At least 8 characters',
    '请输入密码': 'Enter your password',
    '再次输入密码': 'Enter the password again',
    '用户名至少需要 3 个字符': 'Username must be at least 3 characters',
    '用户名只能包含字母、数字、下划线和短横线': 'Username may contain letters, numbers, underscores and hyphens only',
    '密码至少需要 8 位': 'Password must be at least 8 characters',
    '两次输入的密码不一致': 'The passwords do not match',
    '用户名已被占用': 'Username is already taken',
    '用户名或密码不正确，请重试。': 'Incorrect username or password. Please try again.',
    '请先登录': 'Please sign in first',
    '我的短链接': 'My short links',
    '我的短链': 'My links',
    '← 返回首页': '← Back to home',
    '刷新': 'Refresh',
    '还没有配置 ADMIN_PASSWORD，请先在 Worker 设置里添加这个 Secret。': 'ADMIN_PASSWORD is not set. Add it as a Secret in the Worker settings.',
    '密码不正确，请重试。': 'Incorrect password. Try again.',
    '服务暂时不可用': 'Service unavailable',
    '出了点问题': 'Something went wrong',
    '服务暂时不可用，请稍后刷新重试。': 'The service is temporarily unavailable. Refresh and try again later.',
    '服务器内部错误，请稍后重试': 'Internal server error. Please try again later.',

    '网址格式不正确，需要以 http:// 或 https:// 开头': 'Invalid URL. It must start with http:// or https://',
    '只支持 http:// 或 https:// 链接': 'Only http:// and https:// links are supported',
    '不能把短链指向本服务自己': 'A short link cannot point to this service itself',
    '过期时间格式不正确': 'Invalid expiry time',
    '过期时间必须晚于当前时间': 'Expiry must be in the future',
    '后缀只能用字母、数字、下划线或短横线，最长 64 位': 'Slug may only contain letters, numbers, hyphens or underscores (max 64)',
    '这个后缀已经被占用了，换一个吧': 'This slug is already taken. Try another one.',
    '生成失败，请重试': 'Failed to create. Please try again.',
    '该后缀是系统保留路径': 'That slug is a reserved path',
    '这个后缀已经被占用了': 'This slug is already taken',
    '密码太长了': 'Password is too long',
    '网址不能包含用户名或密码': 'URLs cannot contain a username or password',
    '密码至少需要 4 位': 'Password must be at least 4 characters',
    '请求过于频繁，请稍后再试': 'Too many requests. Please try again later.',
    '没有需要修改的内容': 'Nothing to update',
    '登录已过期，请重新登录': 'Session expired. Please sign in again.'
  },

  ja: {
    '短链接生成器': '短縮リンクジェネレーター',
    '短链接': '短縮リンク',
    '把冗长的网址压缩成一条干净、好分享的链接': '長い URL を、きれいで共有しやすいリンクに',
    '切换主题': 'テーマを切り替え',
    '目标网址': 'リンク先 URL',
    '自定义后缀': 'カスタム slug',
    '可选': '任意',
    '留空自动生成': '空欄で自動生成',
    '访问密码': 'アクセスパスワード',
    '不填则公开访问': '空欄なら公開',
    '显示': '表示',
    '隐藏': '非表示',
    '有效期': '有効期限',
    '1 小时': '1 時間',
    '1 天': '1 日',
    '7 天': '7 日',
    '30 天': '30 日',
    '永久': '無期限',
    '生成短链接': '短縮する',
    '生成中…': '生成中…',
    '管理后台': '管理画面',
    '请输入目标网址': 'URL を入力してください',
    '请填写目标网址': 'URL を入力してください',
    '网址需要以 http:// 或 https:// 开头': 'URL は http:// または https:// で始まる必要があります',
    '后缀只能包含字母、数字、下划线和短横线': 'slug は英数字・ハイフン・アンダースコアのみ使用できます',
    '生成失败，请稍后再试': '生成に失敗しました。後でもう一度お試しください。',
    '网络异常，请重试': '通信エラーです。もう一度お試しください。',
    '短链接已生成': '短縮リンクを作成しました',
    '复制': 'コピー',
    '已复制': 'コピーしました',
    '复制失败，请手动选择链接': 'コピーできませんでした。手動で選択してください。',
    '二维码': 'QR コード',
    '二维码生成中…': 'QR コードを生成中…',
    '二维码组件加载失败，直接复制链接即可': 'QR コンポーネントを読み込めませんでした。リンクをコピーしてください。',
    '二维码生成失败': 'QR コードの生成に失敗しました',
    '打开': '開く',
    '再建一条': 'もう1つ作成',

    '链接不存在': 'リンクが見つかりません',
    '这条短链接可能从未创建过，或者已经被删除。': 'この短縮リンクは存在しないか、削除されています。',
    '返回首页': 'ホームへ戻る',
    '链接已过期': 'リンクの有効期限切れ',
    '这条短链接已超过有效期，无法继续访问。': 'この短縮リンクは有効期限が切れているため、アクセスできません。',
    '密码保护': 'パスワード保護',
    '此链接受密码保护': 'このリンクはパスワードで保護されています',
    '输入访问密码后即可跳转到目标页面。': 'パスワードを入力するとリンク先に移動します。',
    '密码不正确，请重试': 'パスワードが違います。もう一度お試しください。',
    '请输入访问密码': 'パスワードを入力',
    '访问链接': 'リンクを開く',
    '需要绑定 D1 数据库': 'D1 データベースが必要です',
    '还差一步：绑定 D1 数据库': 'あと1ステップ：D1 データベースを接続',
    '数据存放在 Cloudflare D1 中，请先完成下面的配置。': 'データは Cloudflare D1 に保存されます。先に以下の設定を完了してください。',
    '在 Cloudflare 控制台创建 D1 数据库，名称随意，例如 shortlinks': 'Cloudflare ダッシュボードで D1 データベースを作成（名前は任意、例: shortlinks）',
    '在 D1 的 Console 里执行 schema.sql 建表': 'D1 のコンソールで schema.sql を実行',
    '给 Worker 绑定变量 DB，指向刚才的数据库': 'Worker に変数 DB をバインドして、そのデータベースを指定',
    '确认 ADMIN_PASSWORD 已设置为 Secret，然后重新部署': 'ADMIN_PASSWORD を Secret に設定して再デプロイ',
    '刷新重试': '再読み込み',

    '短链接控制台': '短縮リンク管理',
    '控制台': '管理',
    '搜索后缀或目标网址': 'slug または URL を検索',
    '新建': '新規',
    '退出': 'ログアウト',
    '全部链接': '全リンク',
    '今日新增': '本日の追加',
    '累计点击': '累計クリック',
    '全部': 'すべて',
    '有效': '有効',
    '已过期': '期限切れ',
    '有密码': 'パスワードあり',
    '最新创建': '新しい順',
    '最早创建': '古い順',
    '点击最多': 'クリック数順',
    '新建链接': '新規リンク',
    '用户管理': 'ユーザー管理',
    '搜索': '検索',
    '管理员': '管理者',
    '游客': 'ゲスト',
    '搜索用户名': 'ユーザー名を検索',
    '暂无用户': 'ユーザーなし',
    '还没有普通用户注册。': 'まだ一般ユーザーが登録されていません。',
    '删除用户': 'ユーザーを削除',
    '用户已删除': 'ユーザーを削除しました',
    '用户不存在': 'ユーザーが見つかりません',
    '短链': '短縮',
    '状态': 'ステータス',
    '创建时间': '作成日時',
    '操作': '操作',
    '加载中…': '読み込み中…',
    '暂无数据': 'データなし',
    '上一页': '前へ',
    '下一页': '次へ',
    '没有匹配的链接': '一致するリンクがありません',
    '还没有短链接': 'まだリンクがありません',
    '换个关键词再试试': '別のキーワードでお試しください',
    '点击右上角「新建链接」创建第一条': '右上の「新規リンク」から作成してください',
    '加载失败': '読み込みに失敗しました',
    '重试': '再試行',
    '新建短链接': '短縮リンクを作成',
    '编辑短链接': '短縮リンクを編集',
    '短链后缀': 'slug',
    '例如 promo2024': '例: promo2024',
    '留空表示公开访问': '空欄なら公開',
    '留空表示保持当前密码': '空欄なら現在のパスワードを維持',
    '移除访问密码': 'パスワードを削除',
    '过期时间': '有効期限',
    '留空为永久': '空欄なら無期限',
    '取消': 'キャンセル',
    '保存': '保存',
    '删除链接': 'リンクを削除',
    '确认删除': '削除する',
    '后缀不能为空': 'slug を入力してください',
    '链接已创建': 'リンクを作成しました',
    '已保存修改': '変更を保存しました',
    '保存失败': '保存に失敗しました',
    '已复制短链接': '短縮リンクをコピーしました',
    '复制失败，请手动选择': 'コピーできませんでした。手動で選択してください。',
    '已删除': '削除しました',
    '删除失败': '削除に失敗しました',
    '登录已过期': 'ログインの有効期限が切れました',
    '非法请求来源': '不正なリクエスト元',
    '接口不存在': 'API が見つかりません',
    '请求方法不支持': '許可されていないメソッド',
    '请求格式不正确': 'リクエスト形式が正しくありません',
    '刚刚': 'たった今',
    '密码': 'パスワード',
    '点击复制': 'クリックでコピー',
    '编辑': '編集',
    '删除': '削除',

    '登录 · 短链接控制台': 'ログイン · 短縮リンク管理',
    '输入管理密码以继续': '管理パスワードを入力してください',
    '管理密码': '管理パスワード',
    '登录': 'ログイン',
    '注册': '新規登録',
    '站点还没有配置会话密钥，暂时无法登录。': 'セッションキーが未設定のため、ログインできません。',
    '站点还没有配置会话密钥，暂时无法注册。': 'セッションキーが未設定のため、登録できません。',
    '注册账号': 'アカウントを作成',
    '创建账号': 'アカウントを作成',
    '登录后管理你自己生成的短链接': 'ログインして、自分が作成した短縮リンクを管理',
    '创建账号，管理你自己生成的短链接': 'アカウントを作成して、自分が作成した短縮リンクを管理',
    '已有账号？登录': 'アカウントをお持ちですか？ログイン',
    '还没有账号？注册': 'アカウントがない場合は新規登録',
    '用户名': 'ユーザー名',
    '确认密码': 'パスワードの確認',
    '3–32 个字符': '3～32 文字',
    '至少 8 位': '8 文字以上',
    '请输入密码': 'パスワードを入力',
    '再次输入密码': 'もう一度パスワードを入力',
    '用户名至少需要 3 个字符': 'ユーザー名は 3 文字以上必要です',
    '用户名只能包含字母、数字、下划线和短横线': 'ユーザー名に使えるのは英数字、アンダースコア、ハイフンのみです',
    '密码至少需要 8 位': 'パスワードは 8 文字以上必要です',
    '两次输入的密码不一致': 'パスワードが一致しません',
    '用户名已被占用': 'このユーザー名は使用されています',
    '用户名或密码不正确，请重试。': 'ユーザー名またはパスワードが正しくありません。もう一度お試しください。',
    '请先登录': '先にログインしてください',
    '我的短链接': 'マイ短縮リンク',
    '我的短链': 'マイリンク',
    '← 返回首页': '← ホームへ戻る',
    '刷新': '更新',
    '还没有配置 ADMIN_PASSWORD，请先在 Worker 设置里添加这个 Secret。': 'ADMIN_PASSWORD が未設定です。Worker の設定で Secret を追加してください。',
    '密码不正确，请重试。': 'パスワードが違います。もう一度お試しください。',
    '服务暂时不可用': 'サービスを利用できません',
    '出了点问题': '問題が発生しました',
    '服务暂时不可用，请稍后刷新重试。': 'サービスを一時的に利用できません。後で再読み込みしてください。',
    '服务器内部错误，请稍后重试': 'サーバー内部エラーです。後でもう一度お試しください。',

    '网址格式不正确，需要以 http:// 或 https:// 开头': 'URL の形式が正しくありません。http:// または https:// で始めてください',
    '只支持 http:// 或 https:// 链接': 'http:// と https:// のリンクのみ対応しています',
    '不能把短链指向本服务自己': '短縮リンクをこのサービス自体に向けることはできません',
    '过期时间格式不正确': '有効期限の形式が正しくありません',
    '过期时间必须晚于当前时间': '有効期限は現在より後にしてください',
    '后缀只能用字母、数字、下划线或短横线，最长 64 位': 'slug は英数字・ハイフン・アンダースコアのみ、最大64文字です',
    '这个后缀已经被占用了，换一个吧': 'この slug は既に使われています。別の名前を指定してください。',
    '生成失败，请重试': '生成に失敗しました。もう一度お試しください。',
    '该后缀是系统保留路径': 'この slug は予約済みのパスです',
    '这个后缀已经被占用了': 'この slug は既に使われています',
    '密码太长了': 'パスワードが長すぎます',
    '网址不能包含用户名或密码': 'URL にユーザー名やパスワードは含められません',
    '密码至少需要 4 位': 'パスワードは 4 文字以上必要です',
    '请求过于频繁，请稍后再试': 'リクエストが多すぎます。しばらくしてから再試行してください。',
    '没有需要修改的内容': '変更する内容がありません',
    '登录已过期，请重新登录': 'ログインの有効期限が切れました。再度ログインしてください。'
  }
};

const RULES = {
  'zh-Hant': [
    ['^([\\d,]+) 次点击$', '$1 次點擊'],
    ['^共 ([\\d,]+) 条$', '共 $1 筆'],
    ['^剩 (\\d+) 分钟$', '剩 $1 分鐘'],
    ['^剩 (\\d+) 小时$', '剩 $1 小時'],
    ['^剩 (\\d+) 天$', '剩 $1 天'],
    ['^(\\d+) 分钟前$', '$1 分鐘前'],
    ['^(\\d+) 小时前$', '$1 小時前'],
    ['^(\\d+) 天前$', '$1 天前'],
    ['^将删除短链接 /(.+)，已有访问将立即失效，且无法恢复。$', '將刪除短連結 /$1，現有存取將立即失效，且無法復原。'],
    ['^请求失败（(\\d+)）$', '請求失敗（$1）'],
    ['^网址太长了（最多 (\\d+) 个字符）$', '網址太長了（最多 $1 個字元）'],
    ['^密码太长了（最多 (\\d+) 个字符）$', '密碼太長了（最多 $1 個字元）'],
    ['^将删除用户 @(.+)，其名下的短链接也会一并删除，且无法恢复。$', '將刪除使用者 @$1，其名下的短連結也會一併刪除，且無法復原。'],
    ['^共 ([\\d,]+) 个用户$', '共 $1 位使用者'],
    ['^([\\d,]+) 条链接$', '$1 筆連結'],
    ['^同时删除了 (\\d+) 条链接$', '同時刪除了 $1 條連結'],
    ['^“(.+)” 是系统保留路径，换一个吧$', '「$1」是系統保留路徑，換一個吧']
  ],
  en: [
    ['^1 次点击$', '1 click'],
    ['^([\\d,]+) 次点击$', '$1 clicks'],
    ['^共 ([\\d,]+) 条$', '$1 links'],
    ['^剩 (\\d+) 分钟$', '$1 min left'],
    ['^剩 (\\d+) 小时$', '$1 hr left'],
    ['^剩 (\\d+) 天$', '$1 days left'],
    ['^1 分钟前$', '1 min ago'],
    ['^1 小时前$', '1 hr ago'],
    ['^1 天前$', '1 day ago'],
    ['^(\\d+) 分钟前$', '$1 min ago'],
    ['^(\\d+) 小时前$', '$1 hr ago'],
    ['^(\\d+) 天前$', '$1 days ago'],
    ['^将删除短链接 /(.+)，已有访问将立即失效，且无法恢复。$', 'Short link /$1 will be deleted. Existing visits stop working immediately and cannot be undone.'],
    ['^请求失败（(\\d+)）$', 'Request failed ($1)'],
    ['^网址太长了（最多 (\\d+) 个字符）$', 'URL is too long (max $1 characters)'],
    ['^密码太长了（最多 (\\d+) 个字符）$', 'Password is too long (max $1 characters)'],
    ['^将删除用户 @(.+)，其名下的短链接也会一并删除，且无法恢复。$', 'User @$1 will be deleted. All links owned by this user will also be deleted and cannot be recovered.'],
    ['^共 1 个用户$', '1 user'],
    ['^共 (\\d+) 个用户$', '$1 users'],
    ['^([\\d,]+) 条链接$', '$1 links'],
    ['^同时删除了 (\\d+) 条链接$', 'Also deleted $1 links'],
    ['^“(.+)” 是系统保留路径，换一个吧$', '"$1" is a reserved path. Try another one.']
  ],
  ja: [
    ['^([\\d,]+) 次点击$', '$1 回クリック'],
    ['^共 ([\\d,]+) 条$', '全 $1 件'],
    ['^剩 (\\d+) 分钟$', '残り $1 分'],
    ['^剩 (\\d+) 小时$', '残り $1 時間'],
    ['^剩 (\\d+) 天$', '残り $1 日'],
    ['^(\\d+) 分钟前$', '$1 分前'],
    ['^(\\d+) 小时前$', '$1 時間前'],
    ['^(\\d+) 天前$', '$1 日前'],
    ['^将删除短链接 /(.+)，已有访问将立即失效，且无法恢复。$', '/$1 を削除します。既存のアクセスはすぐに無効になり、元に戻せません。'],
    ['^请求失败（(\\d+)）$', 'リクエスト失敗（$1）'],
    ['^网址太长了（最多 (\\d+) 个字符）$', 'URL が長すぎます（最大 $1 文字）'],
    ['^密码太长了（最多 (\\d+) 个字符）$', 'パスワードが長すぎます（最大 $1 文字）'],
    ['^将删除用户 @(.+)，其名下的短链接也会一并删除，且无法恢复。$', 'ユーザー @$1 を削除します。このユーザーが作成した短縮リンクも削除され、元に戻せません。'],
    ['^共 1 个用户$', '1 ユーザー'],
    ['^共 (\\d+) 个用户$', '全 $1 ユーザー'],
    ['^([\\d,]+) 条链接$', '$1 件のリンク'],
    ['^同时删除了 (\\d+) 条链接$', '$1 件のリンクも削除しました'],
    ['^“(.+)” 是系统保留路径，换一个吧$', '「$1」は予約済みのパスです。別の名前を指定してください。']
  ]
};

const SESSION_COOKIE = 'sl_session';
const USER_SESSION_COOKIE = 'sl_user';
const LANG_COOKIE = 'sl_lang';
const DEFAULT_LANG = 'zh-Hans';
const SESSION_TTL = 60 * 60 * 12;
const MAX_URL_LENGTH = 2048;
const MAX_PASSWORD_LENGTH = 128;
const MIN_PASSWORD_LENGTH = 4;
const MIN_USERNAME_LENGTH = 3;
const MAX_USERNAME_LENGTH = 32;
const MIN_USER_PASSWORD_LENGTH = 8;
const MAX_BODY_BYTES = 8192;
const CLICK_DEDUPE_MS = 30000;

const PBKDF2_ITERATIONS = 10000;
const SLUG_RE = /^[A-Za-z0-9_-]{1,64}$/;
const USERNAME_RE = /^[\p{L}\p{N}_-]{3,32}$/u;

const SLUG_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
const RESERVED_SLUGS = new Set([
  'admin', 'api', 'check_password', 'favicon.ico', 'robots.txt', 'sitemap.xml',
  'login', 'register', 'me', 'logout', 'my'
]);

const LINK_COLUMNS =
  'id, slug, url, password_hash, expires_at, created_at, updated_at, clicks, last_click_at';

const LINK_LIST_COLUMNS = LINK_COLUMNS +
  ', (SELECT u.username FROM link_owners lo JOIN users u ON u.id = lo.user_id WHERE lo.link_id = links.id) AS owner_username' +
  ', (SELECT 1 FROM link_admins la WHERE la.link_id = links.id) AS is_admin_created';

const encoder = new TextEncoder();
const clickDedupe = new Map();

function json(data, status = 200, extraHeaders) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
    'referrer-policy': 'no-referrer',
    'strict-transport-security': 'max-age=31536000',
    'content-security-policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'"
  };
  if (extraHeaders) Object.assign(headers, extraHeaders);
  return new Response(JSON.stringify(data), {
    status,
    headers
  });
}

function page(body, status = 200) {
  const nonce = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const html = String(body).replace(/<script(?![^>]*\bnonce=)/gi, '<script nonce="' + nonce + '"');
  return new Response(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'strict-transport-security': 'max-age=31536000',
      'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'content-security-policy': "default-src 'self'; script-src 'nonce-" + nonce + "' https://cdn.jsdelivr.net https://lib.baomitu.com https://unpkg.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
    }
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    if (ch === '&') return '&amp;';
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '"') return '&quot;';
    return '&#39;';
  });
}

function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function tooMany(retryAfter) {
  return new Response('Too Many Requests', {
    status: 429,
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      'retry-after': String(retryAfter || 60),
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY'
    }
  });
}

function toHex(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, '0');
  return out;
}

function bytesEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function timingSafeEqual(a, b) {
  const x = String(a == null ? '' : a);
  const y = String(b == null ? '' : b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function getCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  const parts = header.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    if (part.slice(0, idx).trim() !== name) continue;
    try {
      return decodeURIComponent(part.slice(idx + 1).trim());
    } catch (err) {
      return part.slice(idx + 1).trim();
    }
  }
  return null;
}

function buildCookie(name, value, maxAge, secure) {
  let cookie =
    name + '=' + encodeURIComponent(value) +
    '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + maxAge;
  if (secure) cookie += '; Secure';
  return cookie;
}

function isSameOrigin(request, url) {
  const origin = request.headers.get('origin');
  if (origin) {
    try {
      if (new URL(origin).origin !== url.origin) return false;
    } catch (err) {
      return false;
    }
  }
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  return true;
}

async function readTextLimited(request) {
  const length = Number(request.headers.get('content-length') || 0);
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
    return { ok: false, tooLarge: true, text: '' };
  }
  if (!request.body) return { ok: true, text: '' };
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = '';
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      total += chunk.value.byteLength;
      if (total > MAX_BODY_BYTES) {
        try { await reader.cancel(); } catch (err) {}
        return { ok: false, tooLarge: true, text: '' };
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    text += decoder.decode();
    return { ok: true, text: text };
  } catch (err) {
    return { ok: false, tooLarge: false, text: '' };
  }
}

async function readJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return null;
  try {
    const body = await readTextLimited(request);
    if (!body.ok) return null;
    return JSON.parse(body.text);
  } catch (err) {
    return null;
  }
}

function hasSessionSecret(env) {
  return !!(env.SESSION_SECRET || env.ADMIN_PASSWORD);
}

async function signToken(env, payload) {
  const secret = env.SESSION_SECRET || env.ADMIN_PASSWORD || '';
  if (!secret) throw new Error('session secret missing');
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toHex(new Uint8Array(sig));
}

async function createSession(env) {
  const now = Date.now();
  const exp = Math.floor(now / 1000) + SESSION_TTL;
  const jti = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const payload = 'v1.' + exp + '.' + jti;
  const sig = await signToken(env, payload);
  await env.DB.prepare('DELETE FROM sessions WHERE exp <= ?').bind(Math.floor(now / 1000)).run();
  await env.DB.prepare('INSERT INTO sessions (jti, exp, created_at) VALUES (?, ?, ?)')
    .bind(jti, exp, now)
    .run();
  return payload + '.' + sig;
}

async function verifySession(env, token) {
  if (!token || !env.ADMIN_PASSWORD) return false;
  const parts = String(token).split('.');
  if (parts.length !== 4 || parts[0] !== 'v1') return false;
  const exp = Number(parts[1]);
  const jti = parts[2];
  if (!Number.isFinite(exp) || exp * 1000 < Date.now()) return false;
  if (!/^[a-f0-9]{32}$/.test(jti)) return false;
  const expected = await signToken(env, parts[0] + '.' + parts[1] + '.' + parts[2]);
  if (!timingSafeEqual(parts[3], expected)) return false;
  const row = await env.DB.prepare('SELECT 1 AS hit FROM sessions WHERE jti = ? AND exp > ?')
    .bind(jti, Math.floor(Date.now() / 1000))
    .first();
  return !!row;
}

async function createUserSession(env, userId) {
  if (!hasSessionSecret(env)) throw new Error('session secret missing');
  const now = Date.now();
  const exp = Math.floor(now / 1000) + SESSION_TTL;
  const jti = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const payload = 'v1.' + exp + '.' + jti;
  const sig = await signToken(env, payload);
  await env.DB.prepare('DELETE FROM user_sessions WHERE exp <= ?').bind(Math.floor(now / 1000)).run();
  await env.DB.prepare('INSERT INTO user_sessions (jti, user_id, exp, created_at) VALUES (?, ?, ?, ?)')
    .bind(jti, userId, exp, now)
    .run();
  return payload + '.' + sig;
}

async function verifyUserSession(env, token) {
  if (!token || !hasSessionSecret(env)) return null;
  const parts = String(token).split('.');
  if (parts.length !== 4 || parts[0] !== 'v1') return null;
  const exp = Number(parts[1]);
  const jti = parts[2];
  if (!Number.isFinite(exp) || exp * 1000 < Date.now()) return null;
  if (!/^[a-f0-9]{32}$/.test(jti)) return null;
  const expected = await signToken(env, parts[0] + '.' + parts[1] + '.' + parts[2]);
  if (!timingSafeEqual(parts[3], expected)) return null;
  const row = await env.DB.prepare('SELECT user_id FROM user_sessions WHERE jti = ? AND exp > ?')
    .bind(jti, Math.floor(Date.now() / 1000))
    .first();
  if (!row) return null;
  const user = await env.DB.prepare('SELECT id, username, created_at FROM users WHERE id = ?')
    .bind(row.user_id)
    .first();
  return user || null;
}

async function getOptionalUser(request, env) {
  try {
    return await verifyUserSession(env, getCookie(request, USER_SESSION_COOKIE));
  } catch (err) {
    console.error('user session lookup failed:', err);
    return null;
  }
}

async function rateLimitKey(request, bucket) {
  const ip = request.headers.get('cf-connecting-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'local';
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(bucket + '|' + ip));
  return toHex(new Uint8Array(digest)).slice(0, 32);
}

async function checkRateLimit(env, request, bucket, limit, windowMs, ctx) {
  const key = await rateLimitKey(request, bucket);
  const now = Date.now();
  try {
    await env.DB.prepare(
      'INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1) ' +
      'ON CONFLICT(key) DO UPDATE SET ' +
      'count = CASE WHEN rate_limits.window_start <= ? THEN 1 ELSE rate_limits.count + 1 END, ' +
      'window_start = CASE WHEN rate_limits.window_start <= ? THEN ? ELSE rate_limits.window_start END'
    )
      .bind(key, now, now - windowMs, now - windowMs, now)
      .run();
    const row = await env.DB.prepare('SELECT count, window_start FROM rate_limits WHERE key = ?')
      .bind(key)
      .first();
    if (!row) return { ok: true };
    if (ctx && Math.random() < 0.02) {
      ctx.waitUntil(
        env.DB.prepare('DELETE FROM rate_limits WHERE window_start < ?')
          .bind(now - 86400000)
          .run()
          .catch(function () {})
      );
    }
    if (row.count > limit) {
      return {
        ok: false,
        retryAfter: Math.max(1, Math.ceil((row.window_start + windowMs - now) / 1000))
      };
    }
    return { ok: true };
  } catch (err) {
    console.error('rate limit failed:', err);
    return { ok: true };
  }
}

function b64Encode(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function b64Decode(text) {
  const binary = atob(text);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

async function pbkdf2(password, salt, iterations) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: iterations },
    key,
    256
  );
  return new Uint8Array(bits);
}

async function hashPassword(password, iterations = PBKDF2_ITERATIONS) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const derived = await pbkdf2(password, salt, iterations);
  return 'pbkdf2$' + iterations + '$' + b64Encode(salt) + '$' + b64Encode(derived);
}

function resolvePbkdf2Iterations(env) {
  const raw = Number(env && env.PBKDF2_ITERATIONS);
  if (Number.isInteger(raw) && raw >= 10000 && raw <= 300000) return raw;
  return PBKDF2_ITERATIONS;
}

async function verifyPassword(password, stored) {
  if (!stored) return true;

  try {
    const parts = String(stored).split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;

    const iterations = Math.min(300000, Math.max(10000, parseInt(parts[1], 10) || PBKDF2_ITERATIONS));
    const salt = b64Decode(parts[2]);
    const expected = b64Decode(parts[3]);
    const actual = await pbkdf2(password, salt, iterations);
    return bytesEqual(actual, expected);
  } catch (err) {
    return false;
  }
}

function randomSlug(length) {
  const out = [];
  const buffer = new Uint8Array(length * 2);
  while (out.length < length) {
    crypto.getRandomValues(buffer);
    for (let i = 0; i < buffer.length && out.length < length; i++) {
      const byte = buffer[i];

      if (byte < 228) out.push(SLUG_ALPHABET[byte % SLUG_ALPHABET.length]);
    }
  }
  return out.join('');
}

function startOfTodayCST(env) {
  const rawValue = env && env.SITE_UTC_OFFSET != null ? String(env.SITE_UTC_OFFSET).trim() : '';
  const raw = rawValue === '' ? NaN : Number(rawValue);
  const minutes = Number.isFinite(raw) && Math.abs(raw) <= 840 ? raw : 480;
  const offset = minutes * 60 * 1000;
  const cst = new Date(Date.now() + offset);
  cst.setUTCHours(0, 0, 0, 0);
  return cst.getTime() - offset;
}

function mapLink(row, origin) {
  const expired = row.expires_at != null && row.expires_at <= Date.now();
  return {
    id: row.id,
    slug: row.slug,
    url: row.url,
    hasPassword: !!row.password_hash,
    expiresAt: row.expires_at == null ? null : row.expires_at,
    expired: expired,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    clicks: row.clicks || 0,
    lastClickAt: row.last_click_at == null ? null : row.last_click_at,
    shortUrl: origin + '/' + row.slug,
    ownerUsername: row.owner_username == null ? null : row.owner_username,
    creatorType: row.is_admin_created ? 'admin' : (row.owner_username ? 'user' : 'guest')
  };
}

function safeRedirectUrl(value) {
  try {
    const parsed = new URL(String(value || ''));
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    return parsed.href;
  } catch (err) {
    return null;
  }
}

function validateTarget(raw, selfHost) {
  const value = String(raw == null ? '' : raw).trim();
  if (!value) return { ok: false, message: '请输入目标网址' };
  if (value.length > MAX_URL_LENGTH) {
    return { ok: false, message: '网址太长了（最多 ' + MAX_URL_LENGTH + ' 个字符）' };
  }
  let parsed;
  try {
    parsed = new URL(value);
  } catch (err) {
    return { ok: false, message: '网址格式不正确，需要以 http:// 或 https:// 开头' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, message: '只支持 http:// 或 https:// 链接' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, message: '网址不能包含用户名或密码' };
  }
  const normalized = parsed.href;
  if (normalized.length > MAX_URL_LENGTH) {
    return { ok: false, message: '网址太长了（最多 ' + MAX_URL_LENGTH + ' 个字符）' };
  }
  const targetHost = parsed.host.toLowerCase().replace(/\.$/, '');
  const self = String(selfHost || '').toLowerCase().replace(/\.$/, '');
  if (self && targetHost === self) {
    return { ok: false, message: '不能把短链指向本服务自己' };
  }
  return { ok: true, url: normalized };
}

function parseExpiry(input) {
  if (input === undefined) return { ok: true, value: undefined };
  if (input === null || input === '') return { ok: true, value: null };
  const ts = typeof input === 'number' ? input : Date.parse(input);
  if (!Number.isFinite(ts)) return { ok: false, message: '过期时间格式不正确' };
  if (ts <= Date.now()) return { ok: false, message: '过期时间必须晚于当前时间' };
  return { ok: true, value: ts };
}

function isUniqueError(err) {
  return /UNIQUE constraint failed/i.test(String(err && err.message ? err.message : err));
}

async function createLink(env, input, origin, selfHost, ownerId = null, adminCreated = false) {
  const target = validateTarget(input.url, selfHost);
  if (!target.ok) return target;

  let slug = String(input.slug == null ? '' : input.slug).trim();
  const custom = !!slug;

  if (custom) {
    slug = slug.toLowerCase();
    if (!SLUG_RE.test(slug)) {
      return { ok: false, message: '后缀只能用字母、数字、下划线或短横线，最长 64 位' };
    }
    if (RESERVED_SLUGS.has(slug.toLowerCase())) {
      return { ok: false, message: '“' + slug + '” 是系统保留路径，换一个吧' };
    }
    const exists = await env.DB.prepare('SELECT 1 AS hit FROM links WHERE slug = ? COLLATE NOCASE')
      .bind(slug)
      .first();
    if (exists) return { ok: false, message: '这个后缀已经被占用了，换一个吧' };
  }

  const password = input.password == null ? '' : String(input.password);
  if (password.length > MAX_PASSWORD_LENGTH) {
    return { ok: false, message: '密码太长了（最多 ' + MAX_PASSWORD_LENGTH + ' 个字符）' };
  }
  if (password && password.length < MIN_PASSWORD_LENGTH) {
    return { ok: false, message: '密码至少需要 ' + MIN_PASSWORD_LENGTH + ' 位' };
  }

  const expiry = parseExpiry(input.expiresAt);
  if (!expiry.ok) return expiry;

  const passwordHash = password ? await hashPassword(password, resolvePbkdf2Iterations(env)) : null;
  const now = Date.now();
  const expireAt = expiry.value === undefined ? null : expiry.value;

  const maxAttempts = custom ? 1 : 6;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!custom) slug = randomSlug(6);
    try {
      await env.DB.prepare(
        'INSERT INTO links (slug, url, password_hash, expires_at, created_at, updated_at) ' +
        'VALUES (?, ?, ?, ?, ?, ?)'
      )
        .bind(slug, target.url, passwordHash, expireAt, now, now)
        .run();
      let linkId = null;
      if (ownerId || adminCreated) {
        const inserted = await env.DB.prepare('SELECT id FROM links WHERE slug = ?').bind(slug).first();
        linkId = inserted ? inserted.id : null;
        if (!linkId) throw new Error('created link id missing');
        try {
          if (ownerId) {
            await env.DB.prepare('INSERT INTO link_owners (link_id, user_id, created_at) VALUES (?, ?, ?)')
              .bind(linkId, ownerId, now)
              .run();
          } else if (adminCreated) {
            await env.DB.prepare('INSERT INTO link_admins (link_id, created_at) VALUES (?, ?)')
              .bind(linkId, now)
              .run();
          }
        } catch (err) {
          await env.DB.prepare('DELETE FROM links WHERE id = ?').bind(linkId).run();
          throw err;
        }
      }
      return {
        ok: true,
        slug: slug,
        shortUrl: origin + '/' + slug,
        item: {
          id: linkId,
          slug: slug,
          url: target.url,
          hasPassword: !!passwordHash,
          expiresAt: expireAt,
          expired: false,
          createdAt: now,
          updatedAt: now,
          clicks: 0,
          lastClickAt: null,
          shortUrl: origin + '/' + slug
        }
      };
    } catch (err) {
      if (isUniqueError(err)) {
        if (custom) return { ok: false, message: '这个后缀已经被占用了，换一个吧' };
        continue;
      }
      throw err;
    }
  }
  return { ok: false, message: '生成失败，请重试' };
}

function shouldCountClick(request, id) {
  const purpose = request.headers.get('purpose') || request.headers.get('sec-purpose') || '';
  if (/prefetch|prerender/i.test(purpose)) return false;
  const ip = request.headers.get('cf-connecting-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    'local';
  const ua = request.headers.get('user-agent') || '';
  const key = id + '|' + ip + '|' + ua;
  const now = Date.now();
  const last = clickDedupe.get(key);
  if (last && now - last < CLICK_DEDUPE_MS) return false;
  clickDedupe.set(key, now);
  if (clickDedupe.size > 20000) {
    const cutoff = now - CLICK_DEDUPE_MS * 2;
    clickDedupe.forEach(function (value, item) {
      if (value < cutoff) clickDedupe.delete(item);
    });
    if (clickDedupe.size > 20000) clickDedupe.clear();
  }
  return true;
}

async function trackClick(env, id) {
  if (!id) return;
  try {
    await env.DB.prepare(
      'UPDATE links SET clicks = clicks + 1, last_click_at = ? WHERE id = ?'
    )
      .bind(Date.now(), id)
      .run();
  } catch (err) {
    console.error('click tracking failed:', err);
  }
}

async function listLinks(env, query, origin, ownerId = null) {
  const now = Date.now();
  const where = [];
  const params = [];

  if (ownerId) {
    where.push('EXISTS (SELECT 1 FROM link_owners lo WHERE lo.link_id = links.id AND lo.user_id = ?)');
    params.push(ownerId);
  }

  if (query.q) {
    const like = '%' + String(query.q).replace(/[!%_]/g, '!$&') + '%';
    where.push("(slug LIKE ? ESCAPE '!' OR url LIKE ? ESCAPE '!')");
    params.push(like, like);
  }
  if (query.filter === 'active') {
    where.push('(expires_at IS NULL OR expires_at > ?)');
    params.push(now);
  } else if (query.filter === 'expired') {
    where.push('expires_at IS NOT NULL AND expires_at <= ?');
    params.push(now);
  } else if (query.filter === 'protected') {
    where.push('password_hash IS NOT NULL');
  }

  const whereSql = where.length ? ' WHERE ' + where.join(' AND ') : '';
  const orderSql =
    query.sort === 'clicks' ? ' ORDER BY clicks DESC, created_at DESC' :
    query.sort === 'old' ? ' ORDER BY created_at ASC' :
    ' ORDER BY created_at DESC';

  const totalRow = await env.DB.prepare('SELECT COUNT(*) AS n FROM links' + whereSql)
    .bind(...params)
    .first();
  const total = totalRow ? totalRow.n : 0;

  const size = query.size;
  const offset = (query.page - 1) * size;

  const rows = await env.DB.prepare(
    'SELECT ' + LINK_LIST_COLUMNS + ' FROM links' + whereSql + orderSql + ' LIMIT ? OFFSET ?'
  )
    .bind(...params, size, offset)
    .all();

  const statsWhere = ownerId
    ? ' WHERE EXISTS (SELECT 1 FROM link_owners lo WHERE lo.link_id = links.id AND lo.user_id = ?)'
    : '';
  const statsParams = ownerId ? [now, startOfTodayCST(env), ownerId] : [now, startOfTodayCST(env)];
  const stats = await env.DB.prepare(
    'SELECT COUNT(*) AS total,' +
    ' COALESCE(SUM(clicks), 0) AS clicks,' +
    ' COALESCE(SUM(CASE WHEN password_hash IS NOT NULL THEN 1 ELSE 0 END), 0) AS protected,' +
    ' COALESCE(SUM(CASE WHEN expires_at IS NOT NULL AND expires_at <= ? THEN 1 ELSE 0 END), 0) AS expired,' +
    ' COALESCE(SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END), 0) AS today' +
    ' FROM links' + statsWhere
  )
    .bind(...statsParams)
    .first();

  return {
    items: (rows.results || []).map((row) => mapLink(row, origin)),
    total: total,
    page: query.page,
    size: size,
    stats: stats || { total: 0, clicks: 0, protected: 0, expired: 0, today: 0 }
  };
}

async function updateLink(env, id, body, origin, selfHost, ownerId = null) {
  const ownerSql = ownerId
    ? ' AND EXISTS (SELECT 1 FROM link_owners lo WHERE lo.link_id = links.id AND lo.user_id = ?)'
    : '';
  const ownerParams = ownerId ? [ownerId] : [];
  const row = await env.DB.prepare('SELECT ' + LINK_LIST_COLUMNS + ' FROM links WHERE id = ?' + ownerSql)
    .bind(id, ...ownerParams)
    .first();
  if (!row) return { ok: false, message: '链接不存在' };

  const sets = [];
  const params = [];

  if (body.url !== undefined) {
    const target = validateTarget(body.url, selfHost);
    if (!target.ok) return target;
    sets.push('url = ?');
    params.push(target.url);
  }

  if (body.slug !== undefined) {
    const slug = String(body.slug == null ? '' : body.slug).trim().toLowerCase();
    if (!SLUG_RE.test(slug)) {
      return { ok: false, message: '后缀只能用字母、数字、下划线或短横线，最长 64 位' };
    }
    if (RESERVED_SLUGS.has(slug.toLowerCase())) {
      return { ok: false, message: '该后缀是系统保留路径' };
    }
    if (slug !== row.slug) {
      const dup = await env.DB.prepare('SELECT 1 AS hit FROM links WHERE slug = ? COLLATE NOCASE AND id != ?')
        .bind(slug, id)
        .first();
      if (dup) return { ok: false, message: '这个后缀已经被占用了' };
      sets.push('slug = ?');
      params.push(slug);
    }
  }

  if (body.password !== undefined) {
    if (body.password === null || body.password === '') {
      sets.push('password_hash = NULL');
    } else {
      const password = String(body.password);
      if (password.length > MAX_PASSWORD_LENGTH) {
        return { ok: false, message: '密码太长了' };
      }
      if (password.length < MIN_PASSWORD_LENGTH) {
        return { ok: false, message: '密码至少需要 ' + MIN_PASSWORD_LENGTH + ' 位' };
      }
      sets.push('password_hash = ?');
      params.push(await hashPassword(password, resolvePbkdf2Iterations(env)));
    }
  }

  if (body.expiresAt !== undefined) {
    const current = row.expires_at == null ? null : Number(row.expires_at);
    if (body.expiresAt === null || body.expiresAt === '') {
      if (current !== null) sets.push('expires_at = NULL');
    } else {
      const ts = typeof body.expiresAt === 'number' ? body.expiresAt : Date.parse(body.expiresAt);
      if (!Number.isFinite(ts)) return { ok: false, message: '过期时间格式不正确' };
      if (ts !== current) {
        if (ts <= Date.now()) return { ok: false, message: '过期时间必须晚于当前时间' };
        sets.push('expires_at = ?');
        params.push(ts);
      }
    }
  }

  if (!sets.length) return { ok: false, message: '没有需要修改的内容' };

  sets.push('updated_at = ?');
  params.push(Date.now());

  try {
    await env.DB.prepare('UPDATE links SET ' + sets.join(', ') + ' WHERE id = ?')
      .bind(...params, id)
      .run();
  } catch (err) {
    if (isUniqueError(err)) return { ok: false, message: '这个后缀已经被占用了' };
    throw err;
  }

  const updated = await env.DB.prepare('SELECT ' + LINK_LIST_COLUMNS + ' FROM links WHERE id = ?')
    .bind(id)
    .first();
  if (!updated) return { ok: false, message: '链接不存在' };
  return { ok: true, item: mapLink(updated, origin) };
}

async function route(request, env, ctx) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const method = request.method;
  const lang = pickLang(request, url);

  if (pathname === '/favicon.ico') return new Response(null, { status: 204 });

  if (!env.DB) return page(renderSetupPage(lang), 500);

  if (pathname === '/') {
    const viewer = await getOptionalUser(request, env);
    return page(renderHomePage(url, lang, viewer));
  }
  if (pathname === '/robots.txt') {
    return new Response('User-agent: *\nDisallow: /admin\nDisallow: /me\nDisallow: /api\n', {
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    });
  }

  if (pathname === '/api/shorten') {
    if (method !== 'POST') return json({ ok: false, message: '请求方法不支持' }, 405);
    return handleApiShorten(request, env, ctx, url);
  }

  if (pathname.startsWith('/api/my/')) return handleUserApi(request, env, ctx, url);

  if (pathname === '/login') {
    if (method === 'POST') return handleUserLogin(request, env, ctx, url, lang);
    if (method !== 'GET' && method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    const user = await getOptionalUser(request, env);
    if (user) return Response.redirect(url.origin + '/me', 303);
    return page(renderUserAuthPage('login', '', lang), 200);
  }

  if (pathname === '/register') {
    if (method === 'POST') return handleUserRegister(request, env, ctx, url, lang);
    if (method !== 'GET' && method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    const user = await getOptionalUser(request, env);
    if (user) return Response.redirect(url.origin + '/me', 303);
    return page(renderUserAuthPage('register', '', lang), 200);
  }

  if (pathname === '/logout') {
    if (method !== 'POST') return Response.redirect(url.origin + '/', 303);
    return handleUserLogout(request, env, url);
  }

  if (pathname === '/me') {
    if (method !== 'GET' && method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    return handleUserPage(request, env, url, lang);
  }

  if (pathname === '/check_password') {
    if (method !== 'POST') return Response.redirect(url.origin + '/', 303);
    return handleCheckPassword(request, env, ctx);
  }

  if (pathname === '/admin') {
    if (method === 'POST') return handleLogin(request, env, ctx, url, lang);
    if (method !== 'GET' && method !== 'HEAD') return new Response('Method Not Allowed', { status: 405 });
    return handleAdminPage(request, env, url, lang);
  }

  if (pathname === '/admin/login' && method === 'POST') return handleLogin(request, env, ctx, url, lang);
  if (pathname === '/admin/login') return Response.redirect(url.origin + '/admin', 303);
  if (pathname === '/admin/logout') {
    if (method !== 'POST') return Response.redirect(url.origin + '/admin', 303);
    return handleLogout(request, env, url);
  }
  if (pathname.startsWith('/admin/api/')) return handleAdminApi(request, env, url);

  if (pathname.length > 1) return handleRedirect(request, env, ctx, pathname.slice(1), lang);

  return new Response('Not Found', { status: 404 });
}

async function handleApiShorten(request, env, ctx, url) {
  const rate = await checkRateLimit(env, request, 'create', 30, 60 * 60 * 1000, ctx);
  if (!rate.ok) {
    return json({ ok: false, message: '请求过于频繁，请稍后再试' }, 429, {
      'retry-after': String(rate.retryAfter)
    });
  }

  const body = await readJson(request);
  if (!body) return json({ ok: false, message: '请求格式不正确' }, 400);

  const viewer = await getOptionalUser(request, env);
  if (viewer && !isSameOrigin(request, url)) {
    return json({ ok: false, message: '非法请求来源' }, 403);
  }
  const result = await createLink(env, body, url.origin, url.host, viewer ? viewer.id : null);
  if (!result.ok) return json({ ok: false, message: result.message }, 400);

  return json({ ok: true, slug: result.slug, shortUrl: result.shortUrl });
}

async function handleRedirect(request, env, ctx, slug, lang) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  if (!slug || slug.length > 128) return page(renderNotFoundPage(lang), 404);

  const row = await env.DB.prepare(
    'SELECT id, slug, url, password_hash, expires_at FROM links WHERE slug = ? COLLATE NOCASE'
  )
    .bind(slug)
    .first();

  if (!row) return page(renderNotFoundPage(lang), 404);
  if (row.expires_at != null && Date.now() >= row.expires_at) return page(renderExpiredPage(lang), 410);

  if (row.password_hash) {
    const hasError = new URL(request.url).searchParams.get('e') === '1';
    return page(renderPasswordPage(slug, hasError, lang));
  }

  const target = safeRedirectUrl(row.url);
  if (!target) return page(renderNotFoundPage(lang), 404);

  if (request.method === 'GET' && shouldCountClick(request, row.id)) {
    ctx.waitUntil(trackClick(env, row.id));
  }
  return new Response(null, {
    status: 302,
    headers: { location: target, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' }
  });
}

async function handleCheckPassword(request, env, ctx) {
  if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
  const raw = await readTextLimited(request);
  if (!raw.ok) return new Response(raw.tooLarge ? 'Payload Too Large' : 'Bad Request', { status: raw.tooLarge ? 413 : 400 });
  const form = new URLSearchParams(raw.text);

  const slug = String(form.get('slug') || '');
  const password = String(form.get('password') || '');
  const url = new URL(request.url);
  const lang = pickLang(request, url);

  if (!slug || slug.length > 128) return page(renderNotFoundPage(lang), 404);

  const rate = await checkRateLimit(env, request, 'password:' + slug.toLowerCase(), 20, 10 * 60 * 1000, ctx);
  if (!rate.ok) return tooMany(rate.retryAfter);

  if (password.length > MAX_PASSWORD_LENGTH) {
    await sleep(300);
    return Response.redirect(url.origin + '/' + encodeURIComponent(slug) + '?e=1', 303);
  }

  const row = await env.DB.prepare(
    'SELECT id, url, password_hash, expires_at FROM links WHERE slug = ? COLLATE NOCASE'
  )
    .bind(slug)
    .first();

  if (!row) return page(renderNotFoundPage(lang), 404);
  if (row.expires_at != null && Date.now() >= row.expires_at) return page(renderExpiredPage(lang), 410);

  if (row.password_hash) {
    const passed = await verifyPassword(password, row.password_hash);
    if (!passed) {
      await sleep(300);
      return Response.redirect(
        url.origin + '/' + encodeURIComponent(slug) + '?e=1',
        303
      );
    }
  }

  const target = safeRedirectUrl(row.url);
  if (!target) return page(renderNotFoundPage(lang), 404);

  if (shouldCountClick(request, row.id)) ctx.waitUntil(trackClick(env, row.id));
  return new Response(null, {
    status: 302,
    headers: { location: target, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' }
  });
}


function usernameError(username) {
  if (username.length < MIN_USERNAME_LENGTH) return '用户名至少需要 3 个字符';
  if (username.length > MAX_USERNAME_LENGTH || !USERNAME_RE.test(username)) {
    return '用户名只能包含字母、数字、下划线和短横线';
  }
  return null;
}

async function readAuthBody(request) {
  const raw = await readTextLimited(request);
  if (!raw.ok) return { ok: false, tooLarge: raw.tooLarge };
  const type = request.headers.get('content-type') || '';
  const out = { ok: true, username: '', password: '', confirm: '' };
  try {
    if (type.includes('application/json')) {
      const body = JSON.parse(raw.text);
      out.username = String(body && body.username != null ? body.username : '').trim();
      out.password = String(body && body.password != null ? body.password : '');
      out.confirm = String(body && body.confirm != null ? body.confirm : '');
    } else {
      const form = new URLSearchParams(raw.text);
      out.username = String(form.get('username') || '').trim();
      out.password = String(form.get('password') || '');
      out.confirm = String(form.get('confirm') || '');
    }
  } catch (err) {
    out.ok = false;
  }
  return out;
}

async function handleUserPage(request, env, url, lang) {
  const user = await verifyUserSession(env, getCookie(request, USER_SESSION_COOKIE));
  if (!user) return Response.redirect(url.origin + '/login', 303);
  return page(renderUserPage(user, lang), 200);
}

async function handleUserLogin(request, env, ctx, url, lang) {
  if (!isSameOrigin(request, url)) return new Response('Forbidden', { status: 403 });
  if (!hasSessionSecret(env)) {
    return page(renderUserAuthPage('login', '站点还没有配置会话密钥，暂时无法登录。', lang), 500);
  }
  const rate = await checkRateLimit(env, request, 'user-login', 10, 10 * 60 * 1000, ctx);
  if (!rate.ok) return page(renderUserAuthPage('login', '请求过于频繁，请稍后再试', lang), 429);

  const body = await readAuthBody(request);
  if (!body.ok) {
    return new Response(body.tooLarge ? 'Payload Too Large' : 'Bad Request', { status: body.tooLarge ? 413 : 400 });
  }
  if (!body.username || !body.password) {
    return page(renderUserAuthPage('login', '用户名或密码不正确，请重试。', lang), 400);
  }

  const row = await env.DB.prepare('SELECT id, username, password_hash FROM users WHERE username = ? COLLATE NOCASE')
    .bind(body.username)
    .first();
  const passed = !!row && await verifyPassword(body.password, row.password_hash);
  if (!passed) {
    await sleep(400);
    return page(renderUserAuthPage('login', '用户名或密码不正确，请重试。', lang), 401);
  }

  const token = await createUserSession(env, row.id);
  const secure = url.protocol === 'https:';
  return new Response(null, {
    status: 303,
    headers: {
      location: '/me',
      'set-cookie': buildCookie(USER_SESSION_COOKIE, token, SESSION_TTL, secure),
      'cache-control': 'no-store'
    }
  });
}

async function handleUserRegister(request, env, ctx, url, lang) {
  if (!isSameOrigin(request, url)) return new Response('Forbidden', { status: 403 });
  if (!hasSessionSecret(env)) {
    return page(renderUserAuthPage('register', '站点还没有配置会话密钥，暂时无法注册。', lang), 500);
  }
  const rate = await checkRateLimit(env, request, 'user-register', 5, 60 * 60 * 1000, ctx);
  if (!rate.ok) return page(renderUserAuthPage('register', '请求过于频繁，请稍后再试', lang), 429);

  const body = await readAuthBody(request);
  if (!body.ok) {
    return new Response(body.tooLarge ? 'Payload Too Large' : 'Bad Request', { status: body.tooLarge ? 413 : 400 });
  }
  const nameErr = usernameError(body.username);
  if (nameErr) return page(renderUserAuthPage('register', nameErr, lang), 400);
  if (body.password.length < MIN_USER_PASSWORD_LENGTH) {
    return page(renderUserAuthPage('register', '密码至少需要 8 位', lang), 400);
  }
  if (body.password.length > MAX_PASSWORD_LENGTH) {
    return page(renderUserAuthPage('register', '密码太长了', lang), 400);
  }
  if (body.password !== body.confirm) {
    return page(renderUserAuthPage('register', '两次输入的密码不一致', lang), 400);
  }

  const exists = await env.DB.prepare('SELECT 1 AS hit FROM users WHERE username = ? COLLATE NOCASE')
    .bind(body.username)
    .first();
  if (exists) return page(renderUserAuthPage('register', '用户名已被占用', lang), 409);

  const now = Date.now();
  try {
    await env.DB.prepare('INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)')
      .bind(body.username, await hashPassword(body.password, resolvePbkdf2Iterations(env)), now)
      .run();
  } catch (err) {
    if (isUniqueError(err)) return page(renderUserAuthPage('register', '用户名已被占用', lang), 409);
    throw err;
  }

  const user = await env.DB.prepare('SELECT id FROM users WHERE username = ? COLLATE NOCASE')
    .bind(body.username)
    .first();
  if (!user) throw new Error('created user missing');
  const token = await createUserSession(env, user.id);
  const secure = url.protocol === 'https:';
  return new Response(null, {
    status: 303,
    headers: {
      location: '/me',
      'set-cookie': buildCookie(USER_SESSION_COOKIE, token, SESSION_TTL, secure),
      'cache-control': 'no-store'
    }
  });
}

async function handleUserLogout(request, env, url) {
  if (!isSameOrigin(request, url)) return new Response('Forbidden', { status: 403 });
  const token = getCookie(request, USER_SESSION_COOKIE);
  if (token && hasSessionSecret(env)) {
    const parts = String(token).split('.');
    if (parts.length === 4 && parts[0] === 'v1') {
      const expected = await signToken(env, parts[0] + '.' + parts[1] + '.' + parts[2]);
      if (timingSafeEqual(parts[3], expected)) {
        try {
          await env.DB.prepare('DELETE FROM user_sessions WHERE jti = ?').bind(parts[2]).run();
        } catch (err) {
          console.error('user session revoke failed:', err);
        }
      }
    }
  }
  const secure = url.protocol === 'https:';
  return new Response(null, {
    status: 303,
    headers: {
      location: '/',
      'set-cookie': buildCookie(USER_SESSION_COOKIE, '', 0, secure),
      'cache-control': 'no-store'
    }
  });
}

async function handleUserApi(request, env, ctx, url) {
  const user = await verifyUserSession(env, getCookie(request, USER_SESSION_COOKIE));
  if (!user) return json({ ok: false, message: '请先登录' }, 401);
  if (request.method !== 'GET' && !isSameOrigin(request, url)) {
    return json({ ok: false, message: '非法请求来源' }, 403);
  }

  const parts = url.pathname.split('/').filter(Boolean);
  const resource = parts[2] || '';
  const rawId = parts[3] || '';
  const id = /^[1-9]\d*$/.test(rawId) && Number.isSafeInteger(Number(rawId)) ? Number(rawId) : null;
  if (resource !== 'links') return json({ ok: false, message: '接口不存在' }, 404);

  if (request.method === 'GET') {
    const pageNum = Math.min(10000, Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1));
    const size = Math.min(100, Math.max(5, parseInt(url.searchParams.get('size') || '20', 10) || 20));
    const filterRaw = url.searchParams.get('filter') || 'all';
    const sortRaw = url.searchParams.get('sort') || 'new';
    const data = await listLinks(env, {
      page: pageNum,
      size: size,
      q: (url.searchParams.get('q') || '').trim().slice(0, 100),
      filter: ['active', 'expired', 'protected'].includes(filterRaw) ? filterRaw : 'all',
      sort: ['new', 'old', 'clicks'].includes(sortRaw) ? sortRaw : 'new'
    }, url.origin, user.id);
    return json(Object.assign({ ok: true }, data));
  }

  if (request.method === 'POST') {
    const rate = await checkRateLimit(env, request, 'user-create:' + user.id, 60, 60 * 60 * 1000, ctx);
    if (!rate.ok) {
      return json({ ok: false, message: '请求过于频繁，请稍后再试' }, 429, {
        'retry-after': String(rate.retryAfter)
      });
    }
    const body = await readJson(request);
    if (!body) return json({ ok: false, message: '请求格式不正确' }, 400);
    const result = await createLink(env, body, url.origin, url.host, user.id);
    if (!result.ok) return json({ ok: false, message: result.message }, 400);
    return json({ ok: true, item: result.item });
  }

  if (request.method === 'PUT' && id) {
    const body = await readJson(request);
    if (!body) return json({ ok: false, message: '请求格式不正确' }, 400);
    const result = await updateLink(env, id, body, url.origin, url.host, user.id);
    if (!result.ok) return json({ ok: false, message: result.message }, result.message === '链接不存在' ? 404 : 400);
    return json({ ok: true, item: result.item });
  }

  if (request.method === 'DELETE' && id) {
    const res = await env.DB.prepare(
      'DELETE FROM links WHERE id = ? AND EXISTS ' +
      '(SELECT 1 FROM link_owners lo WHERE lo.link_id = links.id AND lo.user_id = ?)'
    ).bind(id, user.id).run();
    if (!res.meta || res.meta.changes === 0) {
      return json({ ok: false, message: '链接不存在' }, 404);
    }
    try {
      await env.DB.prepare('DELETE FROM link_owners WHERE link_id = ?').bind(id).run();
    } catch (err) {
      console.error('owner cleanup failed:', err);
    }
    return json({ ok: true });
  }

  return json({ ok: false, message: '接口不存在' }, 404);
}

async function handleAdminPage(request, env, url, lang) {
  const token = getCookie(request, SESSION_COOKIE);
  const authed = await verifySession(env, token);
  if (!authed) {
    return page(renderLoginPage(url.searchParams.get('e') === '1', !env.ADMIN_PASSWORD, lang), 200);
  }
  return page(renderAdminPage(lang), 200);
}

async function handleLogin(request, env, ctx, url, lang) {
  if (!isSameOrigin(request, url)) return new Response('Forbidden', { status: 403 });
  if (!env.ADMIN_PASSWORD) return page(renderLoginPage(true, true, lang), 500);

  const rate = await checkRateLimit(env, request, 'login', 10, 10 * 60 * 1000, ctx);
  if (!rate.ok) return tooMany(rate.retryAfter);

  const raw = await readTextLimited(request);
  if (!raw.ok) return new Response(raw.tooLarge ? 'Payload Too Large' : 'Bad Request', { status: raw.tooLarge ? 413 : 400 });

  let password = '';
  const type = request.headers.get('content-type') || '';
  try {
    if (type.includes('application/json')) {
      const body = JSON.parse(raw.text);
      password = String(body && body.password ? body.password : '');
    } else {
      password = String(new URLSearchParams(raw.text).get('password') || '');
    }
  } catch (err) {
    password = '';
  }

  const passed = timingSafeEqual(password, env.ADMIN_PASSWORD);
  if (!passed) {
    await sleep(400);
    return Response.redirect(url.origin + '/admin?e=1', 303);
  }

  const token = await createSession(env);
  const secure = url.protocol === 'https:';
  return new Response(null, {
    status: 303,
    headers: {
      location: '/admin',
      'set-cookie': buildCookie(SESSION_COOKIE, token, SESSION_TTL, secure),
      'cache-control': 'no-store'
    }
  });
}

async function handleLogout(request, env, url) {
  if (!isSameOrigin(request, url)) return new Response('Forbidden', { status: 403 });
  const token = getCookie(request, SESSION_COOKIE);
  if (token && hasSessionSecret(env)) {
    const parts = String(token).split('.');
    if (parts.length === 4 && parts[0] === 'v1') {
      const expected = await signToken(env, parts[0] + '.' + parts[1] + '.' + parts[2]);
      if (timingSafeEqual(parts[3], expected)) {
        try {
          await env.DB.prepare('DELETE FROM sessions WHERE jti = ?').bind(parts[2]).run();
        } catch (err) {
          console.error('session revoke failed:', err);
        }
      }
    }
  }
  const secure = url.protocol === 'https:';
  return new Response(null, {
    status: 303,
    headers: {
      location: '/admin',
      'set-cookie': buildCookie(SESSION_COOKIE, '', 0, secure),
      'cache-control': 'no-store'
    }
  });
}

async function handleAdminApi(request, env, url) {
  const authed = await verifySession(env, getCookie(request, SESSION_COOKIE));
  if (!authed) return json({ ok: false, message: '登录已过期，请重新登录' }, 401);

  if (request.method !== 'GET' && !isSameOrigin(request, url)) {
    return json({ ok: false, message: '非法请求来源' }, 403);
  }

  const parts = url.pathname.split('/').filter(Boolean);
  const resource = parts[2] || '';
  const rawId = parts[3] || '';
  const id = /^[1-9]\d*$/.test(rawId) && Number.isSafeInteger(Number(rawId)) ? Number(rawId) : null;

  if (resource === 'users') {
    if (request.method === 'GET') {
      const pageNum = Math.min(10000, Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1));
      const size = Math.min(100, Math.max(5, parseInt(url.searchParams.get('size') || '20', 10) || 20));
      const q = (url.searchParams.get('q') || '').trim().slice(0, 100);
      const whereSql = q ? " WHERE u.username LIKE ? ESCAPE '!'" : '';
      const params = [];
      if (q) params.push('%' + q.replace(/[!%_]/g, '!$&') + '%');
      const totalRow = await env.DB.prepare('SELECT COUNT(*) AS n FROM users u' + whereSql)
        .bind(...params)
        .first();
      const rows = await env.DB.prepare(
        'SELECT u.id, u.username, u.created_at, ' +
        '(SELECT COUNT(*) FROM link_owners lo WHERE lo.user_id = u.id) AS link_count ' +
        'FROM users u' + whereSql + ' ORDER BY u.created_at DESC LIMIT ? OFFSET ?'
      )
        .bind(...params, size, (pageNum - 1) * size)
        .all();
      return json({
        ok: true,
        items: rows.results || [],
        total: totalRow ? totalRow.n : 0,
        page: pageNum,
        size: size
      });
    }

    if (request.method === 'DELETE' && id) {
      const user = await env.DB.prepare('SELECT id, username FROM users WHERE id = ?').bind(id).first();
      if (!user) return json({ ok: false, message: '用户不存在' }, 404);
      const owned = await env.DB.prepare('SELECT COUNT(*) AS n FROM link_owners WHERE user_id = ?').bind(id).first();
      await env.DB.batch([
        env.DB.prepare('DELETE FROM links WHERE id IN (SELECT link_id FROM link_owners WHERE user_id = ?)').bind(id),
        env.DB.prepare('DELETE FROM link_admins WHERE link_id IN (SELECT link_id FROM link_owners WHERE user_id = ?)').bind(id),
        env.DB.prepare('DELETE FROM link_owners WHERE user_id = ?').bind(id),
        env.DB.prepare('DELETE FROM user_sessions WHERE user_id = ?').bind(id),
        env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id)
      ]);
      return json({ ok: true, deletedLinks: owned ? owned.n : 0 });
    }

    return json({ ok: false, message: '接口不存在' }, 404);
  }

  if (resource === 'links') {
    if (request.method === 'GET') {
      const pageNum = Math.min(10000, Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1));
      const size = Math.min(100, Math.max(5, parseInt(url.searchParams.get('size') || '20', 10) || 20));
      const filterRaw = url.searchParams.get('filter') || 'all';
      const sortRaw = url.searchParams.get('sort') || 'new';

      const data = await listLinks(
        env,
        {
          page: pageNum,
          size: size,
          q: (url.searchParams.get('q') || '').trim().slice(0, 100),
          filter: ['active', 'expired', 'protected'].includes(filterRaw) ? filterRaw : 'all',
          sort: ['new', 'old', 'clicks'].includes(sortRaw) ? sortRaw : 'new'
        },
        url.origin
      );

      return json(Object.assign({ ok: true }, data));
    }

    if (request.method === 'POST') {
      const body = await readJson(request);
      if (!body) return json({ ok: false, message: '请求格式不正确' }, 400);
      const result = await createLink(env, body, url.origin, url.host, null, true);
      if (!result.ok) return json({ ok: false, message: result.message }, 400);
      return json({ ok: true, item: result.item });
    }

    if (request.method === 'PUT' && id) {
      const body = await readJson(request);
      if (!body) return json({ ok: false, message: '请求格式不正确' }, 400);
      const result = await updateLink(env, id, body, url.origin, url.host);
      if (!result.ok) return json({ ok: false, message: result.message }, 400);
      return json({ ok: true, item: result.item });
    }

    if (request.method === 'DELETE' && id) {
      const res = await env.DB.prepare('DELETE FROM links WHERE id = ?').bind(id).run();
      if (!res.meta || res.meta.changes === 0) {
        return json({ ok: false, message: '链接不存在' }, 404);
      }
      try {
        await env.DB.prepare('DELETE FROM link_owners WHERE link_id = ?').bind(id).run();
        await env.DB.prepare('DELETE FROM link_admins WHERE link_id = ?').bind(id).run();
      } catch (err) {
        console.error('owner cleanup failed:', err);
      }
      return json({ ok: true });
    }
  }

  return json({ ok: false, message: '接口不存在' }, 404);
}

const ICON = {
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 4.9"/><path d="M14 11a5 5 0 0 0-7.1 0L4.5 13.4a5 5 0 0 0 7.1 7.1L13 19.1"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M19 14v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
  cursor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l6.5 16 2.1-6.2 6.4-2.1z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

const THEME_INIT =
  "(function(){try{var t=localStorage.getItem('sl-theme');" +
  "if(t!=='dark'&&t!=='light'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}" +
  "document.documentElement.setAttribute('data-theme',t);}catch(e){" +
  "document.documentElement.setAttribute('data-theme','light');}})();";

const BASE_CSS = `
*,*::before,*::after{box-sizing:border-box}
:root{
  color-scheme:light;
  --bg:#f5f6fa;
  --surface:#ffffff;
  --surface-2:#f3f5f9;
  --surface-glass:rgba(255,255,255,.82);
  --text:#0f172a;
  --text-2:#475569;
  --muted:#7b8798;
  --border:#e5e8ef;
  --border-strong:#d3d9e4;
  --brand:#5b5bd6;
  --brand-2:#8b5cf6;
  --brand-soft:rgba(91,91,214,.09);
  --ok:#0f9960;
  --ok-soft:rgba(15,153,96,.10);
  --warn:#b45309;
  --warn-soft:rgba(245,158,11,.14);
  --danger:#dc2626;
  --danger-soft:rgba(220,38,38,.09);
  --radius:12px;
  --shadow-sm:0 1px 2px rgba(15,23,42,.06);
  --shadow-lg:0 1px 2px rgba(15,23,42,.04),0 30px 60px -32px rgba(15,23,42,.35);
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
}
[data-theme=dark]{
  color-scheme:dark;
  --bg:#090c13;
  --surface:#111623;
  --surface-2:#171e2c;
  --surface-glass:rgba(17,22,35,.86);
  --text:#e9edf5;
  --text-2:#b4bfd0;
  --muted:#8a96a8;
  --border:#212a3a;
  --border-strong:#2e3a4d;
  --brand:#7f7ff5;
  --brand-2:#a78bfa;
  --brand-soft:rgba(127,127,245,.15);
  --ok:#34d399;
  --ok-soft:rgba(52,211,153,.13);
  --warn:#fbbf24;
  --warn-soft:rgba(251,191,36,.14);
  --danger:#f87171;
  --danger-soft:rgba(248,113,113,.12);
  --shadow-lg:0 1px 2px rgba(0,0,0,.3),0 30px 60px -30px rgba(0,0,0,.8);
}
html,body{margin:0;padding:0}
body{
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  background:var(--bg);color:var(--text);
  -webkit-font-smoothing:antialiased;
  font-size:15px;line-height:1.5;
}
h1,h2,h3,p{margin:0}
a{color:inherit}
button{font:inherit}
::selection{background:var(--brand-soft)}
:focus-visible{outline:2px solid var(--brand);outline-offset:2px}

.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:7px;
  height:38px;padding:0 14px;border-radius:10px;border:1px solid transparent;
  font-size:13.5px;font-weight:600;cursor:pointer;text-decoration:none;
  transition:transform .16s ease,background .16s ease,border-color .16s ease,box-shadow .16s ease,opacity .16s ease;
  white-space:nowrap;user-select:none;
}
.btn:disabled{opacity:.55;cursor:not-allowed;transform:none!important}
.btn svg{width:16px;height:16px}
.btn-primary{background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;box-shadow:0 8px 20px -10px rgba(91,91,214,.9)}
.btn-primary:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 12px 26px -12px rgba(91,91,214,.95)}
.btn-primary:active:not(:disabled){transform:translateY(0)}
.btn-ghost{background:transparent;color:var(--text-2);border-color:var(--border)}
.btn-ghost:hover:not(:disabled){background:var(--surface-2);color:var(--text)}
.btn-soft{background:var(--brand-soft);color:var(--brand);border-color:transparent}
.btn-soft:hover:not(:disabled){background:var(--brand-soft);filter:brightness(.97)}
.btn-danger{background:var(--danger);color:#fff}
.btn-danger:hover:not(:disabled){filter:brightness(1.05)}
.btn-sm{height:32px;padding:0 11px;font-size:12.5px;border-radius:9px}
.btn-lg{height:46px;font-size:14.5px;border-radius:12px}
.btn-block{width:100%}

.icon-btn{
  display:inline-flex;align-items:center;justify-content:center;
  width:34px;height:34px;padding:0;border-radius:10px;border:1px solid transparent;
  background:transparent;color:var(--muted);cursor:pointer;
  transition:background .16s ease,color .16s ease,border-color .16s ease;
}
.icon-btn:hover{background:var(--surface-2);color:var(--text)}
.icon-btn svg{width:17px;height:17px}
.icon-btn.sm{width:28px;height:28px;border-radius:8px}
.icon-btn.sm svg{width:15px;height:15px}
.icon-btn.danger:hover{background:var(--danger-soft);color:var(--danger)}
html[data-theme=dark] .i-sun{display:none}
html[data-theme=light] .i-moon{display:none}

.field{margin-bottom:16px;min-width:0}
.label{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--text-2);margin-bottom:7px}
.opt{font-size:10.5px;font-weight:500;color:var(--muted);border:1px solid var(--border);border-radius:99px;padding:1px 6px;line-height:1.5}
.control{
  display:flex;align-items:center;gap:8px;height:44px;padding:0 12px;
  background:var(--surface);border:1px solid var(--border);border-radius:11px;
  transition:border-color .16s ease,box-shadow .16s ease;
}
.control:focus-within{border-color:var(--brand);box-shadow:0 0 0 4px var(--brand-soft)}
.control.is-invalid{border-color:var(--danger);box-shadow:0 0 0 4px var(--danger-soft)}
.control .lead{display:inline-flex;color:var(--muted);flex:none}
.control .lead svg{width:17px;height:17px}
.control input{
  flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;
  font:inherit;font-size:14px;color:var(--text);
}
.control input::placeholder{color:var(--muted);opacity:.8}
.prefix{
  flex:none;max-width:42%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-family:var(--mono);font-size:11.5px;color:var(--muted);
  background:var(--surface-2);border-radius:7px;padding:4px 7px;
}
.mini-btn{
  flex:none;border:0;background:transparent;color:var(--muted);font-size:12px;
  cursor:pointer;padding:4px 2px;border-radius:6px;
}
.mini-btn:hover{color:var(--brand)}
.msg{min-height:0;margin:6px 0 0;font-size:12px;color:var(--danger);display:none}
.msg.show{display:block}

.badge{
  display:inline-flex;align-items:center;gap:4px;
  font-size:11.5px;font-weight:600;line-height:1.7;
  padding:1px 7px;border-radius:6px;white-space:nowrap;
}
.badge-muted{background:var(--surface-2);color:var(--muted)}
.badge-brand{background:var(--brand-soft);color:var(--brand)}
.badge-ok{background:var(--ok-soft);color:var(--ok)}
.badge-warn{background:var(--warn-soft);color:var(--warn)}
.badge-danger{background:var(--danger-soft);color:var(--danger)}

.toasts{position:fixed;right:20px;bottom:20px;z-index:200;display:flex;flex-direction:column;gap:9px;pointer-events:none}
.toast{
  pointer-events:auto;min-width:200px;max-width:min(360px,calc(100vw - 40px));
  background:var(--surface);border:1px solid var(--border);border-left:3px solid var(--brand);
  border-radius:11px;padding:11px 14px;font-size:13px;color:var(--text);
  box-shadow:var(--shadow-lg);animation:toastIn .2s ease;
  transition:opacity .35s ease,transform .35s ease;
}
.toast.ok{border-left-color:var(--ok)}
.toast.error{border-left-color:var(--danger)}
.toast.out{opacity:0;transform:translateY(6px)}
@keyframes toastIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

.spinner{
  width:15px;height:15px;border-radius:50%;flex:none;display:none;
  border:2px solid rgba(255,255,255,.4);border-top-color:#fff;
  animation:spin .7s linear infinite;
}
.is-loading .spinner{display:inline-block}
@keyframes spin{to{transform:rotate(360deg)}}

.modal{
  border:0;padding:0;border-radius:16px;background:var(--surface);color:var(--text);
  width:min(500px,calc(100vw - 28px));max-height:calc(100vh - 40px);
  box-shadow:0 40px 90px -30px rgba(2,6,23,.55);
}
.modal::backdrop{background:rgba(10,15,25,.5);backdrop-filter:blur(3px)}
.modal[open]{animation:modalIn .18s ease}
@keyframes modalIn{from{opacity:0;transform:translateY(8px) scale(.99)}to{opacity:1;transform:none}}
.modal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 0}
.modal-head h2{font-size:16px;font-weight:700}
.modal-body{padding:16px 20px 4px}
.modal-foot{display:flex;justify-content:flex-end;gap:9px;padding:14px 20px 18px}
.form-error{
  display:none;margin:4px 0 10px;padding:9px 11px;border-radius:9px;
  background:var(--danger-soft);color:var(--danger);font-size:12.5px;
}
.form-error.show{display:block}
.lang-select{
  height:28px;padding:0 4px;border-radius:7px;border:1px solid var(--border);
  background:var(--surface);color:var(--text-2);font-size:12px;cursor:pointer;
}
.lang-select:hover{border-color:var(--border-strong)}
.lang-select:focus-visible{outline:2px solid var(--brand);outline-offset:1px}
.foot-right{display:flex;align-items:center;gap:12px}
.foot-sep{color:var(--muted);opacity:.7}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}
}
`;

const PUBLIC_CSS = `
body.page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:32px 18px;position:relative;overflow-x:hidden}
.ambient{
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(620px 420px at 12% 4%, rgba(91,91,214,.20), transparent 62%),
    radial-gradient(560px 420px at 90% 14%, rgba(139,92,246,.18), transparent 64%),
    radial-gradient(720px 520px at 52% 104%, rgba(56,189,248,.14), transparent 64%);
}
[data-theme=dark] .ambient{opacity:.9}
.stage{position:relative;z-index:1;width:100%;max-width:644px}
.card{
  background:var(--surface);border:1px solid var(--border);border-radius:22px;
  padding:30px;box-shadow:var(--shadow-lg);
}
.card-head{display:flex;align-items:center;gap:14px;margin-bottom:26px}
.logo{
  width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;color:#fff;
  background:linear-gradient(135deg,var(--brand),var(--brand-2));
  box-shadow:0 10px 22px -12px rgba(91,91,214,.95);
}
.logo svg{width:22px;height:22px}
.head-copy{flex:1;min-width:0}
.head-copy h1{font-size:19px;font-weight:700;letter-spacing:-.01em}
.head-copy p{font-size:12.5px;color:var(--muted);margin-top:3px}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:8px}
.chip{
  height:27px;padding:0 10px;border-radius:99px;border:1px solid var(--border);
  background:transparent;color:var(--text-2);font-size:12px;font-weight:500;cursor:pointer;
  transition:all .16s ease;
}
.chip:hover{border-color:var(--border-strong)}
.chip.is-on{background:var(--brand-soft);border-color:transparent;color:var(--brand);font-weight:600}
.card-foot{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  margin-top:22px;padding-top:16px;border-top:1px solid var(--border);
  font-size:12px;color:var(--muted);
}
.card-foot a{color:var(--text-2);text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:5px}
.card-foot a:hover{color:var(--brand)}
.card-foot a svg{width:14px;height:14px}
.host-chip{font-family:var(--mono);font-size:11.5px;padding:3px 8px;border-radius:6px;background:var(--surface-2);max-width:56%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.result{
  margin-top:22px;padding:16px;border:1px solid var(--border);border-radius:14px;
  background:linear-gradient(180deg,var(--brand-soft),transparent 76%);
  animation:pop .26s ease;
}
@keyframes pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.result-head{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--text-2)}
.ok-dot{width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 4px var(--ok-soft)}
.result-link{
  display:flex;align-items:center;gap:10px;justify-content:space-between;
  margin:12px 0 10px;padding:11px 12px;border-radius:11px;
  background:var(--surface);border:1px dashed var(--border-strong);
}
.result-link a{
  font-family:var(--mono);font-size:13.5px;color:var(--brand);text-decoration:none;
  word-break:break-all;line-height:1.45;
}
.result-link a:hover{text-decoration:underline}
.result-tools{display:flex;flex-wrap:wrap;gap:7px}
.qr-box{margin-top:12px;display:flex;justify-content:center;padding:12px;background:var(--surface);border-radius:11px;border:1px solid var(--border)}
.qr-box svg{width:190px;height:190px;border-radius:6px}
.qr-loading,.qr-fail{font-size:12.5px;color:var(--muted);padding:10px 0}
@media (max-width:560px){
  body.page{padding:18px 12px}
  .card{padding:22px 18px;border-radius:18px}
  .grid-2{grid-template-columns:1fr;gap:0}
  .head-copy h1{font-size:17.5px}
}
`;

const PUBLIC_JS = `
(function(){
  'use strict';
  var $ = function(s){ return document.querySelector(s); };
  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(ch){
      if (ch === '&') return '&amp;';
      if (ch === '<') return '&lt;';
      if (ch === '>') return '&gt;';
      if (ch === '"') return '&quot;';
      return '&#39;';
    });
  }
  var form = $('#form');
  var urlInput = $('#url');
  var slugInput = $('#slug');
  var passwordInput = $('#password');
  var expiryInput = $('#expiry');
  var submitBtn = $('#submitBtn');
  var resultBox = $('#result');
  var toastBox = $('#toasts');
  var chips = document.querySelectorAll('#chips .chip');

  $('#prefix').textContent = location.host + '/';
  $('#hostLabel').textContent = location.host;

  function toast(message, type){
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = message;
    toastBox.appendChild(el);
    setTimeout(function(){ el.classList.add('out'); }, 2400);
    setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 2900);
  }

  $('#themeBtn').addEventListener('click', function(){
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('sl-theme', next); } catch(e){}
  });

  function pad(n){ return n < 10 ? '0' + n : String(n); }
  function toInput(ts){
    var d = new Date(ts);
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function markChip(active){
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('is-on', chips[i] === active);
  }
  for (var i = 0; i < chips.length; i++){
    chips[i].addEventListener('click', function(){
      var minutes = parseInt(this.getAttribute('data-min'), 10);
      markChip(this);
      expiryInput.value = minutes > 0 ? toInput(Date.now() + minutes * 60000) : '';
    });
  }
  expiryInput.addEventListener('input', function(){ markChip(null); });

  $('#revealBtn').addEventListener('click', function(){
    var isPwd = passwordInput.type === 'password';
    passwordInput.type = isPwd ? 'text' : 'password';
    this.textContent = isPwd ? '隐藏' : '显示';
  });

  function setFieldError(message){
    var msg = $('#urlMsg');
    msg.textContent = message || '';
    msg.classList.toggle('show', !!message);
    $('#urlCtl').classList.toggle('is-invalid', !!message);
    if (message) urlInput.focus();
  }
  urlInput.addEventListener('input', function(){ setFieldError(''); });

  function setLoading(loading){
    submitBtn.disabled = loading;
    submitBtn.classList.toggle('is-loading', loading);
    submitBtn.querySelector('.btn-label').textContent = loading ? '生成中…' : '生成短链接';
  }

  function copyText(text){
    if (navigator.clipboard && navigator.clipboard.writeText){
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (e) { reject(e); }
    });
  }

  var qrLoading = false;
  function loadQr(cb){
    if (window.qrcode) return cb(null);
    if (qrLoading) { setTimeout(function(){ loadQr(cb); }, 300); return; }
    qrLoading = true;
    var sources = [
      {
        src: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
        integrity: 'sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k'
      },
      {
        src: 'https://lib.baomitu.com/qrcode-generator/1.4.4/qrcode.min.js',
        integrity: 'sha384-mZT2gIty7ZDdOGkxfP6joZcYdMW1Jvj9dRlfpTmaJAKKXTqzygtB22k7FLe+KZC1'
      },
      {
        src: 'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js',
        integrity: 'sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k'
      }
    ];
    var index = 0;
    function next(){
      if (index >= sources.length){ qrLoading = false; return cb(new Error('load failed')); }
      var item = sources[index++];
      var script = document.createElement('script');
      script.src = item.src;
      script.integrity = item.integrity;
      script.crossOrigin = 'anonymous';
      script.onload = function(){
        if (window.qrcode){ qrLoading = false; cb(null); }
        else next();
      };
      script.onerror = function(){ next(); };
      document.head.appendChild(script);
    }
    next();
  }

  function renderResult(shortUrl){
    var safe = esc(shortUrl);
    resultBox.innerHTML =
      '<div class="result">' +
        '<div class="result-head"><span class="ok-dot"></span>短链接已生成</div>' +
        '<div class="result-link"><a href="' + safe + '" target="_blank" rel="noopener">' + safe + '</a>' +
        '<button type="button" class="btn btn-soft btn-sm" id="copyBtn">复制</button></div>' +
        '<div class="result-tools">' +
          '<button type="button" class="btn btn-ghost btn-sm" id="qrBtn">二维码</button>' +
          '<a class="btn btn-ghost btn-sm" href="' + safe + '" target="_blank" rel="noopener">打开</a>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="againBtn">再建一条</button>' +
        '</div>' +
        '<div class="qr-box" id="qrBox" hidden></div>' +
      '</div>';

    $('#copyBtn').addEventListener('click', function(){
      var btn = this;
      copyText(shortUrl).then(function(){
        btn.textContent = '已复制';
        setTimeout(function(){ btn.textContent = '复制'; }, 1600);
      }).catch(function(){ toast('复制失败，请手动选择链接', 'error'); });
    });

    $('#againBtn').addEventListener('click', function(){
      resultBox.innerHTML = '';
      urlInput.value = '';
      slugInput.value = '';
      passwordInput.value = '';
      expiryInput.value = '';
      markChip(chips[chips.length - 1]);
      urlInput.focus();
    });

    $('#qrBtn').addEventListener('click', function(){
      var box = $('#qrBox');
      if (!box.hidden){ box.hidden = true; return; }
      box.hidden = false;
      box.innerHTML = '<div class="qr-loading">二维码生成中…</div>';
      loadQr(function(err){
        if (err){ box.innerHTML = '<div class="qr-fail">二维码组件加载失败，直接复制链接即可</div>'; return; }
        try {
          var qr = window.qrcode(0, 'M');
          qr.addData(shortUrl);
          qr.make();
          box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
        } catch (e) {
          box.innerHTML = '<div class="qr-fail">二维码生成失败</div>';
        }
      });
    });
  }

  form.addEventListener('submit', async function(event){
    event.preventDefault();
    setFieldError('');
    $('#slugMsg').classList.remove('show');

    var url = urlInput.value.trim();
    if (!url){ setFieldError('请填写目标网址'); return; }
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0){
      setFieldError('网址需要以 http:// 或 https:// 开头');
      return;
    }

    var slug = slugInput.value.trim();
    if (slug){
      var valid = true;
      for (var i = 0; i < slug.length; i++){
        var ch = slug.charAt(i);
        if (!/[A-Za-z0-9_-]/.test(ch)){ valid = false; break; }
      }
      if (!valid){
        var msg = $('#slugMsg');
        msg.textContent = '后缀只能包含字母、数字、下划线和短横线';
        msg.classList.add('show');
        return;
      }
      $('#slugMsg').classList.remove('show');
    }

    var payload = { url: url, slug: slug, password: passwordInput.value };
    try {
      payload.expiresAt = expiryInput.value ? new Date(expiryInput.value).toISOString() : null;
    } catch (err) {
      toast('过期时间格式不正确', 'error');
      return;
    }

    setLoading(true);
    try {
      var res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload)
      });
      var data = null;
      try { data = await res.json(); } catch (e) {}
      if (!res.ok || !data || !data.ok){
        throw new Error((data && data.message) || '生成失败，请稍后再试');
      }
      renderResult(data.shortUrl);
      slugInput.value = '';
      passwordInput.value = '';
      toast('短链接已生成', 'ok');
    } catch (err) {
      toast(err && err.message ? err.message : '网络异常，请重试', 'error');
    } finally {
      setLoading(false);
    }
  });
})();
`;

function renderHomePage(url, lang, user = null) {
  const host = escapeHtml(url && url.host ? url.host : '');
  const account = user
    ? '<a href="/me">我的短链</a>'
    : '<a href="/login">登录</a><span class="foot-sep" aria-hidden="true">·</span><a href="/register">注册</a>';
  return shell({
    lang: lang,
    title: '短链接生成器',
    bodyClass: 'page',
    style: PUBLIC_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<main class="stage">' +
        '<section class="card">' +
          '<div class="card-head">' +
            '<div class="logo">' + ICON.link + '</div>' +
            '<div class="head-copy">' +
              '<h1>短链接</h1>' +
              '<p>把冗长的网址压缩成一条干净、好分享的链接</p>' +
            '</div>' +
            '<button class="icon-btn" id="themeBtn" type="button" title="切换主题" aria-label="切换主题">' +
              '<span class="i-sun">' + ICON.sun + '</span><span class="i-moon">' + ICON.moon + '</span>' +
            '</button>' +
          '</div>' +

          '<form id="form" autocomplete="off" novalidate>' +
            '<div class="field">' +
              '<label class="label" for="url">目标网址</label>' +
              '<div class="control" id="urlCtl">' +
                '<span class="lead">' + ICON.globe + '</span>' +
                '<input id="url" name="url" type="text" inputmode="url" spellcheck="false" ' +
                  'placeholder="https://example.com/a/very/long/link">' +
              '</div>' +
              '<p class="msg" id="urlMsg"></p>' +
            '</div>' +

            '<div class="grid-2">' +
              '<div class="field">' +
                '<label class="label" for="slug">自定义后缀 <span class="opt">可选</span></label>' +
                '<div class="control">' +
                  '<span class="prefix" id="prefix">' + host + '/</span>' +
                  '<input id="slug" name="slug" type="text" spellcheck="false" maxlength="64" placeholder="留空自动生成">' +
                '</div>' +
                '<p class="msg" id="slugMsg"></p>' +
              '</div>' +
              '<div class="field">' +
                '<label class="label" for="password">访问密码 <span class="opt">可选</span></label>' +
                '<div class="control">' +
                  '<span class="lead">' + ICON.lock + '</span>' +
                  '<input id="password" name="password" type="password" maxlength="128" minlength="' + MIN_PASSWORD_LENGTH + '" autocomplete="new-password" placeholder="不填则公开访问">' +
                  '<button type="button" class="mini-btn" id="revealBtn">显示</button>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="field">' +
              '<label class="label" for="expiry">有效期 <span class="opt">可选</span></label>' +
              '<div class="chips" id="chips">' +
                '<button type="button" class="chip" data-min="60">1 小时</button>' +
                '<button type="button" class="chip" data-min="1440">1 天</button>' +
                '<button type="button" class="chip" data-min="10080">7 天</button>' +
                '<button type="button" class="chip" data-min="43200">30 天</button>' +
                '<button type="button" class="chip is-on" data-min="0">永久</button>' +
              '</div>' +
              '<div class="control">' +
                '<span class="lead">' + ICON.calendar + '</span>' +
                '<input id="expiry" name="expiry" type="datetime-local">' +
              '</div>' +
            '</div>' +

            '<button class="btn btn-primary btn-lg btn-block" id="submitBtn" type="submit">' +
              '<span class="spinner" aria-hidden="true"></span>' +
              '<span class="btn-label">生成短链接</span>' +
            '</button>' +
          '</form>' +

          '<div id="result"></div>' +

          '<div class="card-foot">' +
            '<span class="host-chip" id="hostLabel">' + host + '</span>' +
            '<div class="foot-right">' +
              langSwitch(lang) +
              account +
            '</div>' +
          '</div>' +
        '</section>' +
      '</main>' +
      '<div class="toasts" id="toasts"></div>' +
      '<script>' + PUBLIC_JS + '</script>'
  });
}

function normalizeLang(value) {
  const v = String(value || '').trim().toLowerCase();
  if (!v) return null;
  if (v === 'zh-hans' || v === 'zh') return 'zh-Hans';
  if (v.startsWith('zh-hant')) return 'zh-Hant';
  if (v.startsWith('zh-')) {
    try {
      if (new Intl.Locale(v).maximize().script === 'Hant') return 'zh-Hant';
    } catch (err) {}
    return 'zh-Hans';
  }
  if (v.startsWith('ja')) return 'ja';
  if (v.startsWith('en')) return 'en';
  return null;
}

function pickLang(request, url) {
  const fromQuery = normalizeLang(url.searchParams.get('lang'));
  if (fromQuery) return fromQuery;

  const fromCookie = normalizeLang(getCookie(request, LANG_COOKIE));
  if (fromCookie) return fromCookie;

  const header = request.headers.get('accept-language') || '';
  const parts = header.split(',').map(function (part, index) {
    const bits = part.trim().split(';');
    let q = 1;
    for (let i = 1; i < bits.length; i++) {
      const match = /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(bits[i]);
      if (match) {
        const parsed = Number(match[1]);
        if (Number.isFinite(parsed) && parsed >= 0) q = parsed;
      }
    }
    return { tag: bits[0], q: q, index: index };
  }).filter(function (item) {
    return item.tag && item.tag !== '*' && item.q > 0;
  }).sort(function (a, b) {
    return b.q - a.q || a.index - b.index;
  });
  for (let i = 0; i < parts.length; i++) {
    const hit = normalizeLang(parts[i].tag);
    if (hit) return hit;
  }
  return DEFAULT_LANG;
}

function langSwitch(lang) {
  const options = LANGS.map((code) =>
    '<option value="' + code + '"' + (code === lang ? ' selected' : '') + '>' +
      LANG_LABEL[code] + '</option>'
  ).join('');
  return '<select class="lang-select" aria-label="Language" data-i18n-skip data-lang-switch>' +
    options + '</select>';
}

const LANG_SWITCH_JS = `
(function(){
  document.addEventListener('change', function(event){
    var el = event.target;
    if (!el || el.tagName !== 'SELECT' || !el.hasAttribute('data-lang-switch')) return;
    var url = new URL(location.href);
    url.searchParams.set('lang', el.value);
    location.href = url.toString();
  });
})();
`;

const I18N_JS = `
(function(){
  var D = window.__I18N__;
  if (!D) return;
  var R = (window.__I18N_RULES__ || []).map(function(pair){ return [new RegExp(pair[0]), pair[1]]; });
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function tr(value){
    var key = String(value).trim();
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(D, key)) return value.replace(key, D[key]);
    for (var i = 0; i < R.length; i++){
      if (R[i][0].test(key)) return key.replace(R[i][0], R[i][1]);
    }
    return null;
  }

  function doText(node){
    var out = tr(node.nodeValue);
    if (out != null && out !== node.nodeValue) node.nodeValue = out;
  }

  function doAttrs(el){
    for (var i = 0; i < ATTRS.length; i++){
      var name = ATTRS[i];
      var v = el.getAttribute(name);
      if (!v) continue;
      var out = tr(v);
      if (out != null && out !== v) el.setAttribute(name, out);
    }
  }

  function walk(node){
    if (node.nodeType === 3){ doText(node); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'PRE' || tag === 'TEXTAREA') return;
    if (node.hasAttribute('data-i18n-skip')) return;
    doAttrs(node);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }

  walk(document.body);
  var title = tr(document.title);
  if (title) document.title = title;

  new MutationObserver(function(list){
    for (var i = 0; i < list.length; i++){
      var m = list[i];
      if (m.type === 'childList'){
        for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      } else if (m.type === 'characterData'){
        doText(m.target);
      } else if (m.type === 'attributes'){
        doAttrs(m.target);
      }
    }
  }).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRS
  });
})();
`;

function shell(options) {
  const lang = options.lang || DEFAULT_LANG;
  const i18n = lang === 'zh-Hans' ? '' :
    '<script>window.__I18N__=' + jsonForScript(DICT[lang]) +
      ';window.__I18N_RULES__=' + jsonForScript(RULES[lang]) + ';</script>\n' +
    '<script>' + I18N_JS + '</script>\n';

  return '<!DOCTYPE html>\n' +
    '<html lang="' + lang + '">\n<head>\n' +
    '<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '<meta name="color-scheme" content="light dark">\n' +
    '<title>' + escapeHtml(options.title) + '</title>\n' +
    '<script>' + THEME_INIT + '</script>\n' +
    '<script>' + LANG_SWITCH_JS + '</script>\n' +
    '<style>' + BASE_CSS + (options.style || '') + '</style>\n' +
    '</head>\n<body class="' + (options.bodyClass || '') + '">\n' +
    options.body + '\n' + i18n + '</body>\n</html>';
}

const STATUS_CSS = `
body.status{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:26px 18px;position:relative}
body.status .ambient{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(600px 420px at 20% 10%, rgba(91,91,214,.18), transparent 62%),
             radial-gradient(560px 420px at 84% 22%, rgba(139,92,246,.16), transparent 64%);}
.sheet{
  position:relative;z-index:1;width:100%;max-width:420px;background:var(--surface);
  border:1px solid var(--border);border-radius:20px;padding:32px 28px;
  box-shadow:var(--shadow-lg);text-align:center;
}
.sheet .glyph{
  width:52px;height:52px;margin:0 auto 16px;border-radius:15px;display:grid;place-items:center;
  background:var(--brand-soft);color:var(--brand);
}
.sheet .glyph svg{width:24px;height:24px}
.sheet h1{font-size:18px;font-weight:700;margin-bottom:8px}
.sheet p{font-size:13.5px;color:var(--muted);line-height:1.65;margin-bottom:22px}
.sheet .btn{width:100%}
.sheet code{
  font-family:var(--mono);font-size:12px;background:var(--surface-2);
  padding:2px 5px;border-radius:5px;color:var(--text-2);
}
.pwd-form{text-align:left;margin-bottom:6px}
.pwd-err{
  display:none;margin-bottom:14px;padding:9px 11px;border-radius:9px;
  background:var(--danger-soft);color:var(--danger);font-size:12.5px;text-align:left;
}
.pwd-err.show{display:block}
.setup-list{text-align:left;margin:0 0 22px;padding-left:18px;color:var(--text-2);font-size:13px;line-height:1.9}
.setup-list code{font-size:11.5px}
.sheet-lang{margin-top:16px}
`;

function renderNotFoundPage(lang) {
  return shell({
    lang: lang,
    title: '链接不存在',
    bodyClass: 'status',
    style: STATUS_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<div class="sheet">' +
        '<div class="glyph">' + ICON.globe + '</div>' +
        '<h1>链接不存在</h1>' +
        '<p>这条短链接可能从未创建过，或者已经被删除。</p>' +
        '<a class="btn btn-primary" href="/">返回首页</a>' +
        '<div class="sheet-lang">' + langSwitch(lang) + '</div>' +
      '</div>'
  });
}

function renderExpiredPage(lang) {
  return shell({
    lang: lang,
    title: '链接已过期',
    bodyClass: 'status',
    style: STATUS_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<div class="sheet">' +
        '<div class="glyph">' + ICON.calendar + '</div>' +
        '<h1>链接已过期</h1>' +
        '<p>这条短链接已超过有效期，无法继续访问。</p>' +
        '<a class="btn btn-primary" href="/">返回首页</a>' +
        '<div class="sheet-lang">' + langSwitch(lang) + '</div>' +
      '</div>'
  });
}

function renderPasswordPage(slug, hasError, lang) {
  return shell({
    lang: lang,
    title: '密码保护',
    bodyClass: 'status',
    style: STATUS_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<div class="sheet">' +
        '<div class="glyph">' + ICON.lock + '</div>' +
        '<h1>此链接受密码保护</h1>' +
        '<p>输入访问密码后即可跳转到目标页面。</p>' +
        '<form class="pwd-form" method="POST" action="/check_password">' +
          '<div class="pwd-err' + (hasError ? ' show' : '') + '">密码不正确，请重试</div>' +
          '<input type="hidden" name="slug" value="' + escapeHtml(slug) + '">' +
          '<div class="field">' +
            '<div class="control"><span class="lead">' + ICON.lock + '</span>' +
              '<input type="password" name="password" placeholder="请输入访问密码" aria-label="访问密码" required autofocus>' +
            '</div>' +
          '</div>' +
          '<button class="btn btn-primary" type="submit">访问链接</button>' +
        '</form>' +
        '<div class="sheet-lang">' + langSwitch(lang) + '</div>' +
      '</div>'
  });
}

function renderSetupPage(lang) {
  return shell({
    lang: lang,
    title: '需要绑定 D1 数据库',
    bodyClass: 'status',
    style: STATUS_CSS,
    body:
      '<div class="sheet" style="max-width:520px">' +
        '<div class="glyph">' + ICON.link + '</div>' +
        '<h1>还差一步：绑定 D1 数据库</h1>' +
        '<p>数据存放在 Cloudflare D1 中，请先完成下面的配置。</p>' +
        '<ol class="setup-list">' +
          '<li>在 Cloudflare 控制台创建 D1 数据库，名称随意，例如 <code>shortlinks</code></li>' +
          '<li>在 D1 的 Console 里执行 <code>schema.sql</code> 建表</li>' +
          '<li>给 Worker 绑定变量 <code>DB</code>，指向刚才的数据库</li>' +
          '<li>确认 <code>ADMIN_PASSWORD</code> 已设置为 Secret，然后重新部署</li>' +
        '</ol>' +
        '<a class="btn btn-primary" href="/">刷新重试</a>' +
        '<div class="sheet-lang">' + langSwitch(lang) + '</div>' +
      '</div>'
  });
}

const ADMIN_CSS = `
body.app{min-height:100vh;background:var(--bg)}
.topbar{
  position:sticky;top:0;z-index:30;background:var(--surface-glass);
  -webkit-backdrop-filter:saturate(160%) blur(14px);backdrop-filter:saturate(160%) blur(14px);
  border-bottom:1px solid var(--border);
}
.topbar-in{max-width:1180px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:16px}
.brand{display:flex;align-items:center;gap:9px;text-decoration:none;color:var(--text);flex:none}
.brand-logo{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--brand),var(--brand-2));box-shadow:0 6px 14px -8px rgba(91,91,214,.9)}
.brand-logo svg{width:16px;height:16px}
.brand-text{font-weight:700;font-size:14.5px;display:flex;align-items:baseline;gap:6px;letter-spacing:-.01em}
.brand-text em{font-style:normal;font-weight:500;font-size:11.5px;color:var(--muted)}
.searchbox{
  flex:1;max-width:360px;display:flex;align-items:center;gap:8px;height:36px;padding:0 10px;
  border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--muted);
  transition:border-color .16s ease,box-shadow .16s ease;
}
.searchbox:focus-within{border-color:var(--brand);box-shadow:0 0 0 3px var(--brand-soft)}
.searchbox svg{width:15px;height:15px;flex:none}
.searchbox input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:inherit;font-size:13px;color:var(--text)}
.searchbox input::placeholder{color:var(--muted)}
.searchbox kbd{font-family:var(--mono);font-size:10.5px;line-height:1.6;border:1px solid var(--border);border-radius:5px;padding:0 5px;background:var(--surface-2);color:var(--muted)}
.top-actions{margin-left:auto;display:flex;align-items:center;gap:7px;flex:none}
.user-chip{font-family:var(--mono);font-size:11px;color:var(--muted);padding:3px 7px;border:1px solid var(--border);border-radius:999px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.modal-users{width:min(620px,calc(100vw - 28px))}
.users-bar{display:flex;gap:8px;margin-bottom:12px}
.users-bar .control{flex:1}
.users-bar input{width:100%;height:34px}
.users-list{max-height:420px;overflow:auto;border:1px solid var(--border);border-radius:12px}
.user-row{display:flex;align-items:center;gap:10px;padding:12px 13px;border-bottom:1px solid var(--border)}
.user-row:last-child{border-bottom:0}
.user-avatar{width:32px;height:32px;flex:none;border-radius:9px;display:grid;place-items:center;background:var(--brand-soft);color:var(--brand);font-weight:700;font-size:13px}
.user-main{min-width:0;flex:1}
.user-name{font-size:13.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.user-meta{font-size:11.5px;color:var(--muted);margin-top:2px}
.users-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;font-size:12px;color:var(--muted);flex-wrap:wrap}

.wrap{max-width:1180px;margin:0 auto;padding:26px 22px 64px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}
.stat{
  display:flex;align-items:center;gap:12px;padding:15px 16px;background:var(--surface);
  border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow-sm);
}
.stat-ico{width:36px;height:36px;flex:none;border-radius:10px;display:grid;place-items:center;background:var(--brand-soft);color:var(--brand)}
.stat-ico svg{width:17px;height:17px}
.stat b{display:block;font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.15;font-variant-numeric:tabular-nums}
.stat span{font-size:11.5px;color:var(--muted)}

.panel{background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:var(--shadow-sm);overflow:hidden}
.panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap}
.seg{display:inline-flex;gap:2px;padding:3px;background:var(--surface-2);border-radius:9px}
.seg-btn{height:28px;padding:0 11px;border:0;border-radius:7px;background:transparent;color:var(--muted);font-size:12.5px;font-weight:600;cursor:pointer;transition:background .16s ease,color .16s ease,box-shadow .16s ease}
.seg-btn:hover{color:var(--text)}
.seg-btn.is-on{background:var(--surface);color:var(--text);box-shadow:var(--shadow-sm)}
.panel-tools{display:flex;align-items:center;gap:8px}
.select{height:32px;padding:0 8px;border-radius:9px;border:1px solid var(--border);background:var(--surface);color:var(--text-2);font-size:12.5px;cursor:pointer;outline-offset:2px}

.table-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;table-layout:fixed;min-width:740px}
thead th{font-size:11.5px;font-weight:600;color:var(--muted);text-align:left;padding:10px 16px;background:var(--surface-2);border-bottom:1px solid var(--border);white-space:nowrap}
tbody td{padding:12px 16px;border-bottom:1px solid var(--border);font-size:13.5px;vertical-align:middle}
tbody tr:last-child td{border-bottom:0}
tbody tr:hover{background:var(--surface-2)}
th.th-act,td.td-act{text-align:right}

.slug-btn{display:inline-flex;align-items:center;gap:6px;max-width:100%;border:0;background:transparent;padding:0;cursor:pointer;color:var(--brand);font-family:var(--mono);font-size:13px}
.slug-btn .txt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.slug-btn svg{width:13px;height:13px;flex:none;opacity:0;transition:opacity .15s ease}
.slug-btn:hover svg{opacity:.75}
.cell-sub{font-size:11px;color:var(--muted);margin-top:3px;font-variant-numeric:tabular-nums}
.creator-tag{display:flex;margin-top:4px}
.url-link{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-2);text-decoration:none;font-size:13px}
.url-link:hover{color:var(--brand)}
.badges{display:flex;flex-wrap:wrap;gap:4px}
.badges .badge svg{width:11px;height:11px}
.row-actions{display:flex;gap:2px;justify-content:flex-end}
.empty{padding:52px 20px;text-align:center;color:var(--muted);font-size:13px;line-height:1.8}
.empty strong{display:block;color:var(--text);font-size:14px;margin-bottom:2px}
.panel-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 16px;border-top:1px solid var(--border);font-size:12px;color:var(--muted);flex-wrap:wrap}
.pager{display:flex;align-items:center;gap:6px}
.pager-num{font-size:12px;color:var(--muted);padding:0 4px;font-variant-numeric:tabular-nums}

.sk{height:12px;border-radius:6px;background:linear-gradient(90deg,var(--surface-2),var(--border),var(--surface-2));background-size:200% 100%;animation:sk 1.2s linear infinite}
@keyframes sk{from{background-position:0 0}to{background-position:-200% 0}}

.modal-sm{width:min(420px,calc(100vw - 28px))}
.confirm-text{font-size:13.5px;color:var(--text-2);line-height:1.75;padding:6px 0 2px}
.pwd-row{display:flex;align-items:center;gap:8px;margin-top:9px;font-size:12.5px;color:var(--muted)}
.pwd-row[hidden]{display:none}
.pwd-row input{width:14px;height:14px;accent-color:var(--brand)}

@media (max-width:720px){
  .table-wrap{overflow-x:hidden}
  .panel-head{flex-wrap:wrap}
  .panel-tools{width:100%;justify-content:space-between}
  table,tbody{display:block;width:100%}
  table{min-width:0;table-layout:auto}
  thead{display:none}
  tbody tr{display:block;width:100%;position:relative;padding:13px 14px;border-bottom:1px solid var(--border)}
  tbody tr:hover{background:transparent}
  tbody td{display:block;width:100%;max-width:100%;padding:0;border:0;overflow:hidden}
  .c-slug{padding-right:76px}
  .c-url{margin-top:5px}
  .c-status{margin-top:8px}
  .c-time{display:block;margin-top:7px;font-size:11.5px;color:var(--muted)}
  td.td-act{position:absolute;top:9px;right:8px;width:auto;text-align:right;overflow:visible}
}
@media (max-width:900px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .topbar-in{flex-wrap:wrap;padding:10px 16px;gap:10px}
  .searchbox{order:3;flex-basis:100%;max-width:none}
  .wrap{padding:18px 14px 54px}
  .hide-sm{display:none!important}
  .panel-head{gap:8px}
}
@media (max-width:560px){
  .brand-text em{display:none}
  .stats{gap:9px}
  .stat{padding:12px}
  .stat b{font-size:18px}
  .stat-ico{width:32px;height:32px}
}
`;

const ADMIN_JS = `
(function(){
  'use strict';

  var state = { page: 1, size: 20, q: '', filter: 'all', sort: 'new', total: 0, items: [] };
  var usersState = { page: 1, size: 20, q: '', total: 0, items: [] };
  var editing = null;
  var pendingDelete = null;
  var pendingUser = null;
  var loading = false;
  var icons = window.SL_ICONS || {};
  var API_BASE = window.SL_CONSOLE_API || '/admin/api';
  var LOGIN_URL = window.SL_CONSOLE_LOGIN || '/admin';
  var LOGOUT_URL = window.SL_CONSOLE_LOGOUT || '/admin/logout';

  var $ = function(s){ return document.querySelector(s); };

  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(ch){
      if (ch === '&') return '&amp;';
      if (ch === '<') return '&lt;';
      if (ch === '>') return '&gt;';
      if (ch === '"') return '&quot;';
      return '&#39;';
    });
  }

  function safeHref(value){
    try {
      var parsed = new URL(value);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? value : '#';
    } catch (err) {
      return '#';
    }
  }

  function num(n){ return Number(n || 0).toLocaleString(document.documentElement.lang || 'zh-Hans'); }

  function pad(n){ return n < 10 ? '0' + n : String(n); }

  function toInput(ts){
    var d = new Date(ts);
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function fmtFull(ts){
    if (!ts) return '—';
    var d = new Date(ts);
    return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function relTime(ts){
    if (!ts) return '—';
    var diff = Date.now() - ts;
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
    if (diff < 2592000000) return Math.floor(diff / 86400000) + ' 天前';
    return fmtFull(ts).slice(0, 10);
  }

  function expiryLabel(ts){
    var diff = ts - Date.now();
    if (diff <= 0) return '已过期';
    if (diff < 3600000) return '剩 ' + Math.max(1, Math.ceil(diff / 60000)) + ' 分钟';
    if (diff < 86400000) return '剩 ' + Math.ceil(diff / 3600000) + ' 小时';
    return '剩 ' + Math.ceil(diff / 86400000) + ' 天';
  }

  function prettyUrl(url){
    return String(url || '').replace('https://', '').replace('http://', '');
  }

  function toast(message, type){
    var box = $('#toasts');
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = message;
    box.appendChild(el);
    setTimeout(function(){ el.classList.add('out'); }, 2600);
    setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 3100);
  }

  async function api(path, options){
    options = options || {};
    var opts = { method: options.method || 'GET', headers: {}, credentials: 'same-origin' };
    if (options.body !== undefined){
      opts.headers['content-type'] = 'application/json';
      opts.body = JSON.stringify(options.body);
    }
    var res = await fetch(path, opts);
    if (res.status === 401){
      location.href = LOGIN_URL;
      throw new Error('登录已过期');
    }
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok || !data || data.ok === false){
      throw new Error((data && data.message) || ('请求失败（' + res.status + '）'));
    }
    return data;
  }

  function copyText(text){
    if (navigator.clipboard && navigator.clipboard.writeText){
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (e) { reject(e); }
    });
  }


  function renderStats(stats){
    $('#sTotal').textContent = num(stats.total);
    $('#sToday').textContent = num(stats.today);
    $('#sProtected').textContent = num(stats.protected);
    $('#sClicks').textContent = num(stats.clicks);
  }

  function creatorBadge(item){
    if (item.creatorType === 'admin') return '<span class="badge badge-brand">管理员</span>';
    if (item.creatorType === 'user' && item.ownerUsername) return '<span class="badge badge-muted">@' + esc(item.ownerUsername) + '</span>';
    return '<span class="badge badge-muted">游客</span>';
  }

  function rowHtml(item){
    var badges = '';
    if (item.expired){
      badges += '<span class="badge badge-danger">已过期</span>';
    } else if (item.expiresAt){
      badges += '<span class="badge badge-muted">' + esc(expiryLabel(item.expiresAt)) + '</span>';
    } else {
      badges += '<span class="badge badge-muted">永久</span>';
    }
    if (item.hasPassword){
      badges += '<span class="badge badge-warn">' + (icons.lock || '') + '密码</span>';
    }

    return '<tr data-id="' + item.id + '">' +
      '<td class="c-slug">' +
        '<button type="button" class="slug-btn" data-copy="' + esc(item.shortUrl) + '" title="点击复制">' +
          '<span class="txt">/' + esc(item.slug) + '</span>' + (icons.copy || '') +
        '</button>' +
        '<div class="cell-sub">' + num(item.clicks) + ' 次点击</div>' +
        '<div class="creator-tag">' + creatorBadge(item) + '</div>' +
      '</td>' +
      '<td class="c-url">' +
        '<a class="url-link" href="' + esc(safeHref(item.url)) + '" target="_blank" rel="noopener noreferrer" title="' + esc(item.url) + '">' +
          esc(prettyUrl(item.url)) +
        '</a>' +
      '</td>' +
      '<td class="c-status"><div class="badges">' + badges + '</div></td>' +
      '<td class="c-time"><span title="' + esc(fmtFull(item.createdAt)) + '">' + esc(relTime(item.createdAt)) + '</span></td>' +
      '<td class="td-act"><div class="row-actions">' +
        '<button type="button" class="icon-btn sm" data-act="edit" title="编辑">' + (icons.edit || '编辑') + '</button>' +
        '<button type="button" class="icon-btn sm danger" data-act="del" title="删除">' + (icons.trash || '删除') + '</button>' +
      '</div></td>' +
    '</tr>';
  }

  function renderRows(){
    var tbody = $('#rows');
    if (!state.items.length){
      tbody.innerHTML = '<tr><td colspan="5"><div class="empty"><strong>' +
        (state.q ? '没有匹配的链接' : '还没有短链接') + '</strong>' +
        (state.q ? '换个关键词再试试' : '点击右上角「新建链接」创建第一条') +
        '</div></td></tr>';
      return;
    }
    var html = '';
    for (var i = 0; i < state.items.length; i++) html += rowHtml(state.items[i]);
    tbody.innerHTML = html;
  }

  function renderPager(){
    var pages = Math.max(1, Math.ceil(state.total / state.size));
    var label = state.total ? ('共 ' + state.total + ' 条') : '暂无数据';
    $('#countLabel').textContent = label;
    $('#pager').innerHTML =
      '<button type="button" class="btn btn-ghost btn-sm" data-page="prev"' + (state.page <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<span class="pager-num">' + state.page + ' / ' + pages + '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-page="next"' + (state.page >= pages ? ' disabled' : '') + '>下一页</button>';
  }

  function renderSkeleton(){
    var html = '';
    for (var i = 0; i < 5; i++){
      html += '<tr>' +
        '<td><div class="sk" style="width:72%"></div></td>' +
        '<td><div class="sk" style="width:88%"></div></td>' +
        '<td><div class="sk" style="width:52%"></div></td>' +
        '<td><div class="sk" style="width:64%"></div></td>' +
        '<td></td></tr>';
    }
    $('#rows').innerHTML = html;
  }


  async function load(){
    if (loading) return;
    loading = true;
    if (!state.items.length) renderSkeleton();
    try {
      var qs = '?page=' + state.page + '&size=' + state.size +
        '&q=' + encodeURIComponent(state.q) +
        '&filter=' + state.filter + '&sort=' + state.sort;
      var data = await api(API_BASE + '/links' + qs);
      state.items = data.items || [];
      state.total = data.total || 0;
      state.page = data.page || 1;
      renderStats(data.stats || {});

      if (!state.items.length && state.total > 0 && state.page > 1){
        state.page = Math.max(1, Math.ceil(state.total / state.size));
        loading = false;
        return load();
      }

      renderRows();
      renderPager();
    } catch (err) {
      toast(err.message || '加载失败', 'error');
      $('#rows').innerHTML = '<tr><td colspan="5"><div class="empty"><strong>加载失败</strong>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="retryBtn" style="margin-top:10px">重试</button></div></td></tr>';
      var retry = document.getElementById('retryBtn');
      if (retry) retry.addEventListener('click', function(){ state.items = []; load(); });
    } finally {
      loading = false;
    }
  }


  var dlg = $('#dlg');

  $('#dlgClose').addEventListener('click', function(){ dlg.close(); });
  $('#dlgCancel').addEventListener('click', function(){ dlg.close(); });
  $('#confirmClose').addEventListener('click', function(){ $('#confirmDlg').close(); });
  $('#confirmNo').addEventListener('click', function(){ $('#confirmDlg').close(); });

  function showFormError(message){
    var box = $('#dlgErr');
    box.textContent = message;
    box.classList.add('show');
  }
  function hideFormError(){
    $('#dlgErr').classList.remove('show');
    $('#dlgErr').textContent = '';
  }

  function resetPwdToggle(){
    $('#mPwd').type = 'password';
    $('#mPwd').disabled = false;
    $('#mPwdToggle').textContent = '显示';
  }

  function openCreate(){
    editing = { mode: 'create' };
    $('#dlgTitle').textContent = '新建短链接';
    $('#mUrl').value = '';
    $('#mSlug').value = '';
    $('#mPwd').value = '';
    $('#mPwd').placeholder = '留空表示公开访问';
    $('#mExp').value = '';
    $('#mPwdClear').checked = false;
    $('#pwdRow').hidden = true;
    resetPwdToggle();
    hideFormError();
    dlg.showModal();
    setTimeout(function(){ $('#mUrl').focus(); }, 40);
  }

  function openEdit(item){
    var originalExpiryInput = item.expiresAt ? toInput(item.expiresAt) : '';
    editing = { mode: 'edit', item: item, originalExpiryInput: originalExpiryInput };
    $('#dlgTitle').textContent = '编辑短链接';
    $('#mUrl').value = item.url;
    $('#mSlug').value = item.slug;
    $('#mPwd').value = '';
    $('#mPwd').placeholder = '留空表示保持当前密码';
    $('#mExp').value = originalExpiryInput;
    $('#pwdRow').hidden = false;
    $('#mPwdClear').checked = false;
    resetPwdToggle();
    hideFormError();
    dlg.showModal();
  }

  $('#createBtn').addEventListener('click', openCreate);

  $('#mPwdToggle').addEventListener('click', function(){
    var input = $('#mPwd');
    var show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    this.textContent = show ? '隐藏' : '显示';
  });

  $('#mPwdClear').addEventListener('change', function(){
    $('#mPwd').disabled = this.checked;
    if (this.checked) $('#mPwd').value = '';
  });

  $('#dlgForm').addEventListener('submit', async function(event){
    event.preventDefault();
    hideFormError();

    var url = $('#mUrl').value.trim();
    if (!url){ showFormError('请填写目标网址'); return; }
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0){
      showFormError('网址需要以 http:// 或 https:// 开头');
      return;
    }

    var body = { url: url };
    var slug = $('#mSlug').value.trim();
    if (editing.mode === 'create'){
      if (slug) body.slug = slug;
    } else {
      if (!slug){ showFormError('后缀不能为空'); return; }
      body.slug = slug;
    }

    var pwd = $('#mPwd').value;
    if (editing.mode === 'edit' && $('#mPwdClear').checked) body.password = null;
    else if (pwd) body.password = pwd;

    var exp = $('#mExp').value;
    if (editing.mode === 'create' || exp !== editing.originalExpiryInput){
      try {
        body.expiresAt = exp ? new Date(exp).toISOString() : null;
      } catch (err) {
        showFormError('过期时间格式不正确');
        return;
      }
    }

    var saveBtn = $('#mSave');
    saveBtn.disabled = true;
    try {
      if (editing.mode === 'create'){
        await api(API_BASE + '/links', { method: 'POST', body: body });
        state.page = 1;
        toast('链接已创建', 'ok');
      } else {
        await api(API_BASE + '/links/' + editing.item.id, { method: 'PUT', body: body });
        toast('已保存修改', 'ok');
      }
      dlg.close();
      load();
    } catch (err) {
      showFormError(err.message || '保存失败');
    } finally {
      saveBtn.disabled = false;
    }
  });


  $('#rows').addEventListener('click', function(event){
    var copyBtn = event.target.closest('[data-copy]');
    if (copyBtn){
      copyText(copyBtn.getAttribute('data-copy')).then(function(){
        toast('已复制短链接', 'ok');
      }).catch(function(){
        toast('复制失败，请手动选择', 'error');
      });
      return;
    }

    var actBtn = event.target.closest('[data-act]');
    if (!actBtn) return;

    var tr = actBtn.closest('tr');
    var id = Number(tr.getAttribute('data-id'));
    var item = null;
    for (var i = 0; i < state.items.length; i++){
      if (state.items[i].id === id) item = state.items[i];
    }
    if (!item) return;

    if (actBtn.getAttribute('data-act') === 'edit') openEdit(item);
    else askDelete(item);
  });


  var confirmDlg = $('#confirmDlg');

  function askDelete(item){
    pendingDelete = item;
    $('#confirmText').textContent = '将删除短链接 /' + item.slug + '，已有访问将立即失效，且无法恢复。';
    confirmDlg.showModal();
  }

  $('#confirmYes').addEventListener('click', async function(){
    if (!pendingDelete) return;
    var btn = this;
    btn.disabled = true;
    try {
      await api(API_BASE + '/links/' + pendingDelete.id, { method: 'DELETE' });
      confirmDlg.close();
      toast('已删除', 'ok');
      if (state.items.length === 1 && state.page > 1) state.page--;
      load();
    } catch (err) {
      toast(err.message || '删除失败', 'error');
    } finally {
      btn.disabled = false;
      pendingDelete = null;
    }
  });


  var usersDlg = $('#usersDlg');
  var userConfirmDlg = $('#userConfirmDlg');

  function usersPages(){
    return Math.max(1, Math.ceil(usersState.total / usersState.size));
  }

  function renderUsers(){
    var box = $('#usersList');
    if (!usersState.items.length){
      box.innerHTML = '<div class="empty"><strong>暂无用户</strong>还没有普通用户注册。</div>';
    } else {
      var html = '';
      for (var i = 0; i < usersState.items.length; i++){
        var item = usersState.items[i];
        var initial = (item.username || '?').slice(0, 1).toUpperCase();
        html += '<div class="user-row">' +
          '<div class="user-avatar">' + esc(initial) + '</div>' +
          '<div class="user-main">' +
            '<div class="user-name">@' + esc(item.username) + '</div>' +
            '<div class="user-meta">' + num(item.link_count || 0) + ' 条链接 · ' + esc(fmtFull(item.created_at)) + '</div>' +
          '</div>' +
          '<button class="icon-btn" type="button" data-user-del="' + esc(item.id) + '" title="删除用户" aria-label="删除用户">' + icons.trash + '</button>' +
        '</div>';
      }
      box.innerHTML = html;
    }
    $('#usersCount').textContent = '共 ' + num(usersState.total) + ' 个用户';
    var pages = usersPages();
    $('#usersPager').innerHTML =
      '<button type="button" class="btn btn-ghost btn-sm" data-user-page="prev"' + (usersState.page <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<span class="pager-num">' + usersState.page + ' / ' + pages + '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-user-page="next"' + (usersState.page >= pages ? ' disabled' : '') + '>下一页</button>';
  }

  async function loadUsers(){
    if (!usersDlg) return;
    try {
      var qs = '?page=' + usersState.page + '&size=' + usersState.size + '&q=' + encodeURIComponent(usersState.q);
      var data = await api(API_BASE + '/users' + qs);
      usersState.items = data.items || [];
      usersState.total = data.total || 0;
      usersState.page = data.page || 1;
      renderUsers();
    } catch (err) {
      toast(err.message || '加载失败', 'error');
    }
  }

  function openUsers(){
    if (!usersDlg) return;
    usersState.page = 1;
    usersState.q = '';
    var input = $('#userQ');
    if (input) input.value = '';
    usersDlg.showModal();
    loadUsers();
  }

  function askDeleteUser(item){
    if (!userConfirmDlg) return;
    pendingUser = item;
    $('#userConfirmText').textContent = '将删除用户 @' + item.username + '，其名下的短链接也会一并删除，且无法恢复。';
    userConfirmDlg.showModal();
  }

  if ($('#usersBtn')) $('#usersBtn').addEventListener('click', openUsers);
  if ($('#usersClose')) $('#usersClose').addEventListener('click', function(){ usersDlg.close(); });
  if ($('#userSearchBtn')) $('#userSearchBtn').addEventListener('click', function(){
    usersState.q = $('#userQ').value.trim();
    usersState.page = 1;
    loadUsers();
  });
  if ($('#userQ')) $('#userQ').addEventListener('keydown', function(event){
    if (event.key !== 'Enter') return;
    event.preventDefault();
    usersState.q = this.value.trim();
    usersState.page = 1;
    loadUsers();
  });
  if ($('#usersList')) $('#usersList').addEventListener('click', function(event){
    var btn = event.target.closest('[data-user-del]');
    if (!btn) return;
    var target = null;
    for (var i = 0; i < usersState.items.length; i++){
      if (String(usersState.items[i].id) === String(btn.getAttribute('data-user-del'))){ target = usersState.items[i]; break; }
    }
    if (target) askDeleteUser(target);
  });
  if ($('#usersPager')) $('#usersPager').addEventListener('click', function(event){
    var btn = event.target.closest('[data-user-page]');
    if (!btn || btn.disabled) return;
    var pages = usersPages();
    if (btn.getAttribute('data-user-page') === 'prev') usersState.page = Math.max(1, usersState.page - 1);
    else usersState.page = Math.min(pages, usersState.page + 1);
    loadUsers();
  });
  if ($('#userConfirmNo')) $('#userConfirmNo').addEventListener('click', function(){ userConfirmDlg.close(); pendingUser = null; });
  if ($('#userConfirmClose')) $('#userConfirmClose').addEventListener('click', function(){ userConfirmDlg.close(); pendingUser = null; });
  if ($('#userConfirmYes')) $('#userConfirmYes').addEventListener('click', async function(){
    if (!pendingUser) return;
    var btn = this;
    btn.disabled = true;
    try {
      var result = await api(API_BASE + '/users/' + pendingUser.id, { method: 'DELETE' });
      userConfirmDlg.close();
      pendingUser = null;
      toast('用户已删除', 'ok');
      if (usersState.items.length === 1 && usersState.page > 1) usersState.page--;
      loadUsers();
      load();
      if (result && result.deletedLinks) toast('同时删除了 ' + result.deletedLinks + ' 条链接', 'ok');
    } catch (err) {
      toast(err.message || '删除失败', 'error');
    } finally {
      btn.disabled = false;
    }
  });

  $('#filters').addEventListener('click', function(event){
    var btn = event.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.getAttribute('data-filter');
    state.page = 1;
    var all = this.querySelectorAll('[data-filter]');
    for (var i = 0; i < all.length; i++) all[i].classList.toggle('is-on', all[i] === btn);
    load();
  });

  $('#sort').addEventListener('change', function(){
    state.sort = this.value;
    state.page = 1;
    load();
  });

  var searchTimer = null;
  $('#q').addEventListener('input', function(){
    var value = this.value.trim();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function(){
      state.q = value;
      state.page = 1;
      load();
    }, 260);
  });

  $('#pager').addEventListener('click', function(event){
    var btn = event.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    var pages = Math.max(1, Math.ceil(state.total / state.size));
    if (btn.getAttribute('data-page') === 'prev') state.page = Math.max(1, state.page - 1);
    else state.page = Math.min(pages, state.page + 1);
    load();
  });


  $('#themeBtn').addEventListener('click', function(){
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('sl-theme', next); } catch (e) {}
  });

  $('#logoutBtn').addEventListener('click', function(){
    fetch(LOGOUT_URL, { method: 'POST', credentials: 'same-origin' }).then(function(){
      location.href = LOGIN_URL;
    }).catch(function(){
      location.href = LOGIN_URL;
    });
  });

  document.addEventListener('keydown', function(event){
    var tag = document.activeElement ? document.activeElement.tagName : '';
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA'){
      event.preventDefault();
      $('#q').focus();
    }
    if (event.key.toLowerCase() === 'n' && (event.metaKey || event.ctrlKey)){
      event.preventDefault();
      openCreate();
    }
  });

  load();
})();
`;

function renderAdminPage(lang, options = {}) {
  var mode = options.mode || 'admin';
  var isUser = mode === 'user';
  var user = options.user || null;
  var consoleApi = isUser ? '/api/my' : '/admin/api';
  var loginUrl = isUser ? '/login' : '/admin';
  var logoutUrl = isUser ? '/logout' : '/admin/logout';
  var userChip = isUser && user ? '<span class="user-chip">@' + escapeHtml(user.username) + '</span>' : '';
  var usersButton = isUser ? '' : '<button class="btn btn-ghost btn-sm" id="usersBtn" type="button">用户管理</button>';
  var iconsJson = jsonForScript({
    copy: ICON.copy,
    edit: ICON.edit,
    trash: ICON.trash,
    lock: ICON.lock
  });

  return shell({
    lang: lang,
    title: isUser ? '我的短链接' : '短链接控制台',
    bodyClass: 'app',
    style: ADMIN_CSS,
    body:
      '<header class="topbar">' +
        '<div class="topbar-in">' +
          '<a class="brand" href="' + (isUser ? '/me' : '/admin') + '">' +
            '<span class="brand-logo">' + ICON.link + '</span>' +
            '<span class="brand-text">' + (isUser ? '我的短链' : '短链接<em>控制台</em>') + '</span>' +
          '</a>' +
          '<div class="searchbox">' +
            ICON.search +
            '<input id="q" type="text" placeholder="搜索后缀或目标网址" aria-label="搜索后缀或目标网址" autocomplete="off" spellcheck="false">' +
            '<kbd>/</kbd>' +
          '</div>' +
          '<div class="top-actions">' +
            langSwitch(lang) +
            userChip +
            usersButton +
            '<button class="icon-btn" id="themeBtn" type="button" title="切换主题" aria-label="切换主题">' +
              '<span class="i-sun">' + ICON.sun + '</span><span class="i-moon">' + ICON.moon + '</span>' +
            '</button>' +
            '<a class="btn btn-ghost btn-sm hide-sm" href="/" target="_blank" rel="noopener">新建</a>' +
            '<button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">退出</button>' +
          '</div>' +
        '</div>' +
      '</header>' +

      '<main class="wrap">' +
        '<section class="stats">' +
          '<div class="stat"><span class="stat-ico">' + ICON.link + '</span><div><b id="sTotal">–</b><span>全部链接</span></div></div>' +
          '<div class="stat"><span class="stat-ico">' + ICON.spark + '</span><div><b id="sToday">–</b><span>今日新增</span></div></div>' +
          '<div class="stat"><span class="stat-ico">' + ICON.lock + '</span><div><b id="sProtected">–</b><span>密码保护</span></div></div>' +
          '<div class="stat"><span class="stat-ico">' + ICON.cursor + '</span><div><b id="sClicks">–</b><span>累计点击</span></div></div>' +
        '</section>' +

        '<section class="panel">' +
          '<div class="panel-head">' +
            '<div class="seg" id="filters">' +
              '<button class="seg-btn is-on" type="button" data-filter="all">全部</button>' +
              '<button class="seg-btn" type="button" data-filter="active">有效</button>' +
              '<button class="seg-btn" type="button" data-filter="expired">已过期</button>' +
              '<button class="seg-btn" type="button" data-filter="protected">有密码</button>' +
            '</div>' +
            '<div class="panel-tools">' +
              '<select class="select" id="sort">' +
                '<option value="new">最新创建</option>' +
                '<option value="old">最早创建</option>' +
                '<option value="clicks">点击最多</option>' +
              '</select>' +
              '<button class="btn btn-primary btn-sm" id="createBtn" type="button">' + ICON.plus + '新建链接</button>' +
            '</div>' +
          '</div>' +

          '<div class="table-wrap">' +
            '<table>' +
              '<colgroup>' +
                '<col style="width:27%"><col style="width:33%"><col style="width:16%"><col style="width:13%"><col style="width:11%">' +
              '</colgroup>' +
              '<thead><tr>' +
                '<th>短链</th><th>目标网址</th><th>状态</th><th>创建时间</th><th class="th-act">操作</th>' +
              '</tr></thead>' +
              '<tbody id="rows"></tbody>' +
            '</table>' +
          '</div>' +

          '<div class="panel-foot">' +
            '<span id="countLabel">加载中…</span>' +
            '<div class="pager" id="pager"></div>' +
          '</div>' +
        '</section>' +
      '</main>' +

      '<dialog class="modal" id="dlg">' +
        '<form id="dlgForm" novalidate>' +
          '<div class="modal-head">' +
            '<h2 id="dlgTitle">新建短链接</h2>' +
            '<button type="button" class="icon-btn" id="dlgClose" aria-label="关闭">×</button>' +
          '</div>' +
          '<div class="modal-body">' +
            '<div class="form-error" id="dlgErr"></div>' +
            '<div class="field">' +
              '<label class="label" for="mUrl">目标网址</label>' +
              '<div class="control"><span class="lead">' + ICON.globe + '</span>' +
                '<input id="mUrl" type="text" inputmode="url" spellcheck="false" placeholder="https://example.com/page">' +
              '</div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="label" for="mSlug">短链后缀</label>' +
              '<div class="control"><span class="prefix" id="mPrefix">/</span>' +
                '<input id="mSlug" type="text" spellcheck="false" maxlength="64" placeholder="例如 promo2024">' +
              '</div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="label" for="mPwd">访问密码</label>' +
              '<div class="control"><span class="lead">' + ICON.lock + '</span>' +
                '<input id="mPwd" type="password" maxlength="128" minlength="' + MIN_PASSWORD_LENGTH + '" autocomplete="new-password" placeholder="留空表示公开访问">' +
                '<button type="button" class="mini-btn" id="mPwdToggle">显示</button>' +
              '</div>' +
              '<label class="pwd-row" id="pwdRow" hidden>' +
                '<input type="checkbox" id="mPwdClear">移除访问密码' +
              '</label>' +
            '</div>' +
            '<div class="field">' +
              '<label class="label" for="mExp">过期时间 <span class="opt">留空为永久</span></label>' +
              '<div class="control"><span class="lead">' + ICON.calendar + '</span>' +
                '<input id="mExp" type="datetime-local">' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="modal-foot">' +
            '<button type="button" class="btn btn-ghost" id="dlgCancel">取消</button>' +
            '<button type="submit" class="btn btn-primary" id="mSave">保存</button>' +
          '</div>' +
        '</form>' +
      '</dialog>' +

      '<dialog class="modal modal-users" id="usersDlg">' +
        '<div class="modal-head"><h2>用户管理</h2>' +
          '<button type="button" class="icon-btn" id="usersClose" aria-label="关闭">×</button></div>' +
        '<div class="modal-body">' +
          '<div class="users-bar">' +
            '<div class="control"><span class="lead">' + ICON.search + '</span>' +
              '<input id="userQ" type="text" placeholder="搜索用户名" aria-label="搜索用户名" autocomplete="off" spellcheck="false">' +
            '</div>' +
            '<button class="btn btn-primary btn-sm" id="userSearchBtn" type="button">搜索</button>' +
          '</div>' +
          '<div class="users-list" id="usersList"></div>' +
          '<div class="users-foot"><span id="usersCount"></span><div class="pager" id="usersPager"></div></div>' +
        '</div>' +
      '</dialog>' +

      '<dialog class="modal modal-sm" id="userConfirmDlg">' +
        '<div class="modal-head"><h2>删除用户</h2>' +
          '<button type="button" class="icon-btn" id="userConfirmClose" aria-label="关闭">×</button></div>' +
        '<div class="modal-body"><p class="confirm-text" id="userConfirmText"></p></div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-ghost" id="userConfirmNo">取消</button>' +
          '<button type="button" class="btn btn-danger" id="userConfirmYes">确认删除</button>' +
        '</div>' +
      '</dialog>' +

      '<dialog class="modal modal-sm" id="confirmDlg">' +
        '<div class="modal-head"><h2>删除链接</h2>' +
          '<button type="button" class="icon-btn" id="confirmClose" aria-label="关闭">×</button></div>' +
        '<div class="modal-body"><p class="confirm-text" id="confirmText"></p></div>' +
        '<div class="modal-foot">' +
          '<button type="button" class="btn btn-ghost" id="confirmNo">取消</button>' +
          '<button type="button" class="btn btn-danger" id="confirmYes">确认删除</button>' +
        '</div>' +
      '</dialog>' +

      '<div class="toasts" id="toasts"></div>' +
      '<script>window.SL_ICONS=' + iconsJson +
        ';window.SL_CONSOLE_API=' + jsonForScript(consoleApi) +
        ';window.SL_CONSOLE_LOGIN=' + jsonForScript(loginUrl) +
        ';window.SL_CONSOLE_LOGOUT=' + jsonForScript(logoutUrl) + ';</script>' +
      '<script>' + ADMIN_JS + '</script>'
  });
}

function renderUserPage(user, lang) {
  return renderAdminPage(lang, { mode: 'user', user: user });
}

function renderUserAuthPage(mode, errorText, lang) {
  const isRegister = mode === 'register';
  const title = isRegister ? '注册账号' : '登录';
  const action = isRegister ? '/register' : '/login';
  const sub = isRegister ? '创建账号，管理你自己生成的短链接' : '登录后管理你自己生成的短链接';
  const switchText = isRegister ? '登录' : '注册';
  const switchHref = isRegister ? '/login' : '/register';
  return shell({
    lang: lang,
    title: title + ' · 短链接',
    bodyClass: 'login',
    style: LOGIN_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<div class="login-wrap">' +
        '<div class="login-card">' +
          '<div class="login-logo">' + ICON.link + '</div>' +
          '<h1>' + title + '</h1>' +
          '<p class="sub">' + sub + '</p>' +
          (errorText ? '<div class="login-err show">' + escapeHtml(errorText) + '</div>' : '') +
          '<form method="POST" action="' + action + '" novalidate>' +
            '<div class="field">' +
              '<label class="label" for="username">用户名</label>' +
              '<div class="control"><span class="lead">' + ICON.cursor + '</span>' +
                '<input id="username" name="username" type="text" maxlength="32" required autofocus autocomplete="username" spellcheck="false" placeholder="3–32 个字符">' +
              '</div>' +
            '</div>' +
            '<div class="field">' +
              '<label class="label" for="password">密码</label>' +
              '<div class="control"><span class="lead">' + ICON.lock + '</span>' +
                '<input id="password" name="password" type="password" maxlength="128" required autocomplete="' + (isRegister ? 'new-password' : 'current-password') + '" placeholder="' + (isRegister ? '至少 8 位' : '请输入密码') + '">' +
              '</div>' +
            '</div>' +
            (isRegister
              ? '<div class="field">' +
                  '<label class="label" for="confirm">确认密码</label>' +
                  '<div class="control"><span class="lead">' + ICON.lock + '</span>' +
                    '<input id="confirm" name="confirm" type="password" maxlength="128" required autocomplete="new-password" placeholder="再次输入密码">' +
                  '</div>' +
                '</div>'
              : '') +
            '<button class="btn btn-primary btn-block" type="submit" style="margin-top:4px">' + (isRegister ? '创建账号' : '登录') + '</button>' +
          '</form>' +
          '<div class="login-foot">' +
            '<a href="/">← 返回首页</a>' +
            langSwitch(lang) +
            '<a href="' + switchHref + '">' + switchText + '</a>' +
          '</div>' +
        '</div>' +
      '</div>'
  });
}

const LOGIN_CSS = `
body.login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:26px 18px;position:relative}
body.login .ambient{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(560px 400px at 18% 8%, rgba(91,91,214,.22), transparent 60%),
             radial-gradient(520px 400px at 86% 24%, rgba(139,92,246,.18), transparent 62%);}
.login-wrap{position:relative;z-index:1;width:100%;max-width:392px}
.login-card{
  background:var(--surface);border:1px solid var(--border);border-radius:20px;
  padding:30px 28px;box-shadow:var(--shadow-lg);
}
.login-logo{
  width:44px;height:44px;border-radius:13px;display:grid;place-items:center;color:#fff;
  background:linear-gradient(135deg,var(--brand),var(--brand-2));
  box-shadow:0 10px 22px -12px rgba(91,91,214,.95);margin-bottom:16px;
}
.login-logo svg{width:21px;height:21px}
.login-card h1{font-size:18px;font-weight:700;margin-bottom:5px}
.login-card .sub{font-size:12.5px;color:var(--muted);margin-bottom:22px}
.login-err{
  display:none;margin-bottom:14px;padding:9px 11px;border-radius:9px;
  background:var(--danger-soft);color:var(--danger);font-size:12.5px;
}
.login-err.show{display:block}
.login-foot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-top:20px;font-size:12px;color:var(--muted)}
.login-foot a{color:var(--muted);text-decoration:none}
.login-foot a:hover{color:var(--brand)}
`;

function renderLoginPage(hasError, missingPassword, lang) {
  var errorText = missingPassword
    ? '还没有配置 ADMIN_PASSWORD，请先在 Worker 设置里添加这个 Secret。'
    : '密码不正确，请重试。';

  return shell({
    lang: lang,
    title: '登录 · 短链接控制台',
    bodyClass: 'login',
    style: LOGIN_CSS,
    body:
      '<div class="ambient" aria-hidden="true"></div>' +
      '<div class="login-wrap">' +
        '<div class="login-card">' +
          '<div class="login-logo">' + ICON.lock + '</div>' +
          '<h1>短链接控制台</h1>' +
          '<p class="sub">输入管理密码以继续</p>' +
          '<div class="login-err' + (hasError || missingPassword ? ' show' : '') + '">' +
            escapeHtml(errorText) +
          '</div>' +
          '<form method="POST" action="/admin/login">' +
            '<div class="field">' +
              '<div class="control"><span class="lead">' + ICON.lock + '</span>' +
                '<input type="password" name="password" placeholder="管理密码" aria-label="管理密码" required autofocus ' +

                'autocomplete="current-password">' +
              '</div>' +
            '</div>' +
            '<button class="btn btn-primary btn-block" type="submit" style="margin-top:4px">登录</button>' +
          '</form>' +
          '<div class="login-foot">' +
            '<a href="/">← 返回首页</a>' +
            langSwitch(lang) +
            '<a href="/admin">刷新</a>' +
          '</div>' +
        '</div>' +
      '</div>'
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const lang = pickLang(request, url);

    try {
      const response = await route(request, env, ctx);

      if (url.searchParams.has('lang')) {
        const headers = new Headers(response.headers);
        headers.append(
          'set-cookie',
          buildCookie(LANG_COOKIE, lang, 60 * 60 * 24 * 365, url.protocol === 'https:')
        );
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: headers
        });
      }

      return response;
    } catch (err) {
      console.error('Unhandled error:', err && err.stack ? err.stack : err);
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin/api/')) {
        return json({ ok: false, message: '服务器内部错误，请稍后重试' }, 500);
      }
      return page(
        shell({
          lang: lang,
          title: '服务暂时不可用',
          bodyClass: 'status',
          style: STATUS_CSS,
          body:
            '<div class="sheet">' +
              '<div class="glyph">' + ICON.globe + '</div>' +
              '<h1>出了点问题</h1>' +
              '<p>服务暂时不可用，请稍后刷新重试。</p>' +
              '<a class="btn btn-primary" href="/">返回首页</a>' +
            '</div>'
        }),
        500
      );
    }
  }
};