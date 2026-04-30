interface PromptInputProps {
  value: string
  onChange: (value: string) => void
}

export function PromptInput({ value, onChange }: PromptInputProps) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="描述你想要生成的图片，例如：一只橘色虎斑猫坐在窗台上晒太阳，阳光透过窗户洒在猫身上，写实风格，4K 高清"
        className="input-base min-h-[150px] resize-y"
        rows={5}
      />
      <div className="mt-2 text-sm text-gray-500">
        提示：描述越详细，生成效果越好。包含主体、环境、风格、光线等元素。
      </div>
    </div>
  )
}
