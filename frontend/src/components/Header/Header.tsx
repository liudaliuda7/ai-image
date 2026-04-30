import { Camera, History } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="bg-white shadow-sm rounded-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Camera className="w-8 h-8 text-primary-600" />
            <h1 className="text-2xl font-bold text-gray-900">AI 图片生成器</h1>
          </div>
          <nav className="flex space-x-4">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              生成图片
            </Link>
            <Link
              to="/history"
              className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              <History className="w-5 h-5" />
              <span>历史记录</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
