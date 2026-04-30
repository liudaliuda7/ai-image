import { useState } from 'react'
import { Image, Video, Users, Sparkles, Upload, Wand2, Settings, Layers, ArrowRight } from 'lucide-react'

interface Tab {
  id: string
  label: string
  icon: React.ReactNode
}

interface StyleModel {
  id: string
  name: string
  image: string
}

export function CreationArea() {
  const [activeTab, setActiveTab] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState('sdxl')
  const [selectedRatio, setSelectedRatio] = useState('1:1')
  const [isGenerating, setIsGenerating] = useState(false)

  const tabs: Tab[] = [
    { id: 'image', label: '图片生成', icon: <Image className="w-4 h-4" /> },
    { id: 'video', label: '视频生成', icon: <Video className="w-4 h-4" /> },
    { id: 'digital', label: '数字人', icon: <Users className="w-4 h-4" /> },
    { id: 'motion', label: '动作模仿', icon: <Sparkles className="w-4 h-4" /> },
  ]

  const styleModels: StyleModel[] = [
    { id: 'realistic', name: '写实风格', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=realistic%20photography%20style%20preview%20thumbnail&image_size=square' },
    { id: 'anime', name: '动漫风格', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20manga%20art%20style%20preview%20thumbnail&image_size=square' },
    { id: 'digital', name: '数字艺术', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=digital%20art%20illustration%20style%20preview%20thumbnail&image_size=square' },
    { id: '3d', name: '3D渲染', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20render%20cinematic%20style%20preview%20thumbnail&image_size=square' },
  ]

  const models = [
    { id: 'sdxl', name: 'SDXL 1.0' },
    { id: 'sd3', name: 'SD 3.0' },
    { id: 'flux', name: 'Flux.1' },
    { id: 'sd21', name: 'SD 2.1' },
  ]

  const ratios = [
    { id: '1:1', label: '1:1', width: 1024, height: 1024 },
    { id: '3:4', label: '3:4', width: 768, height: 1024 },
    { id: '4:3', label: '4:3', width: 1024, height: 768 },
    { id: '9:16', label: '9:16', width: 576, height: 1024 },
    { id: '16:9', label: '16:9', width: 1024, height: 576 },
  ]

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">图片创作</h1>
        <p className="text-gray-500 flex items-center justify-center space-x-2">
          <Sparkles className="w-4 h-4 text-primary-500" />
          <span>输入描述词，AI 为你生成精美图片</span>
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="border-b border-gray-100 px-6">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all border-b-2 ${activeTab === tab.id ? 'text-primary-600 border-primary-600' : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-200'}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          <div className="relative mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <Wand2 className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium text-gray-700">输入描述词</span>
            </div>
            <div className="flex space-x-3">
              <div className="flex-1 relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="描述你想要生成的图片，例如：一只可爱的橘猫坐在樱花树下，阳光透过花瓣洒下来，写实风格，4K 高清..."
                  className="w-full min-h-28 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                  rows={3}
                />
                <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                  <span className="text-xs text-gray-400">{prompt.length}/1000</span>
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <button className="w-20 h-20 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-all">
                  <Upload className="w-6 h-6 mb-1" />
                  <span className="text-xs">上传图片</span>
                </button>
                <button className="w-20 h-10 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:border-primary-400 hover:text-primary-500 transition-all">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-primary-500" />
                <span className="text-sm font-medium text-gray-700">风格模型</span>
              </div>
              <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                查看全部
              </button>
            </div>
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {styleModels.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(selectedStyle === style.id ? null : style.id)}
                  className={`flex-shrink-0 group`}
                >
                  <div className={`w-20 h-20 rounded-xl overflow-hidden mb-2 border-2 transition-all ${selectedStyle === style.id ? 'border-primary-500 shadow-lg shadow-primary-100' : 'border-transparent group-hover:border-gray-300'}`}>
                    <img
                      src={style.image}
                      alt={style.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className={`text-xs text-center block ${selectedStyle === style.id ? 'text-primary-600 font-medium' : 'text-gray-600'}`}>
                    {style.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">模型：</span>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {models.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">比例：</span>
                <div className="flex items-center space-x-1 bg-gray-50 p-1 rounded-lg">
                  {ratios.map((ratio) => (
                    <button
                      key={ratio.id}
                      onClick={() => setSelectedRatio(ratio.id)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${selectedRatio === ratio.id ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                      {ratio.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className={`flex items-center space-x-2 px-8 py-3 rounded-xl text-sm font-medium transition-all ${isGenerating || !prompt.trim() ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg shadow-primary-200'}`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? '生成中...' : '开始生成'}</span>
              {!isGenerating && prompt.trim() && (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
