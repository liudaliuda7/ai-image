import { Request, Response } from 'express'
import { imageGenerationService } from '../services/imageGeneration.service.js'
import { getDatabase } from '../models/database.js'
import { AppError } from '../middleware/errorHandler.js'

interface GenerateImageRequest {
  prompt: string
  size?: string
  count?: number
  style?: string
  model?: string
}

export class ImageController {
  async generate(req: Request, res: Response, next: Function) {
    try {
      const { prompt, size = '1024x1024', count = 1, style = 'realistic', model = 'dall-e-3' } = req.body as GenerateImageRequest

      if (!prompt || prompt.trim().length === 0) {
        throw new AppError('提示词不能为空', 400)
      }

      if (prompt.length > 4000) {
        throw new AppError('提示词过长，最大长度为 4000 字符', 400)
      }

      // 生成图片
      const images = await imageGenerationService.generate(prompt, {
        size,
        count,
        style,
        model,
      })

      // 保存到数据库
      const db = getDatabase()
      const stmt = db.prepare(`
        INSERT INTO images (prompt, image_url, size, style, model)
        VALUES (?, ?, ?, ?, ?)
      `)

      const imageRecords = images.map(img => {
        const result = stmt.run(img.prompt, img.url, img.size, img.style, img.model)
        return {
          id: result.lastInsertRowid as number,
          ...img,
          created_at: new Date().toISOString(),
        }
      })

      res.json({
        success: true,
        data: imageRecords,
      })
    } catch (error: any) {
      next(error)
    }
  }

  async getHistory(req: Request, res: Response, next: Function) {
    try {
      const { page = 1, limit = 20, favorite } = req.query
      const db = getDatabase()

      let query = 'SELECT * FROM images'
      const params: any[] = []

      if (favorite !== undefined) {
        query += ' WHERE is_favorite = ?'
        params.push(favorite === 'true' ? 1 : 0)
      }

      query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
      params.push(parseInt(limit as string), (parseInt(page as string) - 1) * parseInt(limit as string))

      const images = db.prepare(query).all(...params)
      const total = db.prepare('SELECT COUNT(*) as count FROM images').get() as { count: number }

      res.json({
        success: true,
        data: images,
        pagination: {
          page: parseInt(page as string),
          limit: parseInt(limit as string),
          total: total.count,
        },
      })
    } catch (error: any) {
      next(error)
    }
  }

  async toggleFavorite(req: Request, res: Response, next: Function) {
    try {
      const { id } = req.params
      const db = getDatabase()

      const image = db.prepare('SELECT * FROM images WHERE id = ?').get(id)
      if (!image) {
        throw new AppError('图片不存在', 404)
      }

      db.prepare('UPDATE images SET is_favorite = NOT is_favorite WHERE id = ?').run(id)

      res.json({
        success: true,
        message: '操作成功',
      })
    } catch (error: any) {
      next(error)
    }
  }

  async delete(req: Request, res: Response, next: Function) {
    try {
      const { id } = req.params
      const db = getDatabase()

      const result = db.prepare('DELETE FROM images WHERE id = ?').run(id)
      
      if (result.changes === 0) {
        throw new AppError('图片不存在', 404)
      }

      res.json({
        success: true,
        message: '删除成功',
      })
    } catch (error: any) {
      next(error)
    }
  }
}

export const imageController = new ImageController()
