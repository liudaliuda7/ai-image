import { useState } from 'react'
import { Eye, Heart, Star, Sparkles } from 'lucide-react'

interface RecommendCardProps {
  image: string
  title: string
  model: string
  tags?: string[]
  views?: number
  likes?: number
  onClick?: () => void
}

export function RecommendCard({
  image,
  title,
  model,
  tags = [],
  views = 0,
  likes = 0,
  onClick,
}: RecommendCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes)
  const [isHovered, setIsHovered] = useState(false)

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const formatNumber = (num: number) => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + 'w'
    }
    return num.toString()
  }

  return (
    <div
      className="group cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 图片容器 */}
      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
        />

        {/* 悬停遮罩 */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* 模型标签 */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs">
            <Sparkles className="w-3 h-3" />
            <span>{model}</span>
          </span>
        </div>

        {/* 评分标签 */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-yellow-500 rounded-full text-white text-xs font-medium">
            <Star className="w-3 h-3 fill-current" />
            <span>4.5</span>
          </span>
        </div>

        {/* 底部信息 */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 text-white text-xs">
              <span className="flex items-center space-x-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{formatNumber(views)}</span>
              </span>
            </div>
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 transition-colors ${
                isLiked ? 'text-red-500' : 'text-white hover:text-red-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-xs">{formatNumber(likeCount)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 标题和标签 */}
      <div className="mt-3 space-y-2">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
