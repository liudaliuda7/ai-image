#!/bin/bash

echo "🚀 AI 图片生成网站 - 快速启动脚本"
echo "=================================="
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误：未找到 Node.js，请先安装 Node.js 18+"
    exit 1
fi

echo "✅ Node.js 版本：$(node -v)"
echo ""

# 安装根目录依赖
echo "📦 安装根目录依赖..."
npm install
echo ""

# 安装前端依赖
echo "📦 安装前端依赖..."
cd frontend
npm install
cd ..
echo ""

# 安装后端依赖
echo "📦 安装后端依赖..."
cd backend
npm install
cd ..
echo ""

# 检查环境变量
if [ ! -f .env ]; then
    echo "⚠️  未找到.env 文件，正在从.env.example 创建..."
    cp .env.example .env
    echo "✅ 已创建.env 文件，请编辑该文件配置你的 API 密钥"
    echo ""
fi

# 创建必要目录
echo "📁 创建必要目录..."
mkdir -p backend/data backend/uploads
echo ""

echo "=================================="
echo "✅ 安装完成！"
echo ""
echo "📝 下一步："
echo "1. 编辑 .env 文件，配置你的 OPENAI_API_KEY"
echo "2. 运行 'npm run dev' 启动开发服务器"
echo ""
echo "🌐 访问地址："
echo "   前端：http://localhost:3000"
echo "   后端：http://localhost:3001"
echo ""
