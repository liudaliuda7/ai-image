import { useState } from 'react'
import { Image, Video, Users, Sparkles, Upload, Wand2, ArrowRight, Palette, X } from 'lucide-react'
import { StyleModelModal, StyleModel } from './StyleModelModal'
import { ImageSettingsPanel, RatioOption, CountOption } from './ImageSettingsPanel'
import { ImageUploadModal, UploadedImage } from './ImageUploadModal'

interface Tab {
  id: string
  label: string
  icon: React.ReactNode
}

export function CreationArea() {
  const [activeTab, setActiveTab] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState('sdxl')
  const [selectedRatio, setSelectedRatio] = useState('1:1')
  const [selectedCount, setSelectedCount] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isStyleModalOpen, setIsStyleModalOpen] = useState(false)
  const [selectedStyleModel, setSelectedStyleModel] = useState<StyleModel | null>(null)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [selectedUploadImage, setSelectedUploadImage] = useState<UploadedImage | null>(null)
  const [showImagePopover, setShowImagePopover] = useState(false)

  const tabs: Tab[] = [
    { id: 'image', label: '图片生成', icon: <Image className="w-4 h-4" /> },
    { id: 'video', label: '视频生成', icon: <Video className="w-4 h-4" /> },
    { id: 'digital', label: '数字人', icon: <Users className="w-4 h-4" /> },
    { id: 'motion', label: '动作模仿', icon: <Sparkles className="w-4 h-4" /> },
  ]

  const models = [
    { id: 'sdxl', name: 'SDXL 1.0' },
    { id: 'sd3', name: 'SD 3.0' },
    { id: 'flux', name: 'Flux.1' },
    { id: 'sd21', name: 'SD 2.1' },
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
          <div className="relative mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <Wand2 className="w-5 h-5 text-primary-500" />
              <span className="text-sm font-medium text-gray-700">输入描述词</span>
            </div>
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
          </div>

          <div className="flex items-center space-x-4 mb-6">
            {/* 风格模型按钮 */}
            {selectedStyleModel ? (
              <div className="relative group">
                <button
                  onClick={() => setIsStyleModalOpen(true)}
                  className="w-16 h-16 rounded-xl overflow-hidden relative shadow-lg border-2 border-primary-200 hover:border-primary-400 transition-all"
                >
                  <img
                    src={selectedStyleModel.image}
                    alt={selectedStyleModel.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 left-1 p-1 bg-white/80 backdrop-blur-sm rounded-md">
                    <Palette className="w-3 h-3 text-primary-600" />
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-medium text-center px-1">
                      {selectedStyleModel.name}
                    </span>
                  </div>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedStyleModel(null)
                  }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-md"
                  title="移除风格模型"
                >
                  <X className="w-2 h-2" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsStyleModalOpen(true)}
                className="w-16 h-16 bg-gradient-to-b from-primary-500 to-primary-600 rounded-xl flex flex-col items-center justify-center text-white hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-100"
              >
                <Palette className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium text-white">风格模型</span>
              </button>
            )}

            <div className="w-px h-16 bg-gray-200"></div>

            {/* 上传图片按钮 */}
            {selectedUploadImage ? (
              <div className="relative group">
                {/* Popover - 显示在图片上方 */}
                {showImagePopover && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50">
                    <div className="relative bg-white rounded-xl shadow-xl border border-gray-200 p-2 max-w-xs">
                      {/* 大图预览 */}
                      <img
                        src={selectedUploadImage.url}
                        alt={selectedUploadImage.name}
                        className="max-w-48 max-h-36 object-contain rounded-lg"
                      />
                      {/* 图片信息 */}
                      <div className="mt-2 px-1">
                        <p className="text-xs font-medium text-gray-900 truncate">
                          {selectedUploadImage.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {selectedUploadImage.size} · {selectedUploadImage.uploadDate}
                        </p>
                      </div>
                      {/* 小三角 */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                        <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 选中图片展示按钮 */}
                <button
                  onClick={() => setIsUploadModalOpen(true)}
                  onMouseEnter={() => setShowImagePopover(true)}
                  onMouseLeave={() => setShowImagePopover(false)}
                  className="w-16 h-16 rounded-xl overflow-hidden relative shadow-lg border-2 border-primary-200 hover:border-primary-400 transition-all"
                >
                  <img
                    src={selectedUploadImage.thumbnail}
                    alt={selectedUploadImage.name}
                    className="w-full h-full object-cover"
                  />
                  {/* 悬停遮罩 */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-medium text-center px-1">
                      点击更换
                    </span>
                  </div>
                </button>

                {/* 右上角删除图标 */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedUploadImage(null)
                  }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors shadow-md"
                  title="删除图片"
                >
                  <X className="w-2 h-2" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="w-16 h-16 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 hover:bg-primary-50 transition-all"
              >
                <Upload className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">上传图片</span>
              </button>
            )}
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

              <ImageSettingsPanel
                initialRatio={selectedRatio}
                initialCount={selectedCount}
                onRatioChange={(ratio: RatioOption) => setSelectedRatio(ratio.id)}
                onCountChange={(count: CountOption) => setSelectedCount(count.value)}
              />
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

      {/* 风格模型弹窗 */}
      <StyleModelModal
        isOpen={isStyleModalOpen}
        onClose={() => setIsStyleModalOpen(false)}
        onSelect={(styleModel) => setSelectedStyleModel(styleModel)}
      />

      {/* 上传图片弹窗 */}
      <ImageUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSelect={(image) => setSelectedUploadImage(image)}
        selectedImageId={selectedUploadImage?.id}
      />
    </div>
  )
}
