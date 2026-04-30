import { Home, Image, Video, User, Settings, Heart, Sparkles, Users } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function Sidebar() {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/image', icon: Image, label: '图片' },
    { path: '/video', icon: Video, label: '视频' },
    { path: '/digital-human', icon: Users, label: '数字人' },
    { path: '/motion', icon: Sparkles, label: '动作模仿' },
    { path: '/favorites', icon: Heart, label: '收藏' },
    { path: '/settings', icon: Settings, label: '设置' },
  ]

  return (
    <aside className="fixed left-0 top-0 h-full w-16 bg-white shadow-lg flex flex-col items-center py-6 z-50">
      <div className="mb-8">
        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </div>

      <nav className="flex-1 flex flex-col items-center space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative ${isActive ? 'bg-primary-50 text-primary-600' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
              <span className="absolute left-14 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto">
        <Link
          to="/profile"
          className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-all duration-200 group relative"
          title="个人中心"
        >
          <User className="w-5 h-5" />
          <span className="absolute left-14 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            个人中心
          </span>
        </Link>
      </div>
    </aside>
  )
}
