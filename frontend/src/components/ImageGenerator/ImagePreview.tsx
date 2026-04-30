import { Download, Share2, Heart } from 'lucide-react'

interface ImagePreviewProps {
  images: string[]
  isGenerating: boolean
}

export function ImagePreview({ images, isGenerating }: ImagePreviewProps) {
  if (isGenerating) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">正在生成图片，请稍候...</p>
        </div>
      </div>
    )
  }

  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center text-gray-400">
          <p>暂无生成的图片</p>
          <p className="text-sm mt-2">输入描述并点击"开始生成"来创建 AI 图片</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {images.map((image, index) => (
        <div key={index} className="relative group">
          <img
            src={image}
            alt={`Generated ${index + 1}`}
            className="w-full rounded-lg shadow-md"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors" title="下载">
                <Download className="w-5 h-5 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors" title="分享">
                <Share2 className="w-5 h-5 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors" title="收藏">
                <Heart className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
