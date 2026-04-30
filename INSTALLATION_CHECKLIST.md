# ✅ 安装检查清单

## 📋 第一步：环境检查

### 系统要求
- [ ] Node.js 18+ 已安装
- [ ] npm 9+ 已安装
- [ ] Git 已安装
- [ ] 代码编辑器已安装（VS Code/其他）

### 验证命令
```bash
node -v          # 应该显示 v18.x.x 或更高
npm -v           # 应该显示 9.x.x 或更高
git --version    # 应该显示 git version x.x.x
```

## 📦 第二步：项目安装

### 选项 A：使用快速安装脚本（推荐）
- [ ] 运行 `./setup.sh`
- [ ] 等待依赖安装完成
- [ ] 检查是否有错误信息

### 选项 B：手动安装
- [ ] 运行 `npm install`（根目录）
- [ ] 运行 `cd frontend && npm install`
- [ ] 运行 `cd ../backend && npm install`
- [ ] 返回根目录 `cd ..`

## ⚙️ 第三步：环境配置

### 环境变量
- [ ] 复制 `.env.example` 到 `.env`
- [ ] 编辑 `.env` 文件
- [ ] 添加 `OPENAI_API_KEY=sk-你的密钥`
- [ ] 设置 `JWT_SECRET`（可选，已有默认值）
- [ ] 确认其他配置（可选）

### 检查清单
```bash
# 检查.env 文件是否存在
ls -la .env

# 检查必要配置
grep OPENAI_API_KEY .env
```

## 🗂️ 第四步：目录创建

### 必要目录
- [ ] 创建 `backend/data` 目录
- [ ] 创建 `backend/uploads` 目录
- [ ] 确保目录有写入权限

### 创建命令
```bash
mkdir -p backend/data backend/uploads
chmod 755 backend/data backend/uploads
```

## 🧪 第五步：启动测试

### 启动开发服务器
- [ ] 运行 `npm run dev`
- [ ] 等待前后端启动完成
- [ ] 检查控制台输出

### 预期输出
```
✅ 数据库初始化完成
🚀 服务器运行在 http://localhost:3001
📝 环境：development
```

## 🌐 第六步：访问验证

### 前端测试
- [ ] 打开浏览器访问 http://localhost:3000
- [ ] 检查页面是否正常显示
- [ ] 看到"AI 图片生成器"标题
- [ ] 看到导航栏（生成图片、历史记录）

### 后端测试
- [ ] 访问 http://localhost:3001/api/health
- [ ] 看到 JSON 响应：`{"status": "ok", ...}`

### API 测试（可选）
```bash
# 测试图片生成 API
curl -X POST http://localhost:3001/api/images/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"测试","size":"1024x1024","count":1}'
```

## 🔍 第七步：功能检查

### 前端功能
- [ ] 页面加载正常
- [ ] 输入框可以输入文字
- [ ] 下拉菜单可以选择
- [ ] 按钮可以点击
- [ ] 样式显示正常

### 后端功能
- [ ] 数据库文件创建成功
- [ ] API 端点可以访问
- [ ] 错误处理正常

## ⚠️ 常见问题排查

### 问题 1：端口被占用
**症状**: `EADDRINUSE: address already in use`

**解决方案**:
```bash
# 查看占用端口的进程
lsof -i :3000
lsof -i :3001

# 杀死进程或修改端口
# 编辑.env 文件，修改 PORT=3002
```

### 问题 2：依赖安装失败
**症状**: `npm ERR! code ENOENT`

**解决方案**:
```bash
# 清理缓存
npm cache clean --force

# 删除 node_modules
rm -rf node_modules frontend/node_modules backend/node_modules

# 重新安装
npm install
```

### 问题 3：API 密钥错误
**症状**: `Invalid API key`

**解决方案**:
- 检查 `.env` 文件中的 `OPENAI_API_KEY`
- 确保密钥格式正确（sk-开头）
- 检查 OpenAI 账户余额

### 问题 4：TypeScript 错误
**症状**: 编译错误

**解决方案**:
```bash
# 检查 TypeScript 版本
npx tsc -v

# 重新编译
npm run build
```

## 📊 安装完成确认

### 文件检查
运行以下命令确认文件已创建：
```bash
# 前端文件
ls frontend/src/components/ImageGenerator/
# 应该看到：ImageGenerator.tsx, PromptInput.tsx, OptionsPanel.tsx, ImagePreview.tsx

# 后端文件
ls backend/src/controllers/
# 应该看到：image.controller.ts, user.controller.ts

# 配置文件
ls *.md
# 应该看到：README.md, QUICKSTART.md, DEVELOPMENT_GUIDE.md 等
```

### 依赖检查
```bash
# 检查前端依赖
cd frontend && npm ls react tailwindcss @tanstack/react-query

# 检查后端依赖
cd backend && npm ls express better-sqlite3 jsonwebtoken
```

## 🎉 安装成功标志

如果以下所有项都打勾，说明安装成功：

- [ ] ✅ 所有依赖安装完成
- [ ] ✅ `.env` 文件配置完成
- [ ] ✅ 必要目录创建完成
- [ ] ✅ 开发服务器启动成功
- [ ] ✅ 前端页面访问成功（http://localhost:3000）
- [ ] ✅ 后端 API 访问成功（http://localhost:3001）
- [ ] ✅ 健康检查通过（/api/health 返回 ok）

## 📝 下一步行动

安装成功后，你可以：

1. **测试图片生成**
   - 在输入框输入描述
   - 点击"开始生成"
   - 查看生成的图片（需要有效的 API 密钥）

2. **查看文档**
   - 阅读 [QUICKSTART.md](./QUICKSTART.md)
   - 查看 [PROMPT_GUIDE.md](./PROMPT_GUIDE.md)
   - 了解 [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)

3. **开始开发**
   - 修改前端组件
   - 添加新的 API 端点
   - 优化用户体验

## 🆘 获取帮助

如果遇到问题无法解决：

1. 检查所有步骤是否都已完成
2. 查看控制台错误信息
3. 搜索错误信息
4. 查看项目文档
5. 检查 GitHub Issues

---

**祝你安装顺利！🚀**

如果所有检查项都通过，你已经准备好开始开发 AI 图片生成网站了！
