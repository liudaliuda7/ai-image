import { Heart, Eye, MoreHorizontal } from 'lucide-react'

interface ImageCard {
  id: string
  image: string
  title: string
  author: string
  authorAvatar: string
  likes: number
  views: number
  tags: string[]
}

export function ImageGrid() {
  const mockImages: ImageCard[] = [
    {
      id: '1',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20cyberpunk%20city%20neon%20lights%20futuristic%20architecture&image_size=square_hd',
      title: '赛博朋克城市夜景',
      author: '创意设计师',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20professional%20designer%20icon&image_size=square',
      likes: 1245,
      views: 8920,
      tags: ['赛博朋克', '城市', '夜景'],
    },
    {
      id: '2',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20anime%20girl%20cherry%20blossom%20spring%20beautiful&image_size=square_hd',
      title: '樱花树下的少女',
      author: '二次元画师',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20anime%20artist%20icon&image_size=square',
      likes: 3256,
      views: 15680,
      tags: ['动漫', '樱花', '少女'],
    },
    {
      id: '3',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=majestic%20mountain%20landscape%20sunrise%20golden%20hour%20nature&image_size=square_hd',
      title: '日出金山',
      author: '风景摄影',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20nature%20photographer%20icon&image_size=square',
      likes: 2189,
      views: 12350,
      tags: ['风景', '日出', '自然'],
    },
    {
      id: '4',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stylish%20fashion%20model%20modern%20urban%20style%20portrait&image_size=square_hd',
      title: '都市时尚',
      author: '时尚达人',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20fashion%20stylist%20icon&image_size=square',
      likes: 1876,
      views: 9870,
      tags: ['时尚', '人像', '都市'],
    },
    {
      id: '5',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fantasy%20dragon%20flying%20over%20castle%20medieval%20epic&image_size=square_hd',
      title: '巨龙与城堡',
      author: '幻想画师',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20fantasy%20artist%20icon&image_size=square',
      likes: 4521,
      views: 23650,
      tags: ['奇幻', '龙', '城堡'],
    },
    {
      id: '6',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20coffee%20shop%20interior%20warm%20lighting%20aesthetic&image_size=square_hd',
      title: '温馨咖啡馆',
      author: '生活美学',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20lifestyle%20designer%20icon&image_size=square',
      likes: 1567,
      views: 7890,
      tags: ['室内', '温馨', '咖啡馆'],
    },
    {
      id: '7',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=galaxy%20space%20nebula%20stars%20cosmic%20beautiful%20universe&image_size=square_hd',
      title: '星际漫游',
      author: '宇宙探索者',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20space%20explorer%20icon&image_size=square',
      likes: 3892,
      views: 19870,
      tags: ['太空', '星云', '宇宙'],
    },
    {
      id: '8',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20fluffy%20cat%20playing%20with%20yarn%20ball%20adorable&image_size=square_hd',
      title: '可爱的猫咪',
      author: '宠物爱好者',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20pet%20lover%20icon&image_size=square',
      likes: 5234,
      views: 28960,
      tags: ['宠物', '猫咪', '可爱'],
    },
    {
      id: '9',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20japanese%20temple%20autumn%20leaves%20serene%20peaceful&image_size=square_hd',
      title: '秋日古寺',
      author: '东方美学',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20oriental%20artist%20icon&image_size=square',
      likes: 2789,
      views: 14560,
      tags: ['古风', '寺庙', '秋天'],
    },
    {
      id: '10',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20architecture%20building%20minimalist%20design%20white&image_size=square_hd',
      title: '极简建筑',
      author: '建筑设计师',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20architect%20icon&image_size=square',
      likes: 1345,
      views: 6780,
      tags: ['建筑', '极简', '现代'],
    },
    {
      id: '11',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=underwater%20world%20coral%20reef%20fish%20ocean%20colorful&image_size=square_hd',
      title: '海底世界',
      author: '海洋探索',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20ocean%20explorer%20icon&image_size=square',
      likes: 3123,
      views: 16780,
      tags: ['海洋', '珊瑚', '鱼'],
    },
    {
      id: '12',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20art%20colorful%20geometric%20shapes%20modern%20painting&image_size=square_hd',
      title: '几何抽象',
      author: '抽象艺术家',
      authorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20abstract%20artist%20icon&image_size=square',
      likes: 1876,
      views: 8920,
      tags: ['抽象', '几何', '艺术'],
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">精选推荐</h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          查看更多 →
        </button>
      </div>

      <div className="grid grid-cols-6 gap-4">
        {mockImages.map((image) => (
          <div
            key={image.id}
            className="group cursor-pointer"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-1 text-white/90 hover:text-white transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-xs">{image.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-white/90 hover:text-white transition-colors">
                        <Eye className="w-4 h-4" />
                        <span className="text-xs">{image.views}</span>
                      </button>
                    </div>
                    <button className="p-1 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-primary-600 transition-colors">
                {image.title}
              </h3>
              <div className="flex items-center space-x-2">
                <img
                  src={image.authorAvatar}
                  alt={image.author}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-xs text-gray-500 truncate">{image.author}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {image.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
