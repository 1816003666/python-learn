# 甘雨学 Python · Supabase 配置指南

> 本项目用 **Supabase** 作为云端数据库：存用户登录数据 + 学习进度。
> 不配置也能跑——只是退化成纯游客模式（数据只存浏览器 localStorage）。

---

## 1. 创建 Supabase 项目

1. 打开 https://supabase.com 并登录（没有账号就注册一个）
2. 顶部 **"New Project"**
3. 填好：
   - **Name**：`python-learn`（或任何名字）
   - **Database Password**：随便设一个、记下来（开发用，不用太复杂）
   - **Region**：选离你最近的（一般是 `Northeast Asia` / `Singapore`）
4. 等 1-2 分钟项目创建完成

---

## 2. 跑数据库 Schema

1. 进项目左侧 **SQL Editor**
2. 点 **"New query"**
3. 把本项目 `supabase/schema.sql` 的内容**完整复制粘贴**进去
4. 点右下角 **"Run"**（或 Ctrl/Cmd + Enter）
5. 看到 `Success. No rows returned` 之类的就说明跑成功了

> 跑完会自动建好：`profiles`、`lesson_completions`、`user_stats` 三张表 + RLS 策略 + 新用户注册时的 trigger。

---

## 3. 关闭邮箱验证

因为前端是用"用户名 + 密码"，内部把 username 映射成 `<username>@gmail.com` 这种 GoTrue 邮箱校验放行的公共域名，不会真发邮件（Confirm email 已关），但要关掉确认邮件这一步，否则 GoTrue 会真发验证邮件到我们合成的假地址：

1. 左侧 **Authentication** → **Providers**（在 Sign In / Up 那一栏）
2. 找到 **Email** 这一项展开
3. 把 **"Confirm email"** 开关关掉
4. 保存

> 不关的话，注册会卡在"等待邮箱验证"状态，永远登不上。

---

## 4. 拿 Project URL 和 anon key

1. 左侧 **Project Settings**（齿轮图标） → **API**
2. 复制：
   - **Project URL**（形如 `https://abcdefg.supabase.co`）
   - **Project API keys** 里的 **`anon` `public`**（一长串以 `eyJ` 开头的字符串）
3. ⚠️ 千万不要复制 `service_role` 那个 key（那是管理员权限，会被前端看到就完蛋了）

---

## 5. 填到 `.env`

在 `python-learn/` 目录下：

```bash
# 把 .env.example 复制成 .env
cp .env.example .env
```

然后编辑 `.env`，把上面两步拿到的值填进去：

```env
VITE_SUPABASE_URL=https://abcdefg.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...（完整粘贴）
```

> `.env` 已经被 `.gitignore` 忽略，不会被提交。

---

## 6. 跑起来

```bash
pnpm dev
```

打开浏览器，进 `http://localhost:5000`，点右上角 **"登录"**：
- **注册**：填一个用户名 + 密码，提交
- **登录**：再次输入刚才的用户名 + 密码

如果之前在浏览器 localStorage 里有该用户名的旧学习数据，**登录时会自动上传到云端**，顶部会显示 `☁️ 已同步 N 节课`。

---

## 7. 验证配置成功

最简单的办法：进 Supabase 控制台 → **Table Editor**：
- 注册一个新用户后，**profiles** 表应该会多一行
- 在前端完成一节课，**lesson_completions** 表应该会多一行
- **user_stats** 表里 xp / level / streak_days 会实时变化

---

## 8. 不想用云端怎么办？

直接不配 `.env` 就行。代码会检测到 `VITE_SUPABASE_URL` 为空：
- 顶栏右侧显示 `☁️ 未配置`
- **登录按钮被禁用**
- 其他功能（课程、运行代码、看进度）全部正常，只是数据只存本地
- 下次再配好 `.env` 重新登录，之前的数据会原样迁到云端

---

## 9. 常见问题

**Q：注册时报 "Email signups are disabled"**
A：去 Authentication → Providers → Email，把 "Enable Email provider" 打开。

**Q：注册时报 "Email address 'xxx@gmail.com' is invalid"**
A：极少数情况下 GoTrue 也会拒这种公共域名（可能 IP 在黑名单）。修法：在 Supabase → Authentication → Providers → Email 里确认 "Confirm email" 仍然关闭；如果还不行，把 `src/lib/users.ts` 里的 `EMAIL_DOMAIN` 换成 `qq.com` / `outlook.com` / `163.com` 这类别的真实公共域名。

**Q：登录时报 "Invalid login credentials"**
A：要么用户名错了，要么密码错了。注意：用户名不区分大小写映射为 email，但显示的用户名保留原大小写。

**Q：迁移好像没跑？**
A：先看 Supabase → Table Editor → `user_stats` 里有没有数据。如果该用户 cloud 端已有任意一条数据（哪怕一条笔记），就视为"已同步"、不再迁移。手动重置：进 SQL Editor 跑 `delete from user_stats where user_id = (select id from profiles where username = 'XXX')`。

**Q：怎么让多个用户共享数据 / 加好友？**
A：现在每条记录都通过 RLS 限定 `auth.uid() = user_id`，只有本人能看。要加好友/排行榜需要新加表 + 调整 RLS，这是后续功能。

**Q：跨设备登录后数据怎么对得上？**
A：cloud 端以 Supabase 为准。localStorage 只作为离线备份和"刚登录还没拉到 cloud 时的占位"。
