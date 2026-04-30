import { Request, Response } from 'express'
import { getDatabase } from '../models/database.js'
import { AppError } from '../middleware/errorHandler.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from '../config/index.js'

interface RegisterRequest {
  email: string
  password: string
}

interface LoginRequest {
  email: string
  password: string
}

export class UserController {
  async register(req: Request, res: Response, next: Function) {
    try {
      const { email, password } = req.body as RegisterRequest

      if (!email || !password) {
        throw new AppError('邮箱和密码不能为空', 400)
      }

      if (password.length < 6) {
        throw new AppError('密码长度至少为 6 位', 400)
      }

      const db = getDatabase()
      
      // 检查邮箱是否已存在
      const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email)
      if (existingUser) {
        throw new AppError('该邮箱已被注册', 409)
      }

      // 哈希密码
      const passwordHash = await bcrypt.hash(password, 10)

      // 创建用户
      const result = db.prepare(`
        INSERT INTO users (email, password_hash)
        VALUES (?, ?)
      `).run(email, passwordHash)

      // 生成 JWT
      const token = jwt.sign(
        { userId: result.lastInsertRowid, email },
        config.jwtSecret,
        { expiresIn: config.jwtExpiresIn }
      )

      res.status(201).json({
        success: true,
        data: {
          id: result.lastInsertRowid,
          email,
          token,
        },
      })
    } catch (error: any) {
      next(error)
    }
  }

  async login(req: Request, res: Response, next: Function) {
    try {
      const { email, password } = req.body as LoginRequest

      if (!email || !password) {
        throw new AppError('邮箱和密码不能为空', 400)
      }

      const db = getDatabase()
      const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email)

      if (!user) {
        throw new AppError('用户不存在', 401)
      }

      // 验证密码
      const isValid = await bcrypt.compare(password, user.password_hash)
      if (!isValid) {
        throw new AppError('密码错误', 401)
      }

      // 生成 JWT
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        config.jwtSecret,
        { expiresIn: config.jwtExpiresIn }
      )

      res.json({
        success: true,
        data: {
          id: user.id,
          email: user.email,
          token,
        },
      })
    } catch (error: any) {
      next(error)
    }
  }

  async getProfile(req: Request, res: Response, next: Function) {
    try {
      const userId = (req as any).user?.userId
      
      if (!userId) {
        throw new AppError('未授权访问', 401)
      }

      const db = getDatabase()
      const user: any = db.prepare('SELECT id, email, credits, created_at FROM users WHERE id = ?').get(userId)

      if (!user) {
        throw new AppError('用户不存在', 404)
      }

      // 获取使用统计
      const stats = db.prepare(`
        SELECT 
          COUNT(*) as total_images,
          SUM(CASE WHEN is_favorite = 1 THEN 1 ELSE 0 END) as favorite_count
        FROM images WHERE user_id = ?
      `).get(userId) as { total_images: number, favorite_count: number }

      res.json({
        success: true,
        data: {
          ...user,
          stats,
        },
      })
    } catch (error: any) {
      next(error)
    }
  }
}

export const userController = new UserController()
