# Canyon Guestbook Worker (Cloudflare Workers + D1)

给个人网站留言板（`#guestbook`）使用的轻量无登录后端：朋友或招聘方打开网页就能直接贴便签，数据持久化在 Cloudflare D1，带基础限流、蜜罐防刷和管理员删帖接口。

## 4 步上线

### 1. 创建 D1 数据库
```bash
cd guestbook-worker
npx wrangler login
npx wrangler d1 create canyon-guestbook-db
```
把终端输出的 `database_id` 填到 `wrangler.jsonc` 里的 `"database_id"`。

### 2. 初始化数据表
```bash
npx wrangler d1 execute canyon-guestbook-db --remote --file=./schema.sql
```

### 3. 设置管理员密钥并部署
```bash
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put IP_SALT
npx wrangler deploy
```
部署后会得到类似 `https://canyon-guestbook.<你的子域>.workers.dev` 的地址。

### 4. 接到前端网站
打开根目录的 `guestbook.js`，把顶部的 `GUESTBOOK_API` 改成你的 Worker 地址：
```js
export const GUESTBOOK_API = 'https://canyon-guestbook.<你的子域>.workers.dev';
```
推送到 GitHub Pages 后，留言板会自动从本地预览模式切换为全网同步模式。

## 管理员操作（删除/置顶留言）

隐藏垃圾留言（软删除）：
```bash
curl -X DELETE "https://<你的Worker地址>/api/messages/<留言ID>" \
  -H "Authorization: Bearer <你的ADMIN_TOKEN>"
```

置顶或取消置顶：
```bash
curl -X PATCH "https://<你的Worker地址>/api/messages/<留言ID>" \
  -H "Authorization: Bearer <你的ADMIN_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"pinned": true, "hidden": false}'
```
