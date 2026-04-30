import { useState } from 'react'
import { 
  Image as ImageIcon, 
  Settings, 
  ChevronDown, 
  Plus,
  Send,
  Sparkles
} from 'lucide-react'

interface CreationCardProps {
  onGenerate?: (prompt: string, options: any) => void
  isGenerating?: boolean
}

const tabs = [
  { id: 'image', label: '图片生成', active: true },
  { id: 'video', label: '视频生成', active: false },
  { id: 'avatar', label: '数字人', active: false },
  { id: 'motion', label: '动作模仿', active: false },
]

const models = [
  { id: 'smart-v2', label: '智能图片 V2', default: true },
  { id: 'realistic', label: '写实风格' },
  { id: 'anime', label: '动漫风格' },
  { id: 'digital', label: '数字艺术' },
]

const ratios = [
  { id: '1:1', label: '1:1 方形', default: true },
  { id: '16:9', label: '16:9 横版' },
  { id: '9:16', label: '9:16 竖版' },
]

export function CreationCard({ onGenerate, isGenerating = false }: CreationCardProps) {
  const [activeTab, setActiveTab] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState('smart-v2')
  const [selectedRatio, setSelectedRatio] = useState('1:1')
  const [showModelDropdown, setShowModelDropdown] = useState(false)
  const [showRatioDropdown, setShowRatioDropdown] = useState(false)

  const currentModel = models.find(m => m.id === selectedModel) || models[0]
  const currentRatio = ratios.find(r => r.id === selectedRatio) || ratios[0]

  const handleGenerate = () => {
    if (!prompt.trim()) return
    onGenerate?.(prompt, {
      model: selectedModel,
      ratio: selectedRatio,
    })
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden max-w-3xl mx-auto">
      {/* 标签页切换 */}
      <div className="flex border-b border-gray-100 px-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? 'text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            disabled={tab.id !== 'image'}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        ))}
      </div>

      {/* 输入区域 */}
      <div className="p-6">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="可直接文字生图，或上传图片输入文字指令对图片进行编辑，如：将背景改为雪夜"
            className="w-full min-h-[140px] p-4 bg-gray-50 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none transition-all placeholder-gray-400 text-gray-900"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                handleGenerate()
              }
            }}
          />
          
          {/* 快捷操作按钮 */}
          <div className="flex items-center space-x-3 mt-4">
            {/* 风格模型按钮 */}
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">风格模型</span>
            </button>

            {/* 上传图片按钮 */}
            <button className="flex items-center space-x-2 px-4 py-2 border-2 border-dashed border-gray-300 text-gray-500 rounded-lg hover:border-blue-400 hover:text-blue-600 transition-colors">
              <Plus className="w-4 h-4" />
              <ImageIcon className="w-4 h-4" />
              <span className="text-sm">图片</span>
            </button>
          </div>
        </div>

        {/* 底部工具栏 */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          {/* 左侧选项 */}
          <div className="flex items-center space-x-3">
            {/* 模型选择 */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowModelDropdown(!showModelDropdown)
                  setShowRatioDropdown(false)
                }}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-sm text-gray-700">{currentModel.label}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {showModelDropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  {models.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => {
                        setSelectedModel(model.id)
                        setShowModelDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        selectedModel === model.id
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-700'
                      }`}
                    >
                      {model.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 比例选择 */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowRatioDropdown(!showRatioDropdown)
                  setShowModelDropdown(false)
                }}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-sm text-gray-700">{currentRatio.label}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {showRatioDropdown && (
                <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  {ratios.map((ratio) => (
                    <button
                      key={ratio.id}
                      onClick={() => {
                        setSelectedRatio(ratio.id)
                        setShowRatioDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        selectedRatio === ratio.id
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-700'
                      }`}
                    >
                      {ratio.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 设置按钮 */}
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>

          {/* 右侧 - 生成按钮 */}
          <div className="flex items-center space-x-3">
            {/* 积分显示 */}
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <span className="text-gray-400">¥</span>
              <span>18</span>
              <span className="text-gray-400">/ 个</span>
            </div>

            {/* 生成按钮 */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/25"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>生成中...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>生成</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
