# AI 图片生成网站 - 项目结构

## 📁 完整目录结构

```
ai-image/
├── 📂 frontend/                          # 前端项目
│   ├── 📂 src/
│   │   ├── 📂 components/               # React 组件
│   │   │   ├── 📂 Header/
│   │   │   │   └── Header.tsx           # 顶部导航栏
│   │   │   ├── 📂 ImageGenerator/       # 图片生成器组件
│   │   │   │   ├── ImageGenerator.tsx   # 主组件
│   │   │   │   ├── PromptInput.tsx      # 提示词输入
│   │   │   │   ├── OptionsPanel.tsx     # 参数设置面板
│   │   │   │   └── ImagePreview.tsx     # 图片预览
│   │   │   └── 📂 ImageCard/            # 图片卡片组件（待实现）
│   │   ├── 📂 pages/                    # 页面组件
│   │   │   ├── HomePage.tsx             # 首页
│   │   │   └── HistoryPage.tsx          # 历史记录页
│   │   ├── 📂 hooks/                    # 自定义 Hooks
│   │   ├── 📂 services/                 # API 服务
│   │   ├── 📂 types/                    # TypeScript 类型定义
│   │   ├── 📂 utils/                    # 工具函数
│   │   ├── 📂 store/                    # 状态管理
│   │   ├── App.tsx                      # 应用根组件
│   │   ├── main.tsx                     # 入口文件
│   │   └── index.css                    # 全局样式
│   ├── 📂 public/                       # 静态资源
│   ├── index.html                       # HTML 模板
│   ├── package.json                     # 前端依赖配置
│   ├── vite.config.ts                   # Vite 配置
│   ├── tsconfig.json                    # TypeScript 配置
│   ├── tsconfig.app.json                # 应用 TS 配置
│   ├── tsconfig.node.json               # Node TS 配置
│   ├── tailwind.config.js               # Tailwind 配置
│   └── postcss.config.js                # PostCSS 配置
│
├── 📂 backend/                          # 后端项目
│   ├── 📂 src/
│   │   ├── 📂 controllers/              # 控制器
│   │   │   ├── image.controller.ts      # 图片控制器
│   │   │   └── user.controller.ts       # 用户控制器
│   │   ├── 📂 services/                 # 业务服务
│   │   │   └── imageGeneration.service.ts  # 图片生成服务
│   │   ├── 📂 models/                   # 数据模型
│   │   │   └── database.ts              # 数据库配置
│   │   ├── 📂 routes/                   # 路由
│   │   │   ├── image.routes.ts          # 图片路由
│   │   │   └── user.routes.ts           # 用户路由
│   │   ├── 📂 middleware/               # 中间件
│   │   │   └── errorHandler.ts          # 错误处理
│   │   ├── 📂 config/                   # 配置
│   │   │   └── index.ts                 # 配置导出
│   │   ├── 📂 utils/                    # 工具函数
│   │   └── server.ts                    # 服务器入口
│   ├── 📂 data/                         # 数据库文件（运行时创建）
│   ├── 📂 uploads/                      # 上传文件（运行时创建）
│   ├── package.json                     # 后端依赖配置
│   └── tsconfig.json                    # TypeScript 配置
│
├── 📂 .trae/                            # Trae IDE 配置
│   └── 📂 skills/
│       └── 📂 ai-image-generator/
│           └── SKILL.md                 # AI 技能定义
│
├── .env.example                         # 环境变量模板
├── .gitignore                           # Git 忽略文件
├── package.json                         # 根项目配置
├── setup.sh                             # 快速启动脚本
├── README.md                            # 项目说明
├── DEVELOPMENT_GUIDE.md                 # 开发指南
├── PROMPT_GUIDE.md                      # Prompt 编写指南
└── STEP1_COMPLETE.md                    # 第一步完成总结
```

## 📊 文件统计

### 前端文件
- **组件文件**: 6 个 (.tsx)
- **配置文件**: 7 个 (JSON/JS/TS)
- **样式文件**: 1 个 (.css)
- **HTML 文件**: 1 个

### 后端文件
- **控制器**: 2 个 (.ts)
- **服务**: 1 个 (.ts)
- **路由**: 2 个 (.ts)
- **中间件**: 1 个 (.ts)
- **模型**: 1 个 (.ts)
- **配置**: 1 个 (.ts)

### 文档文件
- **说明文档**: 5 个 (.md)
- **配置文档**: 2 个 (.sh, .example)

## 🔗 模块依赖关系

### 前端依赖流
```
main.tsx
  ↓
App.tsx
  ↓
HomePage.tsx
  ↓
ImageGenerator.tsx
  ├─→ PromptInput.tsx
  ├─→ OptionsPanel.tsx
  └─→ ImagePreview.tsx
```

### 后端依赖流
```
server.ts
  ├─→ config/index.ts
  ├─→ routes/image.routes.ts
  │     └─→ controllers/image.controller.ts
  │           └─→ services/imageGeneration.service.ts
  ├─→ routes/user.routes.ts
  │     └─→ controllers/user.controller.ts
  └─→ models/database.ts
```

## 🎯 核心文件说明

### 前端核心文件

| 文件 | 说明 | 行数 |
|------|------|------|
| `App.tsx` | 应用根组件，配置路由 | ~15 行 |
| `ImageGenerator.tsx` | 图片生成主组件 | ~65 行 |
| `PromptInput.tsx` | 提示词输入组件 | ~20 行 |
| `OptionsPanel.tsx` | 参数设置面板 | ~80 行 |
| `ImagePreview.tsx` | 图片预览组件 | ~60 行 |

### 后端核心文件

| 文件 | 说明 | 行数 |
|------|------|------|
| `server.ts` | Express 服务器入口 | ~45 行 |
| `imageGeneration.service.ts` | AI 图片生成服务 | ~95 行 |
| `image.controller.ts` | 图片业务逻辑 | ~120 行 |
| `user.controller.ts` | 用户业务逻辑 | ~130 行 |
| `database.ts` | 数据库初始化 | ~70 行 |

## 📦 依赖包说明

### 前端主要依赖
- **react** ^18.3.1 - UI 框架
- **@tanstack/react-query** ^5.56.2 - 数据获取
- **zustand** ^4.5.5 - 状态管理
- **react-router-dom** ^6.26.0 - 路由
- **axios** ^1.7.7 - HTTP 客户端
- **tailwindcss** ^3.4.10 - CSS 框架
- **lucide-react** ^0.441.0 - 图标库

### 后端主要依赖
- **express** ^4.19.2 - Web 框架
- **better-sqlite3** ^11.3.0 - 数据库
- **axios** ^1.7.7 - HTTP 客户端
- **jsonwebtoken** ^9.0.2 - JWT 认证
- **bcryptjs** ^2.4.3 - 密码加密
- **sharp** ^0.33.5 - 图片处理
- **helmet** ^7.1.0 - 安全中间件

## 🚀 启动流程

1. **运行安装脚本**
   ```bash
   ./setup.sh
   ```

2. **配置环境变量**
   ```bash
   cp .env.example .env
   # 编辑.env 文件，添加 API 密钥
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **访问应用**
   - 前端：http://localhost:3000
   - 后端：http://localhost:3001

## 📝 下一步开发建议

1. ✅ **已完成**：基础架构搭建
2. 🔄 **进行中**：依赖安装和测试
3. ⏳ **待开发**：
   - 完善用户认证系统
   - 实现图片上传功能
   - 添加图片编辑功能
   - 优化移动端体验
   - 添加单元测试
   - 部署到生产环境

这个结构清晰、模块化设计的项目已经准备就绪，可以开始开发了！