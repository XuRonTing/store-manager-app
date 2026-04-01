import PageHeader from '../components/PageHeader'
import { Package, CheckCircle, Clock, AlertTriangle, AlertOctagon } from 'lucide-react'
import type { PageKey } from '../App'

const inventoryItems = [
  { id: '1', name: '玫瑰花束（红）', sku: 'HRG-L', stock: 45, pending: 12, verified: 156, status: '充足' },
  { id: '2', name: '百合花束（白）', sku: 'BHH-L', stock: 8, pending: 5, verified: 89, status: '偏低' },
  { id: '3', name: '多肉盆栽', sku: 'DRP-M', stock: 23, pending: 8, verified: 67, status: '充足' },
  { id: '4', name: '兰花盆栽', sku: 'LHP-L', stock: 3, pending: 2, verified: 42, status: '紧张' },
  { id: '5', name: '薰衣草花束', sku: 'XCC-M', stock: 18, pending: 6, verified: 38, status: '充足' },
  { id: '6', name: '永生花礼盒', sku: 'YSH-S', stock: 0, pending: 3, verified: 24, status: '缺货' },
]

const statusConfig: Record<string, { color: string; bg: string; icon: typeof Package }> = {
  '充足': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  '偏低': { color: 'text-orange-600', bg: 'bg-orange-50', icon: Clock },
  '紧张': { color: 'text-red-600', bg: 'bg-red-50', icon: AlertTriangle },
  '缺货': { color: 'text-red-700', bg: 'bg-red-100', icon: AlertTriangle },
}

export default function InventoryPage({ goBack, navigate }: { goBack: () => void; navigate?: (page: PageKey, params?: Record<string, unknown>) => void }) {
  return (
    <div className="page-container">
      <PageHeader title="库存查看" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 库存预警 */}
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200/50 rounded-2xl">
          <AlertOctagon size={24} className="text-red-500 flex-shrink-0" />
          <div>
            <div className="text-lg font-bold text-red-700">库存预警</div>
            <div className="text-base text-red-600/80 mt-0.5">
              <span className="font-bold text-red-700">兰花盆栽</span> 库存紧张(3件)、<span className="font-bold text-red-700">永生花礼盒</span> 已缺货，请尽快补货
            </div>
          </div>
        </div>

        {/* 库存汇总 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">库存汇总</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
              <Package size={24} className="text-primary mb-1" />
              <span className="text-2xl font-bold">97</span>
              <span className="text-sm text-muted-foreground">当前库存</span>
            </div>
            <button onClick={() => navigate('inventory-orders', { productId: 'all', productName: '全部商品', verifyStatus: 'pending' })} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl active:bg-orange-50 transition-colors">
              <Clock size={24} className="text-orange-500 mb-1" />
              <span className="text-2xl font-bold">36</span>
              <span className="text-sm text-muted-foreground">待核销</span>
            </button>
            <button onClick={() => navigate('inventory-orders', { productId: 'all', productName: '全部商品', verifyStatus: 'verified' })} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl active:bg-green-50 transition-colors">
              <CheckCircle size={24} className="text-green-600 mb-1" />
              <span className="text-2xl font-bold">416</span>
              <span className="text-sm text-muted-foreground">已核销</span>
            </button>
          </div>
        </div>

        {/* 商品库存列表 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">商品明细</h3>
          <div className="space-y-3">
            {inventoryItems.map(item => {
              const cfg = statusConfig[item.status]
              const Icon = cfg.icon
              return (
                <div key={item.id} className="p-4 bg-secondary/60 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg}`}>
                        <Icon size={22} className={cfg.color} />
                      </div>
                      <div>
                        <div className="text-lg font-bold">{item.name}</div>
                        <div className="text-sm text-muted-foreground">SKU: {item.sku}</div>
                      </div>
                    </div>
                    <span className={`text-base font-bold px-3 py-1 rounded-lg ${cfg.bg} ${cfg.color}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-white rounded-lg">
                      <div className="text-xl font-bold text-primary">{item.stock}</div>
                      <div className="text-xs text-muted-foreground">当前库存</div>
                    </div>
                    <button
                      onClick={() => navigate('inventory-orders', { productId: item.id, productName: item.name, verifyStatus: 'pending' })}
                      className="text-center p-2 bg-white rounded-lg active:bg-orange-50 transition-colors"
                    >
                      <div className="text-xl font-bold text-orange-600">{item.pending}</div>
                      <div className="text-xs text-muted-foreground">待核销</div>
                    </button>
                    <button
                      onClick={() => navigate('inventory-orders', { productId: item.id, productName: item.name, verifyStatus: 'verified' })}
                      className="text-center p-2 bg-white rounded-lg active:bg-green-50 transition-colors"
                    >
                      <div className="text-xl font-bold text-green-600">{item.verified}</div>
                      <div className="text-xs text-muted-foreground">已核销</div>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
