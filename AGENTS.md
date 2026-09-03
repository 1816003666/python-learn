# 甘雨学 Python - 项目规范

## 项目概述
面向零基础、无编程经验用户的 Python 交互学习网站。核心价值：用户打开网页就能写代码、点运行、看结果，无需安装任何环境。品牌名称"甘雨学 Python"中的甘雨作为陪伴形象体现在课程内容中。

## 技术栈
- **前端框架**：React 19 + TypeScript
- **构建工具**：Vite 8
- **代码编辑器**：@uiw/react-codemirror + @codemirror/lang-python
- **路由**：react-router-dom
- **Markdown 渲染**：react-markdown
- **Python 运行时**：Pyodide (WebAssembly)，纯前端无后端
- **用户认证**：Supabase Auth（前端展示为"用户名 + 密码"，内部映射为 `<username>@gmail.com` 这种 GoTrue 邮箱校验放行的公共域名）
- **云端数据库**：Supabase（PostgreSQL）—— 三张表：`profiles` / `lesson_completions` / `user_stats`，全部 RLS 隔离
- **代码检查**：Oxlint
- **包管理器**：pnpm

## 目录结构
```
/workspace/projects/
├── .coze                          # 根 .coze（平台入口）
├── AGENTS.md                      # 本文件
└── python-learn/                  # 技术项目根目录
    ├── .coze                      # 子项目 .coze
    ├── src/                       # 源码目录
    │   ├── components/            # 通用组件
    │   │   ├── ui/               # UI 组件（Button、ProgressDot、AchievementToast）
    │   │   ├── editor/           # 编辑器组件（CodeEditor、Console、RunButton）
    │   │   └── layout/           # 布局组件（TopBar、Sidebar）
    │   ├── pages/                 # 页面组件（Home、LessonList、Lesson、Sandbox）
    │   ├── lessons/               # 课程内容（25 节课）
    │   ├── pyodide/               # Pyodide 运行时封装
    │   ├── theme/                 # 主题系统
    │   ├── styles/                # 样式文件
    │   ├── lib/                   # 工具库（supabase client / users / progress / migrate / database.types）
    │   └── App.tsx                # 应用入口
    ├── supabase/                  # Supabase 数据库 schema
    │   └── schema.sql             # 建表 SQL（含 RLS + trigger）
    ├── SETUP.md                   # Supabase 配置指南
    ├── DEPLOY.md                  # Vercel 部署指南
    ├── vercel.json                # Vercel 构建/路由/缓存配置
    ├── .github/workflows/ci.yml   # GitHub Actions：lint + build
    ├── LICENSE                    # MIT
    ├── .env.example               # 环境变量模板（VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY）
    ├── public/                    # 静态资源
    ├── dist/                      # 构建产物
    ├── package.json               # 依赖声明
    ├── vite.config.ts             # Vite 配置
    ├── tsconfig.json              # TypeScript 配置
    ├── DESIGN.md                  # 设计规范
    └── COURSE_DESIGN.md           # 课程体系设计文档
```

## 关键入口 / 核心模块
- **应用入口**：`src/main.tsx` → `src/App.tsx`
- **路由配置**：`src/App.tsx`（使用 react-router-dom）
- **主题系统**：`src/theme/ThemeProvider.tsx`（浅白/暗灰双主题）
- **Python 运行时**：`src/pyodide/worker.ts`（Web Worker + Pyodide CDN）
- **课程内容**：`src/lessons/lesson01..25.ts` + `index.ts`
- **进度管理**：`src/lib/progress.ts`（学习进度、连续天数、成就系统；登录后走 Supabase，游客模式走 localStorage）
- **Supabase 客户端**：`src/lib/supabase.ts` + `src/lib/database.types.ts`
- **Auth Hook**：`src/hooks/useAuth.ts`（监听 Supabase Auth 变化、登录后自动迁移 localStorage 数据到云端）
- **设计规范**：`DESIGN.md`（视觉世界、双主题、布局、交互）
- **课程设计**：`COURSE_DESIGN.md`（完整课程体系和学习体验优化方案）
- **Supabase 配置**：`SETUP.md`（建项目 → 跑 SQL → 关邮箱验证 → 填 .env）

## 运行与预览
- **开发服务器**：`pnpm dev`（Vite dev server）
- **构建**：`pnpm build`（TypeScript 编译 + Vite 打包）
- **代码检查**：`pnpm lint`（Oxlint）
- **预览端口**：5000（通过 `.preview` 文件声明）
- **预览类型**：Web 项目，支持浏览器预览
- **预览脚本**：
  - `scripts/preview-build.sh`：安装依赖
  - `scripts/preview-run.sh`：启动 Vite dev server（绑定 0.0.0.0:5000）
- **部署脚本**：
  - `scripts/build.sh`：安装依赖 + 构建前端产物到 `dist/`
  - `scripts/run.sh`：启动静态文件服务器（serve）提供 `dist/` 目录

## 核心功能

### 1. 完整课程体系（25 节课）
- **第一阶段：基础入门（1-10课）**
  - print 输出、变量、数字运算、字符串、条件判断、列表、for/while 循环、函数、综合项目（迷你计算器）
- **第二阶段：进阶提升（11-18课）**
  - 字符串进阶、列表进阶、字典、元组与集合、条件进阶、循环进阶、函数进阶、综合项目（猜数字游戏）
- **第三阶段：实用技能（19-25课）**
  - 错误处理、模块与库、数据结构综合、综合项目（记账小程序、文本分析器、个人小助手、毕业项目）

### 2. 学习体验优化
- **进度可视化**：
  - 总体进度条（百分比显示）
  - 阶段分组显示（三个阶段清晰分类）
  - 课程卡片显示预计时间和难度等级
- **成就系统**：
  - 8 种成就徽章（初学者、坚持者、进阶者、熟练者、大师、游戏开发者、理财小助手、数据分析师）
  - 成就解锁时显示庆祝通知
  - localStorage 持久化
- **连续学习统计**：
  - 记录连续学习天数
  - 显示学习打卡徽章（🔥 连续学习 X 天）
- **即时反馈**：
  - 代码运行成功显示庆祝动画
  - 错误提示友好易懂
- **知识点总结**：
  - 每节课末尾显示关键知识点卡片
  - 高亮显示，便于复习

### 3. 数据存储（双模式）
- **游客模式**：localStorage 存全部学习数据（key 按 username 分桶）
- **云端模式**：登录后数据写入 Supabase，localStorage 仅作离线备份
- **登录时自动迁移**：检测 cloud 端是否已有数据 → 没有则把 localStorage 的旧数据一次性上传
- **数据结构**：
  - 学习进度（已完成课程）
  - 连续学习天数
  - 成就列表
  - 等级和经验值
  - 学习里程碑
  - 积分
  - 每日任务
  - 代码质量评分
  - 学习笔记
  - 学习目标
  - 阶段性报告

### 4. 浏览器内 Python 运行
- Pyodide (WebAssembly)，纯静态无后端
- 代码运行成功自动标记课程完成
- 错误信息翻译成零基础可懂的中文

### 5. 双主题系统
- 浅白 / 暗灰，localStorage 持久化，首次跟随系统
- 所有新组件都支持双主题

### 6. 学习进度管理
- **本地**：localStorage 备份，保证游客模式可用
- **云端**：登录后 Supabase 是权威，跨设备同步
- 自动追踪连续学习天数
- 成就解锁记录

### 7. 游戏化机制
- **等级系统**：经验值（XP）、等级提升、等级称号
- **学习里程碑**：14 种里程碑（课程完成、连续学习、等级达成）
- **里程碑墙**：展示所有里程碑和达成状态
- **升级动画**：等级提升时显示庆祝动画
- **里程碑通知**：达成里程碑时显示通知

### 8. P1 增强功能
- **积分系统**：完成课程、运行代码、写笔记、保持连续学习可获得积分
- **每日任务**：4 种每日任务（完成课程、运行代码、写笔记、保持连续学习）
- **代码质量评分**：基于代码长度、注释、错误、输出的 1-5 星评分
- **个性化推荐**：基于学习进度、连续学习天数、成就进度的课程推荐

## 数据库 Schema（Supabase / PostgreSQL）

完整的建表 SQL 在 `supabase/schema.sql`，简要：

### profiles 表（用户档案）
- `id`: UUID 主键，关联 `auth.users`
- `username`: text unique，2-20 字符
- `created_at`, `last_login_at`: timestamptz
- RLS：用户只能读写自己

### lesson_completions 表（每节课完成记录）
- `user_id`: UUID，关联 `auth.users`
- `lesson_id`: text（`lesson-1` ~ `lesson-25`）
- `completed_at`: timestamptz
- `code_snapshot`: text（最近一次通过的代码）
- 主键：`(user_id, lesson_id)`
- RLS：用户只能读写自己

### user_stats 表（用户统计聚合，1:1）
- `user_id`: UUID 主键，关联 `auth.users`
- `streak_days`, `total_completed`, `xp`, `level`, `points`: int
- `last_learn_date`, `last_review_at`: 文本 / timestamptz
- JSONB 字段：`achievements` / `milestones` / `daily_tasks` / `code_quality_scores` / `lesson_notes` / `learning_goals` / `weekly_reports`
- `updated_at`: 由 trigger 自动维护
- RLS：用户只能读写自己

### 新用户注册 trigger
- `auth.users` 插入新行时，自动建 `profiles` + `user_stats` 行
- `username` 来自 `raw_user_meta_data`（前端 signUp 时塞进去）

### 用户名 → Email 映射
- 前端展示"用户名 + 密码"
- 内部：`<sanitized-username>@gmail.com`（GoTrue 邮箱域名可达性校验放行的公共域名；不会真发邮件）
- **必须**在 Supabase 控制台关闭 "Confirm email"，否则注册会卡在验证

## 用户偏好与长期约束
- **设计约束**：陪伴式编程小屋风格，中性底 + 单一暖珊瑚强调色，圆角柔和
- **双主题**：浅白 / 暗灰必须都可达且对比度达标
- **报错友好**：报错必须翻译成零基础可懂的中文，不只甩原始 traceback
- **可选后端**：可选 Supabase 提供云端登录 + 跨设备同步；不配置仍可纯本地运行
- **课程质量**：每节课都有清晰的讲解、实用的示例、关键的练习

## 常见问题和预防
- **Pyodide 加载**：首次加载 Pyodide (WASM) 需要时间，通过 `usePyodide` hook 的 status 状态管理
- **主包体积**：主包 ~848kB (gzip 279kB)，主要是 CodeMirror + markdown，可考虑路由懒加载优化
- **TypeScript 严格模式**：noUnusedLocals / verbatimModuleSyntax / erasableSyntaxOnly 全开
- **成就系统**：成就检查在课程完成时触发，新成就会显示通知
- **连续学习**：每天首次完成课程时更新连续天数，跨天会重置
- **Supabase 未配置**：`.env` 缺失时降级为游客模式，顶栏显示"☁️ 未配置"，登录按钮禁用，其他功能照常
- **登录时迁移**：检测 cloud 端若已有任意笔记/目标/完成课程则跳过迁移（避免覆盖）；手动重置见 `SETUP.md` Q&A

## 最近更新（2025-01-XX）
- ✅ 移除甘雨 3D 吉祥物，简化首页设计
- ✅ 扩展课程体系从 10 节课到 25 节课
- ✅ 实现学习路径可视化（阶段分组、进度条）
- ✅ 实现成就系统（8 种徽章 + 通知）
- ✅ 实现连续学习统计
- ✅ 添加知识点总结卡片
- ✅ 优化即时反馈（庆祝动画）
- ✅ 更新课程列表页面（显示时间、难度、阶段）
- ✅ 实现等级系统（经验值、等级提升、等级称号）
- ✅ 实现学习里程碑（14 种里程碑、里程碑墙、达成动画）
- ✅ 优化游戏化机制（升级动画、里程碑通知）
- ✅ 实现积分系统（完成课程、运行代码、写笔记、保持连续学习可获得积分）
- ✅ 实现每日任务（4 种每日任务）
- ✅ 实现代码质量评分（1-5 星评分、具体建议）
- ✅ 实现个性化推荐（基于进度、连续学习天数、成就进度）
- ✅ 移除 Supabase 依赖，完全使用本地存储
- ✅ 实现学习笔记功能（笔记编辑、自动保存）
- ✅ 实现复习提醒（基于遗忘曲线的提醒）
- ✅ 实现学习目标（目标设置、目标追踪）
- ✅ 实现阶段性报告（每周总结、趋势对比）
- ✅ 全面验证所有功能（构建成功、页面正常、功能完整）
- ✅ 优化首页布局和内容（学习统计、特色介绍、三阶段学习路径、数据展示、CTA）
- ✅ Pyodide 预加载 + 全局单例（页面右上角加载指示器）
- ✅ 多用户学习记录隔离（localStorage 按用户名分 key）
- ✅ 课程页面修复（CodeMirror 依赖冲突，改用原生 textarea）
- ✅ **重新启用 Supabase 作为云端数据库**：3 张表（profiles / lesson_completions / user_stats）+ RLS + 自动建 profile trigger
- ✅ **登录时自动迁移 localStorage 数据到云端**（migrate.ts）
- ✅ progress.ts 重写为双模式（云端 / 游客），in-memory cache + 异步推送，调用方零改动
- ✅ 写 SETUP.md 引导用户建 Supabase 项目 + 跑 schema + 关邮箱验证 + 填 .env

