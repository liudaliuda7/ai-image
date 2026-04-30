import { RecommendCard } from './RecommendCard'

interface RecommendSectionProps {
  title?: string
  showViewMore?: boolean
}

// 示例数据
const recommendations = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=时尚杂志封面风格，一位优雅的商务女性站在城市背景前，专业摄影，高质感，4K%E9%AB%98%E6%B8%85&image_size=square',
    title: '时尚写真，高级感，人物设计，4K 高清',
    model: '全能图片模型V2',
    tags: ['时尚', '写真', '4K'],
    views: 12500,
    likes: 320,
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=圣诞节主题，可爱的驯鹿和圣诞树，水彩画风格，节日氛围，温馨可爱&image_size=square',
    title: '圣诞快乐，可爱插画风格，节日主题',
    model: '全能图片模型V2',
    tags: ['圣诞', '插画', '可爱'],
    views: 8900,
    likes: 450,
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=中国传统建筑，古风宫殿，红色金色配色，华丽装饰，宏伟壮观，传统艺术&image_size=square',
    title: '大型猫猫节气海报，新年主题',
    model: '全能图片模型V2',
    tags: ['中国风', '节日', '海报'],
    views: 15600,
    likes: 680,
  },
  {
    id: 4,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3D卡通风格，可爱的白色小狗穿着黄色衣服，像素风，Q版角色，游戏角色&image_size=square',
    title: 'Z-image 3D 卡通风格角色设计',
    model: '3D卡通模型',
    tags: ['3D', '卡通', '游戏'],
    views: 21000,
    likes: 920,
  },
  {
    id: 5,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=极简主义设计，绿色植物叶子，简约构图，自然清新，家居装饰风格，干净背景&image_size=square',
    title: 'Seedream 4.5 清新自然风格',
    model: 'Seedream',
    tags: ['清新', '自然', '简约'],
    views: 9800,
    likes: 280,
  },
  {
    id: 6,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=现代家居设计，木质地板，简约家具，产品展示，吸尘器产品，现代室内设计&image_size=square',
    title: '产品设计，现代简约，3D渲染',
    model: '全能图片模型V2',
    tags: ['产品', '简约', '3D'],
    views: 6700,
    likes: 150,
  },
  {
    id: 7,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=自然风景，开阔草原，宁静湖泊，壮丽天空，自然风光，摄影风格，4K高清&image_size=square',
    title: '汽车配件，简约设计，产品展示',
    model: '全能图片模型V2',
    tags: ['自然', '风景', '摄影'],
    views: 11200,
    likes: 360,
  },
]

export function RecommendSection({
  title = '来试试一键做同款',
  showViewMore = true,
}: RecommendSectionProps) {
  return (
    <section className="mt-12">
      {/* 标题栏 */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {showViewMore && (
          <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
            <span className="text-sm">查看更多</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* 卡片网格 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
        {recommendations.map((item) => (
          <RecommendCard
            key={item.id}
            image={item.image}
            title={item.title}
            model={item.model}
            tags={item.tags}
            views={item.views}
            likes={item.likes}
            onClick={() => {
              console.log('点击了推荐卡片:', item.title)
              // 可以在这里添加点击后的逻辑
            }}
          />
        ))}
      </div>
    </section>
  )
}
