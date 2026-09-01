# 部署到 Vercel

> 本项目是纯前端静态站点，Vercel 免费额度完全够个人/小团队使用。
> 部署前请先完成 `SETUP.md`（建好 Supabase 项目、拿到 URL 和 anon key）。

---

## 1. 准备：把项目推上 GitHub

如果你还没有 git 仓库：

```bash
cd python-learn
git init
git add .
git commit -m "feat: supabase 云端数据库接入"
git branch -M main
git remote add origin https://github.com/你的用户名/python-learn.git
git push -u origin main
```

> `pnpm-lock.yaml` 提交进去（Vercel 会用它做依赖锁定），
> `.env` **不要**提交（已经在 `.gitignore` 里）。

---

## 2. 在 Vercel 创建项目

1. 打开 https://vercel.com 并用 GitHub 登录
2. 点 **"Add New…" → "Project"**
3. 选你刚 push 的 `python-learn` 仓库 → 点 **Import**
4. 在 **Configure Project** 页面：

   | 项 | 值 |
   |---|---|
   | Framework Preset | Vite（自动识别） |
   | Build Command | `pnpm build`（已写在 `vercel.json` 里，可不改） |
   | Output Directory | `dist`（同上） |
   | Install Command | `pnpm install --frozen-lockfile`（同上） |

5. **环境变量**（关键——必须配）—— 展开 **"Environment Variables"**：

   | Name | Value |
   |---|---|
   | `VITE_SUPABASE_URL` | `https://xxxxx.supabase.co` |
   | `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOi...` 那一长串 |

   > Vite 的 `VITE_*` 变量会在 build 时打进 bundle，所以改完一定要重新部署。
   > 建议同时勾选 Production / Preview / Development 三个环境。

6. 点 **Deploy**。等 1-2 分钟。

---

## 3. 验证

部署完成后 Vercel 会给你一个域名（形如 `python-learn-xxx.vercel.app`），打开测试：

- [ ] 首页正常加载（不应该是 404 或白屏）
- [ ] 顶栏**不**显示 `☁️ 未配置`（说明环境变量填上了）
- [ ] 点 **登录** → 注册一个新用户 → 登出 → 重新登录
- [ ] 进任意一节课，点 **运行**，看 Pyodide 是否正常加载
- [ ] 完成一节课后，去 Supabase 控制台 → Table Editor → `lesson_completions` 看是否有新行
- [ ] 关掉浏览器，用**无痕模式**打开同个域名、登录同一账号，确认学习数据存在

---

## 4. 绑自己的域名（可选）

1. Vercel 项目页 → **Settings** → **Domains**
2. 输入你的域名（比如 `python-learn.example.com`）
3. 按提示去你的域名注册商加 CNAME 记录
4. 等 DNS 生效（一般几分钟到几小时）
5. Vercel 会自动签发 Let's Encrypt 证书，**强制 HTTPS**

> 国内访问需要 ICP 备案；如果用 Cloudflare 接管 DNS，可以走 Cloudflare 优选 IP 缓解速度。

---

## 5. 常见问题

**Q：部署后打开是白屏**
A：F12 看 Console。最常见：环境变量没填（`VITE_SUPABASE_URL` 应该是 `https://...`，不是项目 ID）。改完到 Deployments → 选最新一次 → Redeploy。

**Q：刷新子路由 404（如刷新 `/learn/lesson-3`）**
A：`vercel.json` 里已经加了 `rewrites` 兜底回到 `index.html`，React Router 才能接管路由。如果还在 404，去 Vercel 项目 → Settings → General → 重启项目。

**Q：Build 报错 "Cannot find module '@supabase/supabase-js'"**
A：`pnpm-lock.yaml` 没提交、或用了 `npm install` 覆盖了。重新 `pnpm install` → 重新 `git add pnpm-lock.yaml && git commit` → push。

**Q：登录报 "Invalid API key"**
A：anon key 复制错了，**必须是 `anon` `public` 那个**，不是 `service_role` 那个。service_role 是管理员权限，绝不能填到前端。

**Q：怎么回滚到上一个版本**
A：Deployments → 选上一次成功的 → 右上角三个点 → **"Promote to Production"**。

**Q：怎么让 Supabase 只接受自己域名的请求**
A：Supabase → Project Settings → API → **"Additional Redirect URLs"** 加你的域名。但 RLS 已经是真正的安全屏障，这个只是 UI 体验优化。
