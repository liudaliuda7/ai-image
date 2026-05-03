import { useState, useEffect, useRef } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { Upload, X, Check, Image as ImageIcon, Trash2, FolderUp } from 'lucide-react'

// 定义上传图片类型
export interface UploadedImage {
  id: string
  name: string
  url: string
  thumbnail: string
  uploadDate: string
  size: string
}

// 模拟已上传图片数据
const mockUploadedImages: UploadedImage[] = [
  {
    id: '1',
    name: '风景照片.jpg',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20mountain%20landscape%20with%20sunset%20nature%20photography&image_size=landscape_4_3',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20mountain%20landscape%20with%20sunset%20nature%20photography&image_size=square',
    uploadDate: '2026-05-03',
    size: '2.5 MB'
  },
  {
    id: '2',
    name: '人物肖像.png',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20woman%20professional%20photography%20studio%20lighting&image_size=portrait_4_3',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portrait%20of%20a%20young%20woman%20professional%20photography%20studio%20lighting&image_size=square',
    uploadDate: '2026-05-02',
    size: '3.2 MB'
  },
  {
    id: '3',
    name: '城市夜景.jpg',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=city%20night%20skyline%20with%20colorful%20lights%20urban%20photography&image_size=landscape_16_9',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=city%20night%20skyline%20with%20colorful%20lights%20urban%20photography&image_size=square',
    uploadDate: '2026-05-01',
    size: '4.1 MB'
  },
  {
    id: '4',
    name: '产品展示.jpg',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20photography%20white%20background%20clean%20minimal%20professional&image_size=square',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20photography%20white%20background%20clean%20minimal%20professional&image_size=square',
    uploadDate: '2026-04-30',
    size: '1.8 MB'
  },
  {
    id: '5',
    name: '美食摄影.jpg',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=food%20photography%20delicious%20meal%20professional%20restaurant%20lighting&image_size=square',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=food%20photography%20delicious%20meal%20professional%20restaurant%20lighting&image_size=square',
    uploadDate: '2026-04-29',
    size: '2.3 MB'
  },
  {
    id: '6',
    name: '抽象艺术.png',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20art%20colorful%20geometric%20shapes%20modern%20design&image_size=square',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20art%20colorful%20geometric%20shapes%20modern%20design&image_size=square',
    uploadDate: '2026-04-28',
    size: '5.2 MB'
  },
]

interface ImageUploadModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (image: UploadedImage | null) => void
  selectedImageId?: string
}

export function ImageUploadModal({
  isOpen,
  onClose,
  onSelect,
  selectedImageId
}: ImageUploadModalProps) {
  const [activeTab, setActiveTab] = useState('local')
  const [selectedId, setSelectedId] = useState<string | null>(selectedImageId || null)
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(mockUploadedImages)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // 当弹窗打开时，同步外部传入的selectedImageId
  useEffect(() => {
    if (isOpen) {
      setSelectedId(selectedImageId || null)
    }
  }, [isOpen, selectedImageId])

  // 处理本地文件选择
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      const file = files[0]
      // 创建预览URL
      const url = URL.createObjectURL(file)
      
      // 创建新的上传图片对象
      const newImage: UploadedImage = {
        id: `local-${Date.now()}`,
        name: file.name,
        url: url,
        thumbnail: url,
        uploadDate: new Date().toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      }

      // 添加到已上传列表
      setUploadedImages([newImage, ...uploadedImages])
      
      // 自动选中新上传的图片
      setSelectedId(newImage.id)
      
      // 重置file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  // 处理点击本地上传卡片
  const handleLocalUploadClick = () => {
    fileInputRef.current?.click()
  }

  // 处理图片选择
  const handleImageClick = (image: UploadedImage) => {
    if (selectedId === image.id) {
      setSelectedId(null)
    } else {
      setSelectedId(image.id)
    }
  }

  // 处理删除图片
  const handleDeleteImage = (e: React.MouseEvent, imageId: string) => {
    e.stopPropagation()
    setUploadedImages(uploadedImages.filter(img => img.id !== imageId))
    if (selectedId === imageId) {
      setSelectedId(null)
    }
  }

  // 处理确定按钮
  const handleConfirm = () => {
    if (selectedId) {
      const selectedImage = uploadedImages.find(img => img.id === selectedId)
      onSelect(selectedImage || null)
    } else {
      onSelect(null)
    }
    onClose()
  }

  // 处理取消按钮
  const handleCancel = () => {
    onClose()
  }

  const tabs = [
    { id: 'local', label: '本地上传', icon: <Upload className="w-4 h-4" /> },
  ]

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* 背景遮罩 */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </Transition.Child>

        {/* 弹窗内容 */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all">
                {/* 弹窗头部 */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center space-x-4">
                    {/* Tab切换 */}
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                            activeTab === tab.id
                              ? 'bg-white text-primary-600 shadow-sm'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          {tab.icon}
                          <span>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 关闭按钮 */}
                  <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* 弹窗内容区域 */}
                <div className="px-6 py-4 max-h-[400px] overflow-y-auto">
                  {/* 隐藏的文件输入 */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                  />

                  {/* 图片网格 */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                    {/* 本地上传卡片 */}
                    <button
                      onClick={handleLocalUploadClick}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-primary-400 hover:text-primary-500 hover:bg-primary-50 transition-all group"
                    >
                      <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-primary-100 transition-all">
                        <FolderUp className="w-8 h-8 group-hover:text-primary-500" />
                      </div>
                      <span className="text-xs font-medium mt-2">本地上传</span>
                      <span className="text-xs text-gray-400 mt-1">点击上传图片</span>
                    </button>

                    {/* 已上传图片列表 */}
                    {uploadedImages.map((image) => (
                      <div
                        key={image.id}
                        className="relative group aspect-square rounded-xl overflow-hidden cursor-pointer"
                        onClick={() => handleImageClick(image)}
                      >
                        {/* 图片 */}
                        <img
                          src={image.thumbnail}
                          alt={image.name}
                          className={`w-full h-full object-cover transition-all ${
                            selectedId === image.id
                              ? 'ring-2 ring-primary-500 ring-offset-2'
                              : 'hover:ring-2 hover:ring-primary-300 hover:ring-offset-2'
                          }`}
                        />

                        {/* 悬停遮罩 */}
                        <div className={`absolute inset-0 transition-all ${
                          selectedId === image.id
                            ? 'bg-black/30'
                            : 'bg-black/0 group-hover:bg-black/20'
                        }`} />

                        {/* 左上角选择图标 */}
                        <div className="absolute top-2 left-2">
                          {selectedId === image.id ? (
                            // 选中状态：勾选图标
                            <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center shadow-md">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          ) : (
                            // 未选中但悬停：圆形选择图标
                            <div className="w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                              <div className="w-3 h-3 rounded-full border-2 border-gray-400" />
                            </div>
                          )}
                        </div>

                        {/* 右上角删除图标 */}
                        <button
                          onClick={(e) => handleDeleteImage(e, image.id)}
                          className="absolute top-2 right-2 p-1.5 bg-red-500/90 backdrop-blur-sm rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* 底部图片信息 */}
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                          <p className="text-xs text-white truncate">{image.name}</p>
                          <p className="text-xs text-white/70">{image.size}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 空状态提示 */}
                  {uploadedImages.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                      <ImageIcon className="w-16 h-16 mb-4 opacity-50" />
                      <p className="text-sm font-medium">暂无上传的图片</p>
                      <p className="text-xs mt-1">点击"本地上传"卡片上传图片</p>
                    </div>
                  )}
                </div>

                {/* 弹窗底部 */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50">
                  <div className="text-sm text-gray-500">
                    {selectedId ? (
                      <span className="flex items-center space-x-2">
                        <Check className="w-4 h-4 text-primary-500" />
                        <span>已选择 1 张图片</span>
                      </span>
                    ) : (
                      <span>请选择或上传一张图片</span>
                    )}
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={handleCancel}
                      className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleConfirm}
                      disabled={!selectedId}
                      className={`px-6 py-2.5 text-sm font-medium rounded-xl transition-all ${
                        selectedId
                          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg shadow-primary-200'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      确定
                    </button>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
