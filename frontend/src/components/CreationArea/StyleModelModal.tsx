import { useState, useEffect } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { X, Search, TrendingUp, Clock, Bookmark, ChevronDown, Palette } from 'lucide-react'

// 定义风格模型接口
interface StyleModel {
  id: string
  name: string
  image: string
  category: string
  model: string
  likes: number
  views: number
  author: string
}

// 定义分类接口
interface Category {
  id: string
  name: string
}

// 定义排序选项
interface SortOption {
  id: string
  name: string
}

// 定义tab选项
interface TabOption {
  id: string
  name: string
  icon: React.ReactNode
}

// 模拟风格模型数据
const mockStyleModels: StyleModel[] = [
  {
    id: '1',
    name: '赛博朋克霓虹风',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cyberpunk%20neon%20city%20street%20futuristic%20aesthetic%20style&image_size=square_hd',
    category: 'photography',
    model: 'sdxl',
    likes: 1245,
    views: 8920,
    author: '创意设计师'
  },
  {
    id: '2',
    name: '日式古风插画',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=japanese%20traditional%20art%20ukiyo%20e%20style%20samurai%20cherry%20blossom&image_size=square_hd',
    category: 'anime',
    model: 'flux',
    likes: 3256,
    views: 15680,
    author: '二次元画师'
  },
  {
    id: '3',
    name: '电商产品摄影',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20product%20photography%20minimalist%20white%20background%20clean%20lighting&image_size=square_hd',
    category: 'ecommerce',
    model: 'sd3',
    likes: 2189,
    views: 12350,
    author: '商业摄影师'
  },
  {
    id: '4',
    name: '写实风景油画',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=realistic%20oil%20painting%20landscape%20mountains%20sunset%20impressionist%20style&image_size=square_hd',
    category: 'photography',
    model: 'sdxl',
    likes: 1876,
    views: 9870,
    author: '艺术大师'
  },
  {
    id: '5',
    name: '3D游戏角色',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3D%20game%20character%20fantasy%20warrior%20stylized%20unreal%20engine%20render&image_size=square_hd',
    category: 'game',
    model: 'flux',
    likes: 4521,
    views: 23650,
    author: '游戏设计师'
  },
  {
    id: '6',
    name: '极简黑白摄影',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=minimalist%20black%20white%20photography%20architecture%20geometric%20shapes%20high%20contrast&image_size=square_hd',
    category: 'photography',
    model: 'sd21',
    likes: 1567,
    views: 7890,
    author: '黑白摄影师'
  },
  {
    id: '7',
    name: '赛璐璐动漫风',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cel%20shaded%20anime%20style%20cute%20girl%20vibrant%20colors%20manga%20illustration&image_size=square_hd',
    category: 'anime',
    model: 'sdxl',
    likes: 3892,
    views: 19870,
    author: '动漫插画师'
  },
  {
    id: '8',
    name: '电商节日促销',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ecommerce%20holiday%20sale%20banner%20festive%20decorations%20gift%20boxes%20celebration&image_size=square_hd',
    category: 'ecommerce',
    model: 'flux',
    likes: 5234,
    views: 28960,
    author: '营销设计师'
  },
  {
    id: '9',
    name: '概念艺术场景',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=concept%20art%20fantasy%20landscape%20floating%20islands%20cloud%20city%20epic%20cinematic&image_size=square_hd',
    category: 'game',
    model: 'sd3',
    likes: 2789,
    views: 14560,
    author: '概念艺术家'
  },
  {
    id: '10',
    name: '水彩插画风格',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=watercolor%20painting%20style%20soft%20colors%20floral%20garden%20dreamy%20atmosphere&image_size=square_hd',
    category: 'anime',
    model: 'sdxl',
    likes: 1345,
    views: 6780,
    author: '插画师'
  },
  {
    id: '11',
    name: '高端珠宝摄影',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20jewelry%20photography%20diamond%20ring%20sparkling%20elegant%20black%20background&image_size=square_hd',
    category: 'ecommerce',
    model: 'sd21',
    likes: 3123,
    views: 16780,
    author: '珠宝摄影师'
  },
  {
    id: '12',
    name: '像素艺术游戏',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20art%20game%20scene%20retro%2016bit%20style%20castle%20dungeon%20adventure&image_size=square_hd',
    category: 'game',
    model: 'flux',
    likes: 1876,
    views: 8920,
    author: '像素艺术家'
  }
]

// 分类数据
const categories: Category[] = [
  { id: 'all', name: '全部' },
  { id: 'photography', name: '摄影写真' },
  { id: 'ecommerce', name: '电商营销' },
  { id: 'anime', name: '动漫游戏' },
  { id: 'game', name: '概念艺术' }
]

// 排序选项
const sortOptions: SortOption[] = [
  { id: 'recommended', name: '推荐' },
  { id: 'newest', name: '最新' },
  { id: 'hottest', name: '最热' }
]

// Tab选项
const tabs: TabOption[] = [
  { id: 'square', name: '广场', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'favorites', name: '我的收藏', icon: <Bookmark className="w-4 h-4" /> },
  { id: 'recent', name: '最近使用', icon: <Clock className="w-4 h-4" /> }
]

interface StyleModelModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (styleModel: StyleModel) => void
}

export function StyleModelModal({ isOpen, onClose, onSelect }: StyleModelModalProps) {
  const [activeTab, setActiveTab] = useState('square')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedModel, setSelectedModel] = useState('all')
  const [selectedSort, setSelectedSort] = useState('recommended')
  const [filteredModels, setFilteredModels] = useState<StyleModel[]>(mockStyleModels)

  // 过滤和排序风格模型
  useEffect(() => {
    let result = [...mockStyleModels]

    // 搜索过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(model => 
        model.name.toLowerCase().includes(query) ||
        model.author.toLowerCase().includes(query)
      )
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      result = result.filter(model => model.category === selectedCategory)
    }

    // 模型过滤
    if (selectedModel !== 'all') {
      result = result.filter(model => model.model === selectedModel)
    }

    // 排序
    switch (selectedSort) {
      case 'newest':
        // 模拟最新排序（按ID倒序）
        result = result.sort((a, b) => b.id.localeCompare(a.id))
        break
      case 'hottest':
        // 模拟最热排序（按点赞数）
        result = result.sort((a, b) => b.likes - a.likes)
        break
      case 'recommended':
      default:
        // 推荐排序（默认）
        break
    }

    setFilteredModels(result)
  }, [searchQuery, selectedCategory, selectedModel, selectedSort])

  // 处理选择风格模型
  const handleSelect = (styleModel: StyleModel) => {
    onSelect(styleModel)
    onClose()
  }

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* 背景遮罩 */}
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

      {/* 弹窗容器 */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          {/* 弹窗头部 */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
            <div className="flex items-center space-x-8">
              {/* Tab选项 */}
              <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl shadow-sm">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary-500 text-white shadow-sm'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {tab.icon}
                    <span className="text-inherit">{tab.name}</span>
                  </button>
                ))}
              </div>

              {/* 搜索框 */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索风格模型..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 bg-gray-100 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 广场页内容 */}
          {activeTab === 'square' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* 筛选组件 */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
                {/* 分类标签 */}
                <div className="flex items-center space-x-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        selectedCategory === category.id
                          ? 'bg-primary-50 text-primary-600 border border-primary-200'
                          : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>

                {/* 下拉菜单 */}
                <div className="flex items-center space-x-3">
                  {/* 模型选择 */}
                  <div className="relative">
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                    >
                      <option value="all">全部模型</option>
                      <option value="sdxl">SDXL 1.0</option>
                      <option value="sd3">SD 3.0</option>
                      <option value="flux">Flux.1</option>
                      <option value="sd21">SD 2.1</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>

                  {/* 排序选择 */}
                  <div className="relative">
                    <select
                      value={selectedSort}
                      onChange={(e) => setSelectedSort(e.target.value)}
                      className="appearance-none pl-4 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* 图片展示区域 */}
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
                {filteredModels.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <Search className="w-12 h-12 mb-4" />
                    <p className="text-lg font-medium">未找到匹配的风格模型</p>
                    <p className="text-sm mt-2">请尝试其他搜索条件</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 gap-4">
                    {filteredModels.map((model) => (
                      <div
                        key={model.id}
                        onClick={() => handleSelect(model)}
                        className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary-200"
                      >
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          {/* 悬停遮罩 */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="absolute bottom-4 left-4 right-4">
                              <p className="text-white font-medium text-sm truncate">{model.name}</p>
                              <p className="text-white/80 text-xs mt-1">by {model.author}</p>
                            </div>
                          </div>
                          {/* 选中提示 */}
                          <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/90 px-4 py-2 rounded-lg shadow-lg">
                              <span className="text-primary-600 font-medium text-sm">点击选择</span>
                            </div>
                          </div>
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <Palette className="w-3 h-3 text-primary-500" />
                              <span className="text-xs text-gray-500">
                                {categories.find(c => c.id === model.category)?.name || '其他'}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-gray-400">
                              <span>{model.likes} 赞</span>
                              <span>{model.views} 浏览</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 我的收藏页（占位） */}
          {activeTab === 'favorites' && (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-gray-400">
              <Bookmark className="w-16 h-16 mb-4" />
              <p className="text-lg font-medium">暂无收藏的风格模型</p>
              <p className="text-sm mt-2">在广场中点击收藏按钮即可添加到这里</p>
            </div>
          )}

          {/* 最近使用页（占位） */}
          {activeTab === 'recent' && (
            <div className="flex-1 flex flex-col items-center justify-center py-20 text-gray-400">
              <Clock className="w-16 h-16 mb-4" />
              <p className="text-lg font-medium">暂无最近使用的风格模型</p>
              <p className="text-sm mt-2">使用过的风格模型将会显示在这里</p>
            </div>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  )
}

// 导出类型，供其他组件使用
export type { StyleModel }
