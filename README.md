# AI图片生成网站

一个基于现代Web技术的AI图片生成平台，支持多种AI模型，提供直观的用户界面和丰富的图片生成功能。

## 功能特性

### 核心功能
- 🎨 文字描述生成高质量图片
- ⚡ 支持多种AI模型（DALL-E、Stable Diffusion等）
- 🖼️ 自定义图片尺寸和风格参数
- 💾 历史记录保存和图片管理
- 📱 响应式设计，支持移动端

### 高级功能
- 🔄 图片变体生成
- 🎭 风格模板选择
- 🔍 图片搜索和分类
- 📊 使用统计和分析

## 技术栈

### 前端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **状态管理**: React Query + Zustand
- **路由**: React Router
- **UI组件**: Headless UI + Lucide Icons

### 后端
- **运行时**: Node.js + Express
- **数据库**: SQLite（开发）/ PostgreSQL（生产）
- **缓存**: Redis
- **文件存储**: 本地文件系统 / 云存储
- **认证**: JWT

### AI集成
- **主要API**: OpenAI DALL-E 3
- **备选API**: Stable Diffusion API
- **图片处理**: Sharp.js

## 项目结构

```
ai-image/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── components/      # 可复用组件
│   │   ├── pages/          # 页面组件
│   │   ├── hooks/          # 自定义Hooks
│   │   ├── services/       # API服务
│   │   ├── types/          # TypeScript类型定义
│   │   └── utils/          # 工具函数
│   ├── public/             # 静态资源
│   └── package.json
├── backend/                 # 后端项目
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── services/       # 业务逻辑
│   │   ├── models/         # 数据模型
│   │   ├── routes/         # 路由定义
│   │   ├── middleware/     # 中间件
│   │   └── utils/          # 工具函数
│   ├── config/             # 配置文件
│   └── package.json
├── docs/                   # 项目文档
└── README.md
```

## 开发计划

### 第一阶段：基础架构搭建（1-2周）
1. 项目初始化和技术选型
2. 前后端基础框架搭建
3. 开发环境配置
4. 基础组件库建设

### 第二阶段：核心功能开发（2-3周）
1. AI API集成和测试
2. 图片生成界面开发
3. 图片处理和展示功能
4. 基础用户系统

### 第三阶段：功能完善（1-2周）
1. 历史记录管理
2. 图片下载和分享
3. 响应式设计优化
4. 性能优化

### 第四阶段：测试和部署（1周）
1. 单元测试和集成测试
2. 生产环境部署
3. 监控和日志系统

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn
- Git

### 安装和运行

1. 克隆项目
```bash
git clone <repository-url>
cd ai-image
```

2. 安装依赖
```bash
# 前端
cd frontend
npm install

# 后端
cd ../backend
npm install
```

3. 环境配置
```bash
# 复制环境变量文件
cp .env.example .env
# 编辑.env文件，配置API密钥等
```

4. 启动开发服务器
```bash
# 启动后端（端口3001）
cd backend
npm run dev

# 启动前端（端口3000）
cd ../frontend
npm run dev
```

## API密钥配置

项目需要配置以下API密钥：

1. **OpenAI API密钥**（用于DALL-E图片生成）
2. **可选的其他AI服务API密钥**

在`.env`文件中配置：
```env
OPENAI_API_KEY=your_openai_api_key_here
STABLE_DIFFUSION_API_KEY=your_sd_api_key_here
```

## 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交代码变更
4. 创建Pull Request

## 许可证

MIT License