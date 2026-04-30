import { 
  Lightbulb, 
  Bell, 
  User, 
  Zap, 
  Gift, 
  ChevronDown,
  Crown
} from 'lucide-react'

export function TopBar() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 left-16 right-0 z-40">
      {/* 左侧面包屑 */}
      <div className="flex items-center space-x-4">
        <nav className="flex items-center space-x-2 text-sm">
          <span className="text-gray-400">首页</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">图片创作</span>
        </nav>
      </div>

      {/* 右侧功能区 */}
      <div className="flex items-center space-x-4">
        {/* 灵感库入口 */}
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
          <Lightbulb className="w-5 h-5" />
          <span className="text-sm">灵感库</span>
        </button>

        {/* 积分显示 */}
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
          <Zap className="w-5 h-5 text-yellow-500" />
          <span className="text-sm font-medium text-gray-900">20</span>
        </button>

        {/* 会员标签 */}
        <button className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg text-white text-sm font-medium hover:from-orange-500 hover:to-red-600 transition-colors">
          <Crown className="w-4 h-4" />
          <span>会员特惠39折</span>
        </button>

        {/* 通知 */}
        <button className="relative w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* 用户头像 */}
        <button className="flex items-center space-x-2 hover:bg-gray-100 rounded-lg px-2 py-1 transition-colors">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </header>
  )
}
