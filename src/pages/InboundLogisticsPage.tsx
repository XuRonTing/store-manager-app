import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Truck, Package, Clock, CheckCircle, Search, AlertCircle, RefreshCw, RotateCcw, X } from 'lucide-react'
import type { PageKey } from '../App'

type LogisticsTab = 'all' | 'pending' | 'transporting' | 'delivered' | 'confirmed' | 'aftersale'

const statusTabs: { key: LogisticsTab; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待发货' },
  { key: 'transporting', label: '运输中' },
  { key: 'delivered', label: '已到货' },
  { key: 'confirmed', label: '已确收' },
  { key: 'aftersale', label: '售后中' },
]

type LogisticsItemStatus = '待发货' | '运输中' | '已到货' | '已确收' | '售后中'

const statusConfig: Record<LogisticsItemStatus, { color: string; bg: string; icon: typeof Truck }> = {
  '待发货': { color: 'text-zinc-600', bg: 'bg-zinc-100', icon: Clock },
  '运输中': { color: 'text-blue-600', bg: 'bg-blue-50', icon: Truck },
  '已到货': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  '已确收': { color: 'text-indigo-600', bg: 'bg-indigo-50', icon: CheckCircle },
  '售后中': { color: 'text-orange-600', bg: 'bg-orange-50', icon: AlertCircle },
}

interface InboundLogistics {
  id: string
  product: string
  qty: number
  logisticsNo: string
  company: string
  status: LogisticsItemStatus
  departure: string
  arrival?: string
  estimatedTime: string
  updateTime: string
}

const mockLogistics: InboundLogistics[] = [
  { id: 'WL20260327001', product: '永生花配件', qty: 40, logisticsNo: 'SF8877665544', company: '顺丰速运', status: '待发货', departure: '浙江义乌', estimatedTime: '-', updateTime: '03-27 10:00' },
  { id: 'WL20260326002', product: '玫瑰花束', qty: 20, logisticsNo: 'SF9988776655', company: '顺丰速运', status: '运输中', departure: '云南昆明', estimatedTime: '03-28', updateTime: '03-26 08:00' },
  { id: 'WL20260325003', product: '百合花束', qty: 15, logisticsNo: 'JD0011223344', company: '京东物流', status: '运输中', departure: '广东广州', estimatedTime: '03-27', updateTime: '03-25 14:30' },
  { id: 'WL20260324004', product: '兰花盆栽', qty: 8, logisticsNo: 'ZT5566778899', company: '中通快递', status: '运输中', departure: '福建漳州', estimatedTime: '03-27', updateTime: '03-24 10:15' },
  { id: 'WL20260323005', product: '永生花礼盒', qty: 30, logisticsNo: 'SF1122334455', company: '顺丰速运', status: '已到货', departure: '浙江义乌', arrival: '2026-03-25', estimatedTime: '-', updateTime: '03-25 16:00' },
  { id: 'WL20260322006', product: '多肉盆栽', qty: 50, logisticsNo: 'YT6677889900', company: '圆通速递', status: '已到货', departure: '山东青州', arrival: '2026-03-24', estimatedTime: '-', updateTime: '03-24 11:20' },
  { id: 'WL20260321007', product: '薰衣草花束', qty: 25, logisticsNo: 'YD3344556677', company: '韵达快递', status: '已到货', departure: '新疆伊犁', arrival: '2026-03-23', estimatedTime: '-', updateTime: '03-23 09:00' },
  { id: 'WL20260320008', product: '玫瑰花束', qty: 10, logisticsNo: 'SF4455667788', company: '顺丰速运', status: '已确收', departure: '云南昆明', arrival: '2026-03-22', estimatedTime: '-', updateTime: '03-22 15:00' },
  { id: 'WL20260319009', product: '百合花束', qty: 20, logisticsNo: 'JD5566778800', company: '京东物流', status: '已确收', departure: '广东广州', arrival: '2026-03-21', estimatedTime: '-', updateTime: '03-21 10:30' },
  { id: 'WL20260318010', product: '盆栽组合', qty: 5, logisticsNo: 'ZT6677889900', company: '中通快递', status: '售后中', departure: '福建漳州', arrival: '2026-03-20', estimatedTime: '-', updateTime: '03-20 14:00' },
]

export default function InboundLogisticsPage({ goBack, navigate }: { goBack: () => void; navigate: (page: PageKey, params?: Record<string, unknown>) => void }) {
  const [activeTab, setActiveTab] = useState<LogisticsTab>('all')
  const [searchText, setSearchText] = useState('')
  const [list, setList] = useState(mockLogistics)
  const [confirmModal, setConfirmModal] = useState<{ id: string; product: string } | null>(null)
  const [afterSaleModal, setAfterSaleModal] = useState<{ id: string; product: string; logisticsNo: string } | null>(null)

  const tabStatusMap: Record<string, LogisticsItemStatus | undefined> = {
    pending: '待发货', transporting: '运输中', delivered: '已到货', confirmed: '已确收', aftersale: '售后中',
  }

  const filtered = list.filter(item => {
    const targetStatus = tabStatusMap[activeTab]
    if (targetStatus && item.status !== targetStatus) return false
    if (searchText && !item.product.includes(searchText) && !item.logisticsNo.includes(searchText)) return false
    return true
  })

  const tabCount = (key: LogisticsTab) => {
    if (key === 'all') return list.length
    const target = tabStatusMap[key]
    return target ? list.filter(i => i.status === target).length : 0
  }

  const handleConfirmReceipt = () => {
    if (!confirmModal) return
    setList(prev => prev.map(item =>
      item.id === confirmModal.id ? { ...item, status: '已确收' as const } : item
    ))
    setConfirmModal(null)
  }

  const handleAfterSale = (type: '补发' | '重发') => {
    if (!afterSaleModal) return
    setAfterSaleModal(null)
    navigate('after-sales-form', {
      logisticsNo: afterSaleModal.logisticsNo,
      product: afterSaleModal.product,
      afterSaleType: type,
    })
  }

  return (
    <div className="page-container">
      <PageHeader title="到货物流" onBack={goBack} />

      <div className="px-4">
        {/* 搜索 */}
        <div className="relative mb-3">
          <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索商品或物流单号"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            className="age-input pl-12"
          />
        </div>

        {/* Tab */}
        <div className="flex gap-1 py-3 overflow-x-auto">
          {statusTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 rounded-xl text-base font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {tab.label}
              <span className="ml-1 text-sm opacity-80">({tabCount(tab.key)})</span>
            </button>
          ))}
        </div>

        {/* 列表 */}
        <div className="space-y-3 pb-4">
          {filtered.map(item => {
            const cfg = statusConfig[item.status]
            const Icon = cfg.icon
            const canConfirm = item.status === '运输中' || item.status === '已到货'
            return (
              <div key={item.id} className="age-card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg}`}>
                      <Icon size={22} className={cfg.color} />
                    </div>
                    <span className="text-lg font-bold">{item.product}</span>
                    <span className="text-base text-muted-foreground">x{item.qty}</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-bold ${cfg.bg} ${cfg.color}`}>
                    <Icon size={14} />
                    {item.status}
                  </span>
                </div>

                <div className="space-y-2 text-base">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">物流单号</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{item.logisticsNo}</span>
                      <button className="text-primary font-semibold text-sm">复制</button>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">物流公司</span>
                    <span className="font-semibold">{item.company}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">发货地</span>
                    <span className="font-semibold">{item.departure}</span>
                  </div>
                  {(item.status === '已到货' || item.status === '已确收' || item.status === '售后中') && item.arrival && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">到货时间</span>
                      <span className="font-semibold text-green-600">{item.arrival}</span>
                    </div>
                  )}
                  {item.status === '运输中' && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">预计到达</span>
                      <span className="font-semibold text-blue-600">{item.estimatedTime}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">最近更新</span>
                    <span className="text-sm text-muted-foreground">{item.updateTime}</span>
                  </div>
                </div>

                {canConfirm && (
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setConfirmModal({ id: item.id, product: item.product })}
                      className="flex-1 py-2.5 bg-green-600 text-white rounded-xl text-base font-bold active:bg-green-700 transition-colors flex items-center justify-center gap-1"
                    >
                      <CheckCircle size={18} />
                      确认收货
                    </button>
                    <button
                      onClick={() => setAfterSaleModal({ id: item.id, product: item.product, logisticsNo: item.logisticsNo })}
                      className="flex-1 py-2.5 bg-orange-500 text-white rounded-xl text-base font-bold active:bg-orange-600 transition-colors flex items-center justify-center gap-1"
                    >
                      <AlertCircle size={18} />
                      发起售后
                    </button>
                  </div>
                )}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">暂无物流信息</div>
          )}
        </div>
      </div>

      {/* 确认收货弹窗 */}
      {confirmModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">确认收货</h3>
              <button onClick={() => setConfirmModal(null)} className="text-muted-foreground"><X size={24} /></button>
            </div>
            <p className="text-base text-muted-foreground">
              确认收到 <span className="font-bold text-foreground">{confirmModal.product}</span> 的货物吗？确认后状态将变更为"已确收"。
            </p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmModal(null)} className="flex-1 py-3 bg-secondary rounded-xl text-base font-bold active:bg-secondary/80 transition-colors">取消</button>
              <button onClick={handleConfirmReceipt} className="flex-1 py-3 bg-green-600 text-white rounded-xl text-base font-bold active:bg-green-700 transition-colors">确认</button>
            </div>
          </div>
        </div>
      )}

      {/* 发起售后弹窗 */}
      {afterSaleModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">发起售后</h3>
              <button onClick={() => setAfterSaleModal(null)} className="text-muted-foreground"><X size={24} /></button>
            </div>
            <p className="text-base text-muted-foreground">
              为 <span className="font-bold text-foreground">{afterSaleModal.product}</span> 选择售后类型：
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleAfterSale('补发')}
                className="w-full flex items-center gap-3 p-4 bg-blue-50 rounded-xl active:bg-blue-100 transition-colors"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                  <RefreshCw size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <div className="text-lg font-bold text-blue-700">补发</div>
                  <div className="text-sm text-blue-600">商品缺失，需补发部分货物</div>
                </div>
              </button>
              <button
                onClick={() => handleAfterSale('重发')}
                className="w-full flex items-center gap-3 p-4 bg-orange-50 rounded-xl active:bg-orange-100 transition-colors"
              >
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                  <RotateCcw size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <div className="text-lg font-bold text-orange-700">重发</div>
                  <div className="text-sm text-orange-600">商品损坏/错误，需重新发货</div>
                </div>
              </button>
            </div>
            <button onClick={() => setAfterSaleModal(null)} className="w-full py-3 bg-secondary rounded-xl text-base font-bold active:bg-secondary/80 transition-colors">取消</button>
          </div>
        </div>
      )}
    </div>
  )
}
