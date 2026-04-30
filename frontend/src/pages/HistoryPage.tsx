import { Layout } from '../components/Layout/Layout'
import { History, Download, Trash2, Calendar, Image } from 'lucide-react'
import { useState } from 'react'

// 模拟历史数据
const mockHistory = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=一只可爱的橘色猫咪坐在窗台上晒太阳，阳光透过窗户洒在猫身上，写实风格，4K%E9%AB%98%E6%B8%85&image_size=square',
    prompt: '一只橘色虎斑猫坐在窗台上晒太阳，阳光透过窗户洒在猫身上',
    model: '智能图片 V2',
    size: '1024x1024',
    createdAt: '2026-04-29 14:30',
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=赛博朋克风格的城市夜景，霓虹灯闪烁，雨天，未来感十足，4K高清&image_size=square',
    prompt: '赛博朋克风格的城市夜景，霓虹灯闪烁，雨天',
    model: '赛博朋克风格',
    size: '1792x1024',
    createdAt: '2026-04-29 11:20',
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=山水画风格，青山绿水，云雾缭绕，中国传统水墨画，意境深远&image_size=square',
    prompt: '中国传统山水画，青山绿水，云雾缭绕',
    model: '水墨画风格',
    size: '1024x1024',
    createdAt: '2026-04-28 16:45',
  },
]

export default function HistoryPage() {
  const [history, setHistory] = useState(mockHistory)

  const handleDelete = (id: number) => {
    setHistory(history.filter(item => item.id !== id))
  }

  const handleDownload = (image: string, name: string) => {
    console.log('下载图片:', name)
    // 实际下载逻辑
  }

  return (
    <Layout>
      <div className="min-h-full">
        {/* 页面标题 */}
        <div className="mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <History className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">历史记录</h1>
              <p className="text-gray-500 text-sm mt-1">
                查看和管理你的 AI 图片生成历史
              </p>
            </div>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">总生成数</p>
                <p className="text-2xl font-bold text-gray-900">{history.length}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-xl">
                <Image className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">今日生成</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
              <div className="p-3 bg-green-50 rounded-xl">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">剩余额度</p>
                <p className="text-2xl font-bold text-gray-900">20</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-xl">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* 历史列表 */}
        {history.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              暂无历史记录
            </h3>
            <p className="text-gray-500">
              去创作你的第一张 AI 图片吧！
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                {/* 图片 */}
                <div className="relative aspect-square">
                  <img
                    src={item.image}
                    alt={item.prompt}
                    className="w-full h-full object-cover"
                  />
                  {/* 操作按钮悬浮 */}
                  <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 hover:opacity-100">
                    <button
                      onClick={() => handleDownload(item.image, `image-${item.id}`)}
                      className="p-2 bg-white/90 hover:bg-white rounded-lg shadow-md transition-colors"
                      title="下载"
                    >
                      <Download className="w-4 h-4 text-gray-700" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 bg-white/90 hover:bg-red-50 rounded-lg shadow-md transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                {/* 信息 */}
                <div className="p-4">
                  <p className="text-sm text-gray-900 line-clamp-2 mb-3">
                    {item.prompt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-3">
                      <span className="px-2 py-1 bg-gray-100 rounded">
                        {item.model}
                      </span>
                      <span>{item.size}</span>
                    </div>
                    <span>{item.createdAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
