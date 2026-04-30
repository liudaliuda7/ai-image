import { useState } from 'react'
import { Sparkles, Download, Share2, Heart } from 'lucide-react'
import { PromptInput } from './PromptInput'
import { OptionsPanel } from './OptionsPanel'
import { ImagePreview } from './ImagePreview'

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [options, setOptions] = useState({
    size: '1024x1024',
    count: 1,
    style: 'realistic',
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [images, setImages] = useState<string[]>([])

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    try {
      // TODO: 调用后端 API
      console.log('生成图片:', { prompt, options })
      
      // 模拟生成
      await new Promise(resolve => setTimeout(resolve, 2000))
      setImages([
        'https://via.placeholder.com/1024x1024/0ea5e9/ffffff?text=AI+Generated+Image',
      ])
    } catch (error) {
      console.error('生成失败:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* 左侧：输入和控制面板 */}
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">图片描述</h2>
          <PromptInput value={prompt} onChange={setPrompt} />
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">生成设置</h2>
          <OptionsPanel options={options} onChange={setOptions} />
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full btn-primary py-4 text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-6 h-6" />
          <span>{isGenerating ? '生成中...' : '开始生成'}</span>
        </button>
      </div>

      {/* 右侧：预览区域 */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">生成结果</h2>
        <ImagePreview images={images} isGenerating={isGenerating} />
      </div>
    </div>
  )
}
