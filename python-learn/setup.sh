#!/bin/bash
# 项目配置脚本：检查环境并安装依赖
set -Eeuo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

echo "==> 检查 Node.js..."
if ! command -v node &>/dev/null; then
  echo "错误: 未找到 Node.js，请先安装 Node.js 18+（https://nodejs.org）" >&2
  exit 1
fi
NODE_VERSION=$(node -v)
echo "    Node.js $NODE_VERSION"

echo "==> 检查 pnpm..."
if ! command -v pnpm &>/dev/null; then
  echo "    未找到 pnpm，尝试通过 corepack 启用..."
  if command -v corepack &>/dev/null; then
    corepack enable
    corepack prepare pnpm@latest --activate
  else
    echo "    corepack 不可用，使用 npm 全局安装 pnpm..."
    npm install -g pnpm
  fi
fi
echo "    pnpm $(pnpm -v)"

echo "==> 安装项目依赖..."
pnpm install

echo ""
echo "配置完成！运行 ./start.sh 启动项目。"
