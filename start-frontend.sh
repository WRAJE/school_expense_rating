#!/bin/bash
# 启动前端服务器

cd "$(dirname "$0")"

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "安装依赖..."
    npm install
fi

echo "启动前端服务器..."
echo "前端将在 http://localhost:3000 运行"
npm run dev

