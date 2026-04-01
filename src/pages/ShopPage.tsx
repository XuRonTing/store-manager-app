import { useState } from 'react'
import { Search, ShoppingCart, Store, Radio, Share2, ChevronRight, Minus, Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type ShopTab = 'live' | 'shelf'

const liveProducts = [
  { id: 'lp1', name: '红玫瑰花束', price: 149, originalPrice: 199, stock: 45, image: '🌹', desc: '精选A级红玫瑰11朵，配尤加利叶', specs: ['小型(9朵)', '大型(11朵)', '豪华(19朵)'] },
  { id: 'lp2', name: '粉色百合花束', price: 168, originalPrice: 218, stock: 22, image: '🌷', desc: '香水百合5枝，清新淡雅', specs: ['标准(3枝)', '豪华(5枝)'] },
  { id: 'lp3', name: '永生花礼盒', price: 399, originalPrice: 499, stock: 15, image: '🎁', desc: '厄瓜多尔进口永生花，保值3年', specs: ['方形礼盒', '心形礼盒'] },
  { id: 'lp4', name: '向日葵花束', price: 88, originalPrice: 128, stock: 30, image: '🌻', desc: '活力向日葵3枝，搭配绿叶', specs: ['标准', '豪华'] },
  { id: 'lp5', name: '混色康乃馨', price: 68, originalPrice: 98, stock: 50, image: '🌺', desc: '多色康乃馨10枝，适合送长辈', specs: ['10枝', '20枝'] },
]

const shelfProducts = [
  { id: 'sp1', name: '兰花盆栽', price: 356, originalPrice: 456, stock: 8, image: '🪴', desc: '蝴蝶兰盆栽，带陶瓷花盆', specs: ['单株', '双株'] },
  { id: 'sp2', name: '多肉组合盆', price: 128, originalPrice: 168, stock: 23, image: '🪴', desc: '精选5款多肉植物组合', specs: ['小号', '大号'] },
  { id: 'sp3', name: '薰衣草干花束', price: 58, originalPrice: 78, stock: 40, image: '💜', desc: '普罗旺斯薰衣草，自然风干', specs: ['单束', '三束装'] },
  { id: 'sp4', name: '花瓶套装', price: 198, originalPrice: 258, stock: 12, image: '🏺', desc: '北欧简约风格玻璃花瓶', specs: ['小号', '中号', '大号'] },
  { id: 'sp5', name: '园艺工具套装', price: 89, originalPrice: 129, stock: 35, image: '🧰', desc: '含铲子、喷壶、剪刀等6件套', specs: ['基础款', '豪华款'] },
]

export default function ShopPage({ goBack, navigate }: { goBack: () => void; navigate: (page: string, params?: Record<string, unknown>) => void }) {
  const [activeTab, setActiveTab] = useState<ShopTab>('live')
  const [searchText, setSearchText] = useState('')

  const products = activeTab === 'live' ? liveProducts : shelfProducts
  const filtered = products.filter(p => p.name.includes(searchText))

  return (
    <div className="page-container">
      <PageHeader title="商品管理" onBack={goBack} />

      <div className="px-4">
        {/* 搜索 */}
        <div className="relative mb-4">
          <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索商品名称"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            className="age-input pl-12"
          />
        </div>

        {/* Tab 切换 */}
        <div className="flex gap-1 mb-4 p-1 bg-secondary rounded-2xl">
          {([
            { key: 'live' as ShopTab, label: '直播商品', icon: Radio },
            { key: 'shelf' as ShopTab, label: '货架商品', icon: Store },
          ]).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-lg font-bold transition-all ${
                activeTab === key
                  ? 'bg-card text-primary shadow-sm'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon size={22} />
              {label}
            </button>
          ))}
        </div>

        {/* 商品数量 */}
        <div className="text-base text-muted-foreground mb-3">
          共 {filtered.length} 件商品
        </div>

        {/* 商品列表 */}
        <div className="space-y-3">
          {filtered.map(product => (
            <button
              key={product.id}
              onClick={() => navigate('product-detail', { productId: product.id, source: activeTab })}
              className="age-card w-full text-left active:bg-secondary/30"
            >
              <div className="flex gap-4">
                {/* 商品图 */}
                <div className="w-24 h-24 bg-secondary/60 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                  {product.image}
                </div>
                {/* 信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold truncate pr-2">{product.name}</h3>
                    <span className={`text-sm px-2 py-0.5 rounded flex-shrink-0 ${
                      product.stock > 20 ? 'bg-green-100 text-green-700' :
                      product.stock > 5 ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      库存{product.stock}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.desc}</p>
                  <div className="flex items-end justify-between mt-2">
                    <div>
                      <span className="text-2xl font-bold text-primary">¥{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through ml-2">¥{product.originalPrice}</span>
                      )}
                    </div>
                    <ChevronRight size={22} className="text-muted-foreground" />
                  </div>
                </div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">
              未找到相关商品
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
