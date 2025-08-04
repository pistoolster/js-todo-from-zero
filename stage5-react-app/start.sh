#!/bin/bash

echo "🚀 启动 React现代化 Todo 应用"
echo "================================"

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到Node.js，请先安装Node.js"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 未找到npm，请先安装npm"
    exit 1
fi

echo "📦 安装依赖..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依赖安装失败"
    exit 1
fi

echo "✅ 依赖安装完成"

# 启动开发服务器
echo "🎨 启动React开发服务器..."
npm run dev

echo ""
echo "🎉 应用启动完成！"
echo "================================"
echo "📱 前端应用: http://localhost:3000"
echo "🌐 API服务器: http://localhost:3001 (需要单独启动)"
echo ""
echo "按 Ctrl+C 停止服务" 