import { Router } from 'express'
import { imageController } from '../controllers/image.controller.js'

export const imageRoutes = Router()

/**
 * @route   POST /api/images/generate
 * @desc    生成 AI 图片
 * @access  Public
 */
imageRoutes.post('/generate', (req, res, next) => 
  imageController.generate(req, res, next)
)

/**
 * @route   GET /api/images/history
 * @desc    获取图片历史
 * @access  Public
 */
imageRoutes.get('/history', (req, res, next) => 
  imageController.getHistory(req, res, next)
)

/**
 * @route   PUT /api/images/:id/favorite
 * @desc    切换收藏状态
 * @access  Public
 */
imageRoutes.put('/:id/favorite', (req, res, next) => 
  imageController.toggleFavorite(req, res, next)
)

/**
 * @route   DELETE /api/images/:id
 * @desc    删除图片
 * @access  Public
 */
imageRoutes.delete('/:id', (req, res, next) => 
  imageController.delete(req, res, next)
)
