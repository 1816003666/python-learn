<div align="center">

# 🐍 甘雨学 Python

**一个零基础也能上手的 Python 学习小站——打开网页就能写代码、点运行、看结果，无需安装任何环境。**

<!-- 部署完成后把下面这行的 YOUR-PROJECT 替换成你的 Vercel 项目名 -->
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000?style=for-the-badge&logo=vercel)](https://python-learn-1816003666.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](./LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/1816003666/python-learn/ci.yml?style=for-the-badge&label=CI)](https://github.com/1816003666/python-learn/actions)

[English](./README.en.md) · [简体中文](./README.md)

</div>

---

## ✨ 项目亮点

- **🎯 零门槛上手**：浏览器即开即用，Python 由 Pyodide (WASM) 在本地跑
- **📚 25 节系统课程**：从 `print` 到综合项目，3 个阶段循序渐进
- **🏆 游戏化学习**：经验值、等级、成就、里程碑、积分、每日任务
- **☁️ 云端同步**：登录后学习进度跨设备同步（Supabase）
- **🎨 双主题**：浅白 / 暗灰，跟随系统
- **🧒 零基础友好**：报错翻译成大白话，不甩原始 traceback

---

## 📸 截图

<!-- 部署后把 docs/screenshots/ 目录下的真实截图放进来，再把下方注释删掉 -->
<!-- ![首页](docs/screenshots/home.png) -->
<!-- ![课程](docs/screenshots/lesson.png) -->

> 截图待补充：把首页 / 课程 / 运行效果 3 张图放进 `docs/screenshots/` 目录，引用即可。

---

## 🚀 5 分钟跑起来

### 前置要求

- **Node.js** ≥ 20
- **pnpm** ≥ 9（`npm install -g pnpm`）

### 命令

```bash
# 1. 装依赖
pnpm install

# 2. 复制环境变量模板（可选 —— 不填也能用游客模式）
cp .env.example .env
# 然后编辑 .env，填 Supabase URL 和 anon key（见 SETUP.md）

# 3. 跑开发服务器
pnpm dev
# → 打开 http://localhost:5000

# 4. 构建生产产物
pnpm build

# 5. 代码检查
pnpm lint
```

---

## ☁️ 部署到公网

最简单：推 GitHub → 导入 Vercel。详见 [DEPLOY.md](./DEPLOY.md)。

| 平台 | 难度 | 成本 | 备注 |
|---|---|---|---|
| **Vercel**（推荐） | ⭐ | 免费 | `vercel.json` 已配好，5 分钟上线 |
| Netlify | ⭐ | 免费 | 把 build 改成 `pnpm build`，output 改成 `dist` |
| Cloudflare Pages | ⭐ | 免费 | 同样设置，注意加 SPA fallback |
| 自建服务器 + Nginx | ⭐⭐⭐ | 服务器费用 | 需要备案 + HTTPS 证书 |

---

## 🗂️ 目录结构

```
python-learn/
├── src/
│   ├── components/       # UI 组件（编辑器、布局、通用）
│   ├── pages/            # 路由页面（首页、课程列表、课程详情、sandbox）
│   ├── lessons/          # 25 节课程内容
│   ├── pyodide/          # 浏览器内 Python 运行时
│   ├── theme/            # 主题系统
│   ├── lib/              # supabase / users / progress / migrate
│   └── App.tsx
├── supabase/
│   └── schema.sql        # 数据库建表 SQL（含 RLS + trigger）
├── scripts/              # 构建/预览/部署脚本
├── vercel.json           # Vercel 部署配置
├── .github/workflows/    # CI
├── SETUP.md              # Supabase 配置指南
├── DEPLOY.md             # 部署指南
├── LICENSE
└── package.json
```

---

## 🛠️ 技术栈

- **React 19** + **TypeScript** + **Vite 8**
- **CodeMirror 6** —— 代码编辑器
- **Pyodide** —— 浏览器内 Python (WASM)
- **Supabase** —— 认证 + PostgreSQL + RLS
- **react-router-dom 7** —— SPA 路由
- **react-markdown** —— 课程内容渲染
- **Oxlint** —— 代码检查

---

## 🗃️ 数据库结构

部署前需要先在 Supabase 跑 [`supabase/schema.sql`](./supabase/schema.sql)，会自动建好：

| 表 | 作用 |
|---|---|
| `profiles` | 用户档案（与 `auth.users` 1:1） |
| `lesson_completions` | 每节课完成记录 |
| `user_stats` | 用户聚合统计（xp / level / 笔记 / 目标 / 报告…） |

所有表都开了 **行级安全（RLS）**，用户只能读写自己的数据。

详细配置：[SETUP.md](./SETUP.md)

---

## 🤝 贡献

欢迎 PR！

- 新增课程：在 `src/lessons/` 加一个文件，在 `index.ts` 注册
- 修复 bug：先跑 `pnpm lint` 和 `pnpm build` 确认通过
- 提交前：写清楚改了什么、为什么改

## 📜 License

[MIT](./LICENSE) © 2025 python-learn contributors
