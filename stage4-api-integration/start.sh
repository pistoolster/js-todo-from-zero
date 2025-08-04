#!/bin/bash

echo "🚀 启动 API集成版 Todo 应用"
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

# 启动模拟服务器
echo "🌐 启动模拟API服务器..."
npm run mock-server &
MOCK_SERVER_PID=$!

# 等待服务器启动
sleep 3

# 检查服务器是否启动成功
if curl -s http://localhost:3001/api/todos > /dev/null; then
    echo "✅ 模拟API服务器启动成功 (http://localhost:3001)"
else
    echo "❌ 模拟API服务器启动失败"
    kill $MOCK_SERVER_PID 2>/dev/null
    exit 1
fi

# 启动前端应用
echo "🎨 启动前端应用..."
npm run dev &
FRONTEND_PID=$!

# 等待前端启动
sleep 5

echo ""
echo "🎉 应用启动完成！"
echo "================================"
echo "📱 前端应用: http://localhost:3000"
echo "🌐 API服务器: http://localhost:3001"
echo "📚 API文档: http://localhost:3001/api"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap 'echo ""; echo "🛑 正在停止服务..."; kill $MOCK_SERVER_PID $FRONTEND_PID 2>/dev/null; exit 0' INT

# 保持脚本运行
wait 