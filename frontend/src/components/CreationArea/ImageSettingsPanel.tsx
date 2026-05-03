import { useState, useEffect, useRef } from 'react'
import { Settings, ChevronDown, Image as ImageIcon } from 'lucide-react'

// 定义类型接口
interface QualityOption {
  id: string
  name: string
  value: string
}

interface ClarityOption {
  id: string
  name: string
  value: string
}

interface RatioOption {
  id: string
  label: string
  width: number
  height: number
  widthRatio: number
  heightRatio: number
}

interface CountOption {
  id: string
  name: string
  value: number
}

// 图像质量选项
const qualityOptions: QualityOption[] = [
  { id: 'standard', name: '标准', value: 'standard' },
  { id: 'high', name: '高清', value: 'high' },
  { id: 'ultra', name: '超清', value: 'ultra' },
  { id: 'max', name: '极致', value: 'max' },
]

// 清晰度选项
const clarityOptions: ClarityOption[] = [
  { id: 'low', name: '低', value: 'low' },
  { id: 'medium', name: '中', value: 'medium' },
  { id: 'high', name: '高', value: 'high' },
  { id: 'ultra', name: '极高', value: 'ultra' },
]

// 比例选项（包含可视化比例）
const ratioOptions: RatioOption[] = [
  { id: '1:1', label: '1:1', width: 1024, height: 1024, widthRatio: 1, heightRatio: 1 },
  { id: '3:4', label: '3:4', width: 768, height: 1024, widthRatio: 3, heightRatio: 4 },
  { id: '4:3', label: '4:3', width: 1024, height: 768, widthRatio: 4, heightRatio: 3 },
  { id: '9:16', label: '9:16', width: 576, height: 1024, widthRatio: 9, heightRatio: 16 },
  { id: '16:9', label: '16:9', width: 1024, height: 576, widthRatio: 16, heightRatio: 9 },
]

// 图片张数选项
const countOptions: CountOption[] = [
  { id: '1', name: '1张', value: 1 },
  { id: '2', name: '2张', value: 2 },
  { id: '3', name: '3张', value: 3 },
  { id: '4', name: '4张', value: 4 },
]

interface ImageSettingsPanelProps {
  initialRatio?: string
  initialCount?: number
  onRatioChange?: (ratio: RatioOption) => void
  onCountChange?: (count: CountOption) => void
}

// 可视化比例矩形组件
function RatioVisualizer({ ratio, isSelected, onClick }: { 
  ratio: RatioOption
  isSelected: boolean
  onClick: () => void 
}) {
  // 计算最大尺寸，确保矩形在容器内合适显示
  const maxSize = 48
  let displayWidth: number
  let displayHeight: number

  // 根据比例计算显示尺寸
  if (ratio.widthRatio === ratio.heightRatio) {
    // 正方形
    displayWidth = maxSize
    displayHeight = maxSize
  } else if (ratio.widthRatio > ratio.heightRatio) {
    // 横向矩形
    displayWidth = maxSize
    displayHeight = Math.round((ratio.heightRatio / ratio.widthRatio) * maxSize)
  } else {
    // 竖向矩形
    displayHeight = maxSize
    displayWidth = Math.round((ratio.widthRatio / ratio.heightRatio) * maxSize)
  }

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
        isSelected
          ? 'bg-primary-50 border-2 border-primary-500'
          : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
      }`}
    >
      {/* 比例矩形可视化 */}
      <div className="flex items-center justify-center h-14 w-14">
        <div
          className={`rounded-md transition-all ${
            isSelected 
              ? 'bg-gradient-to-br from-primary-400 to-primary-600 shadow-md' 
              : 'bg-gradient-to-br from-gray-300 to-gray-400'
          }`}
          style={{
            width: `${displayWidth}px`,
            height: `${displayHeight}px`,
          }}
        />
      </div>
      {/* 比例标签 */}
      <span className={`text-xs font-medium mt-1 ${
        isSelected ? 'text-primary-600' : 'text-gray-600'
      }`}>
        {ratio.label}
      </span>
      {/* 尺寸信息 */}
      <span className="text-[10px] text-gray-400 mt-0.5">
        {ratio.width}×{ratio.height}
      </span>
    </button>
  )
}

export function ImageSettingsPanel({ 
  initialRatio = '1:1',
  initialCount = 1,
  onRatioChange,
  onCountChange
}: ImageSettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedQuality, setSelectedQuality] = useState('high')
  const [selectedClarity, setSelectedClarity] = useState('high')
  const [selectedRatio, setSelectedRatio] = useState(initialRatio)
  const [selectedCount, setSelectedCount] = useState(initialCount)
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  // 处理外部点击关闭
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        panelRef.current && 
        !panelRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // 获取当前选中的比例选项
  const currentRatio = ratioOptions.find(r => r.id === selectedRatio) || ratioOptions[0]
  const currentCount = countOptions.find(c => c.value === selectedCount) || countOptions[0]

  // 处理比例选择
  const handleRatioSelect = (ratio: RatioOption) => {
    setSelectedRatio(ratio.id)
    onRatioChange?.(ratio)
  }

  // 处理张数选择
  const handleCountSelect = (count: CountOption) => {
    setSelectedCount(count.value)
    onCountChange?.(count)
  }

  return (
    <div className="relative inline-block">
      {/* 触发器按钮 */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm hover:bg-gray-100 transition-all"
      >
        <Settings className="w-4 h-4 text-primary-500" />
        <span className="text-gray-700 font-medium">
          {currentRatio.label}
        </span>
        <div className="w-px h-4 bg-gray-300"></div>
        <span className="text-gray-600">
          {currentCount.name}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* 设置面板 */}
      {isOpen && (
        <div
          ref={panelRef}
          className="absolute bottom-full left-0 mb-2 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 p-5 z-50"
        >
          {/* 面板标题 */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <ImageIcon className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">图片设置</h3>
            </div>
          </div>

          <div className="space-y-5">
            {/* 图像质量 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">图像质量</span>
                <span className="text-xs text-gray-400">影响生成速度和效果</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {qualityOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedQuality(option.id)}
                    className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                      selectedQuality === option.id
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 清晰度 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">清晰度</span>
                <span className="text-xs text-gray-400">调整画面锐利程度</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {clarityOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedClarity(option.id)}
                    className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                      selectedClarity === option.id
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 图片尺寸（比例） */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">图片尺寸</span>
                <span className="text-xs text-gray-400">选择输出比例</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {ratioOptions.map((ratio) => (
                  <RatioVisualizer
                    key={ratio.id}
                    ratio={ratio}
                    isSelected={selectedRatio === ratio.id}
                    onClick={() => handleRatioSelect(ratio)}
                  />
                ))}
              </div>
            </div>

            {/* 图片张数 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">图片张数</span>
                <span className="text-xs text-gray-400">一次生成多张</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {countOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleCountSelect(option)}
                    className={`py-2 px-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                      selectedCount === option.value
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-0.5">
                      {Array.from({ length: option.value }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-3 rounded-sm ${
                            selectedCount === option.value ? 'bg-white/80' : 'bg-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span>{option.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 底部提示 */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              提示：高质量设置会增加生成时间，建议根据实际需求选择
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// 导出类型
export type { RatioOption, CountOption, QualityOption, ClarityOption }
