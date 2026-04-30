import { useState } from 'react'
import { CreationCard } from '../components/Creation/CreationCard'
import { RecommendSection } from '../components/Recommend/RecommendSection'
import { Layout } from '../components/Layout/Layout'

// 副标题装饰图标
const subtitleIcons = [
  { color: 'text-blue-500', label: '🎨' },
  { color: 'text-green-500', label: '📷' },
  { color: 'text-purple-500', label: '🎭' },
  { color: 'text-pink-500', label: '🌟' },
  { color: 'text-yellow-500', label: '✨' },
  { color: 'text-red-500', label: '🎪' },
  { color: 'text-orange-500', label: '🏮' },
  { color: 'text-cyan-500', label: '💫' },
]

export default function HomePage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])

  const handleGenerate = async (prompt: string, options: any) => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    console.log('生成图片:', { prompt, options })

    try {
      // TODO: 调用后端 API
      // 模拟生成
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // 模拟生成图片
      setGeneratedImages([
        'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' + encodeURIComponent(prompt) + '&image_size=square',
      ])
    } catch (error) {
      console.error('生成失败:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <Layout>
      <div className="min-h-full">
        {/* 标题区域 */}
        <div className="text-center py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            图片创作
          </h1>
          
          {/* 副标题带装饰 */}
          <div className="flex items-center justify-center space-x-3">
            {subtitleIcons.map((icon, index) => (
              <span 
                key={index} 
                className={`text-lg ${icon.color}`}
              >
                {icon.label}
              </span>
            ))}
            <span className="text-gray-600 font-medium ml-2">
              百变风格 超多模型供你选择
            </span>
          </div>
        </div>

        {/* 创作卡片 */}
        <div className="mb-8">
          <CreationCard 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </div>

        {/* 生成结果展示 */}
        {generatedImages.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              生成结果
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {generatedImages.map((img, index) => (
                <div 
                  key={index} 
                  className="relative aspect-square rounded-xl overflow-hidden shadow-lg group"
                >
                  <img
                    src={img}
                    alt={`生成图片 ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 推荐区域 */}
        <RecommendSection 
          title="来试试一键做同款"
          showViewMore={true}
        />
      </div>
    </Layout>
  )
}
