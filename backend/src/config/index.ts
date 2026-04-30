export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  stableDiffusionApiKey: process.env.STABLE_DIFFUSION_API_KEY || '',
  stableDiffusionApiUrl: process.env.STABLE_DIFFUSION_API_URL || 'https://api.stability.ai',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  databaseUrl: process.env.DATABASE_URL || 'sqlite:./data/database.sqlite',
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'),
  dailyLimit: parseInt(process.env.DAILY_LIMIT || '10'),
  maxImagesPerUser: parseInt(process.env.MAX_IMAGES_PER_USER || '100'),
}
