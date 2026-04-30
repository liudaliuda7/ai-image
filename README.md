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

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 9+
- Git

### ⚡ 快速启动（推荐）

```bash
# 1. 运行安装脚本
./setup.sh

# 2. 配置环境变量
cp .env.example .env
# 编辑.env 文件，添加你的 OPENAI_API_KEY

# 3. 启动开发服务器
npm run dev
```

### 📋 详细安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd ai-image
```

2. **安装依赖**
```bash
# 方式一：使用安装脚本（推荐）
./setup.sh

# 方式二：手动安装
npm install
cd frontend && npm install
cd ../backend && npm install
```

3. **配置环境变量**
```bash
cp .env.example .env
```

编辑 `.env` 文件：
```env
OPENAI_API_KEY=sk-your-api-key-here
JWT_SECRET=your-secret-key
```

4. **启动开发服务器**
```bash
# 同时启动前后端
npm run dev

# 或分别启动
# 终端 1: cd backend && npm run dev
# 终端 2: cd frontend && npm run dev
```

5. **访问应用**
- 前端：http://localhost:3000
- 后端：http://localhost:3001

## API密钥配置

项目需要配置以下API密钥：

1. **OpenAI API密钥**（用于DALL-E图片生成）
2. **可选的其他AI服务API密钥**

在`.env`文件中配置：
```env
OPENAI_API_KEY=your_openai_api_key_here
STABLE_DIFFUSION_API_KEY=your_sd_api_key_here
```

## 📚 文档导航

- **[QUICKSTART.md](./QUICKSTART.md)** - 快速开始指南
- **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - 详细开发指南
- **[PROMPT_GUIDE.md](./PROMPT_GUIDE.md)** - AI Prompt 编写指南
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - 项目结构说明
- **[STEP1_COMPLETE.md](./STEP1_COMPLETE.md)** - 第一步完成总结

## 🗺️ 开发路线图

### ✅ 第一阶段：基础架构（已完成）
- [x] 项目初始化
- [x] 前后端框架搭建
- [x] 基础组件开发
- [x] 数据库设计

### 🔄 第二阶段：核心功能（进行中）
- [ ] AI API 深度集成
- [ ] 用户认证系统
- [ ] 图片管理功能
- [ ] 错误处理优化

### ⏳ 第三阶段：功能完善
- [ ] 图片变体生成
- [ ] 风格模板系统
- [ ] 移动端优化
- [ ] 性能优化

### ⏳ 第四阶段：测试部署
- [ ] 单元测试
- [ ] 集成测试
- [ ] 生产部署
- [ ] 监控系统

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交代码变更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

MIT License

## 🙏 致谢

感谢以下开源项目：
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Express](https://expressjs.com/)
- [OpenAI](https://openai.com/)
- [Tailwind CSS](https://tailwindcss.com/)