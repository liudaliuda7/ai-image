import axios from 'axios'
import { config } from '../config/index.js'

export interface GenerationOptions {
  size: string
  count: number
  style: string
  model?: string
}

export interface GeneratedImage {
  url: string
  prompt: string
  size: string
  model: string
}

export class ImageGenerationService {
  async generateWithDalle(prompt: string, options: GenerationOptions): Promise<GeneratedImage[]> {
    if (!config.openaiApiKey) {
      throw new Error('OpenAI API 密钥未配置')
    }

    try {
      const response = await axios.post(
        `${config.openaiBaseUrl}/v1/images/generations`,
        {
          model: options.model || 'dall-e-3',
          prompt,
          n: options.count,
          size: options.size,
          quality: 'standard',
        },
        {
          headers: {
            'Authorization': `Bearer ${config.openaiApiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 60000,
        }
      )

      return response.data.data.map((img: any) => ({
        url: img.url,
        prompt,
        size: options.size,
        model: options.model || 'dall-e-3',
      }))
    } catch (error: any) {
      console.error('DALL-E API 调用失败:', error.response?.data || error.message)
      throw new Error(`图片生成失败：${error.response?.data?.error?.message || error.message}`)
    }
  }

  async generateWithStableDiffusion(prompt: string, options: GenerationOptions): Promise<GeneratedImage[]> {
    if (!config.stableDiffusionApiKey) {
      throw new Error('Stable Diffusion API 密钥未配置')
    }

    try {
      const [width, height] = options.size.split('x').map(Number)
      
      const response = await axios.post(
        `${config.stableDiffusionApiUrl}/v1/text-to-image`,
        {
          text_prompts: [{ text: prompt }],
          cfg_scale: 7,
          height: height || 1024,
          width: width || 1024,
          samples: options.count,
          steps: 30,
          style_preset: options.style !== 'realistic' ? options.style : undefined,
        },
        {
          headers: {
            'Authorization': `Bearer ${config.stableDiffusionApiKey}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          timeout: 60000,
        }
      )

      return response.data.artifacts.map((artifact: any, index: number) => ({
        url: `data:image/png;base64,${artifact.base64}`,
        prompt,
        size: options.size,
        model: 'stable-diffusion',
      }))
    } catch (error: any) {
      console.error('Stable Diffusion API 调用失败:', error.response?.data || error.message)
      throw new Error(`图片生成失败：${error.message}`)
    }
  }

  async generate(prompt: string, options: GenerationOptions): Promise<GeneratedImage[]> {
    const model = options.model || 'dall-e-3'
    
    if (model === 'stable-diffusion') {
      return this.generateWithStableDiffusion(prompt, options)
    }
    
    return this.generateWithDalle(prompt, options)
  }
}

export const imageGenerationService = new ImageGenerationService()
