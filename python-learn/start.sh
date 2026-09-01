#!/bin/bash
# 项目运行脚本：启动开发服务器
set -Eeuo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

if [ ! -d "node_modules" ]; then
  echo "依赖未安装，请先运行 ./setup.sh" >&2
  exit 1
fi

PORT="${PORT:-5000}"

echo "启动开发服务器: http://localhost:${PORT}"
exec pnpm exec vite --host 0.0.0.0 --port "$PORT"
