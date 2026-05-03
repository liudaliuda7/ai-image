import { useState, useEffect, useRef, useCallback } from 'react'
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
  displayName: string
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

// 图片张数选项（只显示数字）
const countOptions: CountOption[] = [
  { id: '1', name: '1', displayName: '1', value: 1 },
  { id: '2', name: '2', displayName: '2', value: 2 },
  { id: '3', name: '3', displayName: '3', value: 3 },
  { id: '4', name: '4', displayName: '4', value: 4 },
]

interface ImageSettingsPanelProps {
  initialRatio?: string
  initialCount?: number
  onRatioChange?: (ratio: RatioOption) => void
  onCountChange?: (count: CountOption) => void
}

// 可视化比例矩形组件 - 缩小0.6倍
function RatioVisualizer({ ratio, isSelected, onClick }: { 
  ratio: RatioOption
  isSelected: boolean
  onClick: () => void 
}) {
  const maxSize = 28
  let displayWidth: number
  let displayHeight: number

  if (ratio.widthRatio === ratio.heightRatio) {
    displayWidth = maxSize
    displayHeight = maxSize
  } else if (ratio.widthRatio > ratio.heightRatio) {
    displayWidth = maxSize
    displayHeight = Math.round((ratio.heightRatio / ratio.widthRatio) * maxSize)
  } else {
    displayHeight = maxSize
    displayWidth = Math.round((ratio.widthRatio / ratio.heightRatio) * maxSize)
  }

  return (
    <button
      onClick={onClick}
      type="button"
      className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all ${
        isSelected
          ? 'bg-white text-black shadow-sm border border-gray-200'
          : 'text-gray-700 border border-transparent hover:bg-gray-100'
      }`}
      style={{ backgroundColor: isSelected ? undefined : '#f3f4f6' }}
    >
      <div className="flex items-center justify-center h-10 w-10">
        <div
          className={`rounded transition-all ${
            isSelected 
              ? 'bg-gradient-to-br from-gray-600 to-gray-800 shadow-sm' 
              : 'bg-gradient-to-br from-gray-300 to-gray-400'
          }`}
          style={{
            width: `${displayWidth}px`,
            height: `${displayHeight}px`,
          }}
        />
      </div>
      <span className={`text-xs font-medium mt-1 ${
        isSelected ? 'text-black' : 'text-gray-700'
      }`}>
        {ratio.label}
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
  const [panelStyle, setPanelStyle] = useState<{ top?: number; bottom?: number }>({})
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // 计算面板位置
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return
    
    const trigger = triggerRef.current
    const triggerRect = trigger.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const panelMaxHeight = 400

    const spaceAbove = triggerRect.top
    const spaceBelow = viewportHeight - triggerRect.bottom

    if (spaceAbove >= panelMaxHeight) {
      setPanelStyle({ bottom: window.innerHeight - triggerRect.top + 8 })
    } else if (spaceBelow >= panelMaxHeight) {
      setPanelStyle({ top: triggerRect.bottom + 8 })
    } else {
      if (spaceAbove > spaceBelow) {
        setPanelStyle({ bottom: window.innerHeight - triggerRect.top + 8 })
      } else {
        setPanelStyle({ top: triggerRect.bottom + 8 })
      }
    }
  }, [])

  // 处理外部点击关闭 - 修复：需要检查点击是否在面板内
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      
      // 如果点击在按钮内，让按钮的onClick处理
      if (triggerRef.current && triggerRef.current.contains(target)) {
        return
      }
      
      // 如果点击在面板内，不关闭
      if (panelRef.current && panelRef.current.contains(target)) {
        return
      }
      
      // 否则关闭面板
      setIsOpen(false)
    }

    // 使用 setTimeout 确保事件监听器在点击事件之后添加
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside)
    }, 0)
    
    return () => {
      clearTimeout(timer)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // 当面板打开时，计算位置并滚动到顶部
  useEffect(() => {
    if (isOpen) {
      calculatePosition()
      window.addEventListener('resize', calculatePosition)
      
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.scrollTop = 0
        }
      }, 10)
    } else {
      window.removeEventListener('resize', calculatePosition)
    }
    
    return () => {
      window.removeEventListener('resize', calculatePosition)
    }
  }, [isOpen, calculatePosition])

  const currentRatio = ratioOptions.find(r => r.id === selectedRatio) || ratioOptions[0]
  const currentCount = countOptions.find(c => c.value === selectedCount) || countOptions[0]

  const handleRatioSelect = (ratio: RatioOption) => {
    setSelectedRatio(ratio.id)
    onRatioChange?.(ratio)
  }

  const handleCountSelect = (count: CountOption) => {
    setSelectedCount(count.value)
    onCountChange?.(count)
  }

  // 处理按钮点击
  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsOpen(!isOpen)
  }

  return (
    <div className="relative inline-block">
      {/* 触发器按钮 */}
      <button
        ref={triggerRef}
        onClick={handleTriggerClick}
        type="button"
        className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm hover:bg-gray-100 transition-all"
      >
        <Settings className="w-4 h-4 text-primary-500" />
        <span className="text-gray-700 font-medium">
          {currentRatio.label}
        </span>
        <div className="w-px h-4 bg-gray-300"></div>
        <span className="text-gray-600">
          {currentCount.displayName}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* 设置面板 - 使用 fixed 定位确保在视口内 */}
      {isOpen && (
        <div
          ref={panelRef}
          className="fixed left-0 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 z-50"
          style={{
            ...panelStyle,
            marginLeft: triggerRef.current ? triggerRef.current.getBoundingClientRect().left : 0,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 面板标题 - 固定在顶部 */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100 bg-white rounded-t-2xl">
            <div className="flex items-center space-x-2">
              <ImageIcon className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900">图片设置</h3>
            </div>
          </div>

          {/* 可滚动内容区域 */}
          <div 
            ref={contentRef}
            className="overflow-y-auto p-5 bg-white"
            style={{ maxHeight: '300px' }}
          >
            <div className="space-y-5">
              {/* 图像质量 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">图像质量</span>
                  <span className="text-xs text-gray-400">影响生成速度和效果</span>
                </div>
                <div className="grid grid-cols-4 gap-2 p-2 rounded-xl" style={{ backgroundColor: '#f3f4f6' }}>
                  {qualityOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedQuality(option.id)
                      }}
                      type="button"
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                        selectedQuality === option.id
                          ? 'bg-white text-black shadow-sm border border-gray-200'
                          : 'text-gray-700 hover:bg-gray-100'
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
                <div className="grid grid-cols-4 gap-2 p-2 rounded-xl" style={{ backgroundColor: '#f3f4f6' }}>
                  {clarityOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedClarity(option.id)
                      }}
                      type="button"
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                        selectedClarity === option.id
                          ? 'bg-white text-black shadow-sm border border-gray-200'
                          : 'text-gray-700 hover:bg-gray-100'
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
                <div className="grid grid-cols-5 gap-2 p-2 rounded-xl" style={{ backgroundColor: '#f3f4f6' }}>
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
                <div className="grid grid-cols-4 gap-2 p-2 rounded-xl" style={{ backgroundColor: '#f3f4f6' }}>
                  {countOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCountSelect(option)
                      }}
                      type="button"
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                        selectedCount === option.value
                          ? 'bg-white text-black shadow-sm border border-gray-200'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-base font-semibold">{option.name}</span>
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
        </div>
      )}
    </div>
  )
}

export type { RatioOption, CountOption, QualityOption, ClarityOption }
