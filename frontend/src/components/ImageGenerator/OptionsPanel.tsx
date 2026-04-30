interface OptionsPanelProps {
  options: {
    size: string
    count: number
    style: string
  }
  onChange: (options: any) => void
}

export function OptionsPanel({ options, onChange }: OptionsPanelProps) {
  const sizes = [
    { value: '1024x1024', label: '方形 (1024×1024)' },
    { value: '1792x1024', label: '横向 (1792×1024)' },
    { value: '1024x1792', label: '纵向 (1024×1792)' },
  ]

  const styles = [
    { value: 'realistic', label: '写实风格' },
    { value: 'digital', label: '数字艺术' },
    { value: 'oil-painting', label: '油画风格' },
    { value: 'watercolor', label: '水彩风格' },
    { value: 'anime', label: '动漫风格' },
    { value: 'cyberpunk', label: '赛博朋克' },
  ]

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          图片尺寸
        </label>
        <select
          value={options.size}
          onChange={(e) => onChange({ ...options, size: e.target.value })}
          className="input-base"
        >
          {sizes.map((size) => (
            <option key={size.value} value={size.value}>
              {size.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          艺术风格
        </label>
        <select
          value={options.style}
          onChange={(e) => onChange({ ...options, style: e.target.value })}
          className="input-base"
        >
          {styles.map((style) => (
            <option key={style.value} value={style.value}>
              {style.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          生成数量
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="1"
            max="4"
            value={options.count}
            onChange={(e) => onChange({ ...options, count: parseInt(e.target.value) })}
            className="flex-1"
          />
          <span className="text-lg font-semibold text-gray-700 w-8 text-center">
            {options.count}
          </span>
        </div>
      </div>
    </div>
  )
}
