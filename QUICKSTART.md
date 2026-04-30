# 🚀 快速开始指南

## 前置要求

在开始之前，请确保你的系统已安装：

- ✅ **Node.js** 18.0 或更高版本
- ✅ **npm** 9.0 或更高版本
- ✅ **Git**（用于版本控制）

### 检查安装

```bash
node -v
npm -v
git --version
```

## 方法一：使用快速启动脚本（推荐）

### 1. 运行安装脚本

```bash
./setup.sh
```

脚本会自动：
- 安装所有依赖
- 创建必要的目录
- 检查环境变量配置

### 2. 配置 API 密钥

编辑 `.env` 文件：

```bash
# OpenAI API 密钥（必需）
OPENAI_API_KEY=sk-your-actual-api-key-here

# 可选：Stable Diffusion API
STABLE_DIFFUSION_API_KEY=your-sd-api-key
STABLE_DIFFUSION_API_URL=https://api.stability.ai
```

### 3. 启动开发服务器

```bash
npm run dev
```

## 方法二：手动安装

### 1. 安装根目录依赖

```bash
npm install
```

### 2. 安装前端依赖

```bash
cd frontend
npm install
cd ..
```

### 3. 安装后端依赖

```bash
cd backend
npm install
cd ..
```

### 4. 创建环境变量文件

```bash
cp .env.example .env
```

### 5. 编辑.env 文件

```bash
# 使用你喜欢的编辑器
nano .env
# 或
code .env
# 或
vim .env
```

填入你的配置：

```env
# OpenAI API 配置
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_ORG_ID=org-xxxxxxxxxxxxxxxxxxxxxxxx

# 服务器配置
PORT=3001
NODE_ENV=development

# JWT 配置
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# 数据库配置
DATABASE_URL=sqlite:./backend/data/database.sqlite

# 文件存储
UPLOAD_DIR=./backend/uploads
MAX_FILE_SIZE=10485760

# 使用限制
DAILY_LIMIT=10
MAX_IMAGES_PER_USER=100
```

### 6. 创建必要目录

```bash
mkdir -p backend/data backend/uploads
```

### 7. 启动服务器

**方式一：同时启动前后端**
```bash
npm run dev
```

**方式二：分别启动**

终端 1 - 启动后端：
```bash
cd backend
npm run dev
```

终端 2 - 启动前端：
```bash
cd frontend
npm run dev
```

## 🌐 访问应用

启动成功后，打开浏览器访问：

- **前端界面**: http://localhost:3000
- **后端 API**: http://localhost:3001
- **API 健康检查**: http://localhost:3001/api/health

你应该能看到：
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🧪 测试 API

### 使用 curl 测试

```bash
# 生成图片
curl -X POST http://localhost:3001/api/images/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "一只可爱的猫咪在阳光下",
    "size": "1024x1024",
    "count": 1,
    "style": "realistic"
  }'

# 获取历史记录
curl http://localhost:3001/api/images/history

# 用户注册
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 使用 Postman 或 Insomnia

导入以下配置：
- Base URL: `http://localhost:3001/api`
- Content-Type: `application/json`

## 📝 常见问题

### 1. 端口被占用

**错误信息**: `EADDRINUSE: address already in use`

**解决方案**: 修改端口
```bash
# 编辑.env 文件
PORT=3002  # 改为其他端口
```

### 2. OpenAI API 密钥错误

**错误信息**: `Invalid API key`

**解决方案**:
- 检查 API 密钥是否正确
- 确保账户有余额
- 检查 API 密钥权限

### 3. 依赖安装失败

**错误信息**: `npm ERR! code ENOENT`

**解决方案**:
```bash
# 清理 npm 缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules frontend/node_modules backend/node_modules

# 重新安装
npm install
cd frontend && npm install
cd ../backend && npm install
```

### 4. TypeScript 编译错误

**解决方案**:
```bash
# 检查 TypeScript 版本
npx tsc -v

# 重新编译
npm run build
```

### 5. 数据库文件不存在

**解决方案**:
```bash
# 创建数据目录
mkdir -p backend/data

# 确保有写入权限
chmod 755 backend/data
```

## 🔧 开发命令

```bash
# 开发模式
npm run dev              # 同时启动前后端
npm run dev:frontend     # 只启动前端
npm run dev:backend      # 只启动后端

# 构建生产版本
npm run build            # 构建全部
npm run build:frontend   # 只构建前端
npm run build:backend    # 只构建后端

# 代码检查
npm run lint             # 检查全部
npm run lint:frontend    # 只检查前端
npm run lint:backend     # 只检查后端

# 运行测试
npm run test             # 运行全部测试
npm run test:frontend    # 只运行前端测试
npm run test:backend     # 只运行后端测试
```

## 📚 下一步

完成安装后，你可以：

1. **浏览前端界面** - 访问 http://localhost:3000
2. **测试图片生成** - 输入描述并生成 AI 图片
3. **查看 API 文档** - 阅读 [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)
4. **学习 Prompt 技巧** - 查看 [PROMPT_GUIDE.md](./PROMPT_GUIDE.md)
5. **了解项目结构** - 查看 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

## 💡 提示

- 首次运行时，数据库会自动创建
- 生成的图片会保存在 `backend/uploads` 目录
- 查看控制台日志了解详细运行信息
- 使用 `Ctrl+C` 停止开发服务器

## 🆘 获取帮助

如果遇到问题：

1. 查看控制台错误信息
2. 检查 `.env` 配置是否正确
3. 确保所有依赖已正确安装
4. 查看 [STEP1_COMPLETE.md](./STEP1_COMPLETE.md) 了解已完成的功能

祝你开发顺利！🎉