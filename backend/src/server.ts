import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { config } from './config/index.js'
import { imageRoutes } from './routes/image.routes.js'
import { userRoutes } from './routes/user.routes.js'
import { errorHandler } from './middleware/errorHandler.js'
import { initDatabase } from './models/database.js'

dotenv.config()

const app = express()
const PORT = config.port

// 中间件
app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 静态文件服务
app.use('/uploads', express.static(config.uploadDir))

// 路由
app.use('/api/images', imageRoutes)
app.use('/api/users', userRoutes)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 错误处理
app.use(errorHandler)

// 初始化数据库并启动服务器
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 服务器运行在 http://localhost:${PORT}`)
    console.log(`📝 环境：${config.nodeEnv}`)
  })
}).catch(err => {
  console.error('数据库初始化失败:', err)
  process.exit(1)
})

export default app
