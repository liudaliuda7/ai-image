import { Router } from 'express'
import { userController } from '../controllers/user.controller.js'

export const userRoutes = Router()

/**
 * @route   POST /api/users/register
 * @desc    用户注册
 * @access  Public
 */
userRoutes.post('/register', (req, res, next) => 
  userController.register(req, res, next)
)

/**
 * @route   POST /api/users/login
 * @desc    用户登录
 * @access  Public
 */
userRoutes.post('/login', (req, res, next) => 
  userController.login(req, res, next)
)

/**
 * @route   GET /api/users/profile
 * @desc    获取用户信息
 * @access  Private
 */
userRoutes.get('/profile', (req, res, next) => 
  userController.getProfile(req, res, next)
)
