# DESIGN.md — 甘雨学 Python（零基础交互学习站）

> 设计遵循 impeccable 方法：先承诺一个清晰、克制、统一的视觉世界，再落地。
> 目标用户：零基础、无编程经验。核心体验 = 讲解 + 浏览器内可运行编辑器 + 输出控制台。

## 1. 视觉世界（Design World）

**定位**：陪伴式编程小屋 —— 中性、安静的底色 + 单一暖珊瑚强调色，圆角、柔和阴影，
让第一次写代码的人感到安全、不压迫。

| 维度 | 浅白主题 (light) | 暗灰主题 (dark) |
|------|------------------|------------------|
| 背景 | `#FBFAF8` 暖白 | `#16181D` 近黑灰 |
| 表面(卡片) | `#FFFFFF` | `#1F232B` |
| 主文字 | `#1F2430` | `#E7E9EE` |
| 次文字 | `#5B6472` | `#9AA3B2` |
| 边框 | `#ECEAE6` | `#2A2F39` |
| 强调(珊瑚) | `#FF7A59` | `#FF8A6B` |
| 强调弱底 | `#FFE9E2` | `#3A241E` |
| 成功 | `#2BB673` | `#3FD08A` |
| 代码底 | `#F6F4F1` / dark `#11141A` | 同左 |

- **单一强调色**：只用珊瑚色做 CTA、当前进度、重点高亮，避免多色喧宾夺主。
- **字体**：系统无衬线栈（中文优先 PingFang / Microsoft YaHei / 苹方），等宽用 `ui-monospace` 给代码。
- **圆角**：卡片 16px、按钮 12px、输入 10px，统一柔和。
- **阴影**：极轻，仅用于浮起的主卡片。

## 2. 双主题系统

- 通过 `data-theme="light|dark"` 挂在 `<html>`，全部颜色走 CSS 变量（`tokens.css` + `themes.css`）。
- `ThemeProvider` 提供 `theme` / `toggleTheme`，状态持久化到 `localStorage(key: pylearn-theme)`。
- 首次进入跟随系统 `prefers-color-scheme`；编辑器(CodeMirror)、控制台同步主题。
- 切换即时生效，无需刷新。

## 3. 布局

- **TopBar**：站名 + 导航（首页 / 课程 / 沙盒）+ 主题切换。
- **Sidebar**（课程页/学习页）：课程目录 + 已完成进度 `doneCount/total`，每项带 `ProgressDot`（current/done/todo 三态）。
- **Home**：居中的 hero 区域（标题 + 一句引导 + 「开始第一节课」CTA）。
- **Lesson**：左讲解(markdown) + 右编辑器/运行/控制台；底部「上一节 / 标记完成 / 下一节」。
- **Sandbox**：自由练习，带示例片段。

## 4. 核心交互：浏览器内运行 Python

- 运行时不依赖后端：`src/pyodide/worker.ts` 在 Web Worker 里通过 CDN
  (`https://cdn.jsdelivr.net/pyodide/v0.27.2/full/`) 加载 Pyodide(WASM)，捕获 stdout/stderr。
- `usePyodide` hook 暴露 `status(loading|ready|error)` 与 `run(code, stdin)`。
- `Console` 输出面板：区分 stdout / stderr / 报错；报错经 `errors.ts` 映射成零基础友好的中文提示
  （如 `NameError → “这个变量还没出生哦 🐣”`）。
- 进度存 `localStorage`，刷新不丢。

## 5. 课程内容（10 节核心入门）

打印 → 变量 → 运算 → 字符串 → 条件 → 列表 → for/while → 函数 → 综合练习 → 小项目。
每节含：markdown 讲解、预填起始代码、课后小练习。源码见 `src/lessons/lesson01..10.ts` + `index.ts`。

## 6. 技术栈与状态

- Vite 8 + React 19 + TS（strict：noUnusedLocals / verbatimModuleSyntax / erasableSyntaxOnly 全开）。
- 编辑器 `@uiw/react-codemirror` + `@codemirror/lang-python`；路由 `react-router-dom`；
  讲解 `react-markdown`。
- `npm run build` 通过；产物：`worker`(0.8kB，Pyodide 走 CDN) / `index`(主包)。
- 已知提示：主包 ~848kB(gzip 279kB)，主要是 CodeMirror + markdown。如需更快首屏，
  可把 Lesson/Sandbox 路由 `React.lazy` 拆分（可选优化，未做）。
