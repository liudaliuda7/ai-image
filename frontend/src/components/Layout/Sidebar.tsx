import { 
  Home, 
  Wand2, 
  Lightbulb, 
  History, 
  User, 
  Settings, 
  HelpCircle,
  Sparkles,
  PenTool,
  Video,
  Users,
  Play
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  path?: string
  active?: boolean
}

export function Sidebar() {
  const location = useLocation()

  const navItems: NavItem[] = [
    { id: 'home', label: '首页', icon: <Home className="w-5 h-5" />, path: '/' },
    { id: 'create', label: '创作中心', icon: <Wand2 className="w-5 h-5" />, path: '/', active: true },
    { id: 'inspiration', label: '灵感库', icon: <Lightbulb className="w-5 h-5" />, path: '/inspiration' },
    { id: 'history', label: '历史记录', icon: <History className="w-5 h-5" />, path: '/history' },
    { id: 'user', label: '个人中心', icon: <User className="w-5 h-5" />, path: '/profile' },
  ]

  const createTools: NavItem[] = [
    { id: 'image', label: '图片生成', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'video', label: '视频生成', icon: <Video className="w-5 h-5" /> },
    { id: 'avatar', label: '数字人', icon: <Users className="w-5 h-5" /> },
    { id: 'motion', label: '动作模仿', icon: <Play className="w-5 h-5" /> },
  ]

  const bottomItems: NavItem[] = [
    { id: 'settings', label: '设置', icon: <Settings className="w-5 h-5" /> },
    { id: 'help', label: '帮助', icon: <HelpCircle className="w-5 h-5" /> },
  ]

  const isActive = (path?: string, active?: boolean) => {
    if (active && location.pathname === '/') return true
    if (path) return location.pathname === path
    return false
  }

  return (
    <aside className="w-16 h-full bg-white border-r border-gray-200 flex flex-col items-center py-4 fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-8">
        <PenTool className="w-5 h-5 text-white" />
      </div>

      {/* 主导航 */}
      <nav className="flex-1 flex flex-col items-center space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.path || '/'}
            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all group relative ${
              isActive(item.path, item.active)
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
            }`}
            title={item.label}
          >
            {item.icon}
            {/* Tooltip */}
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none z-50">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      {/* 创作工具栏 */}
      <div className="border-t border-gray-100 pt-4 mt-4">
        <div className="flex flex-col items-center space-y-1">
          {createTools.map((item, index) => (
            <button
              key={item.id}
              className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all group relative ${
                index === 0
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
              }`}
              title={item.label}
              disabled={index !== 0}
            >
              {item.icon}
              <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none z-50">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 底部导航 */}
      <div className="border-t border-gray-100 pt-4 mt-4">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-all group relative"
            title={item.label}
          >
            {item.icon}
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none z-50">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </aside>
  )
}
