import { useState } from 'react'
import { Search, Package, Truck, CheckCircle, AlertCircle, ChevronRight, CircleDot } from 'lucide-react'
import type { PageKey } from '../App'

interface OrderPageProps {
  navigate: (page: PageKey, params?: Record<string, unknown>) => void
  initialTab?: number
}

type OrderStatus = '全部' | '待核销' | '待发货' | '待收货' | '已完成' | '售后'

const statusTabs: OrderStatus[] = ['全部', '待核销', '待发货', '待收货', '已完成', '售后']

interface Order {
  id: string
  user: string
  avatar: string
  amount: number
  status: OrderStatus
  type: '直播' | '商城'
  items: string
  time: string
}

const mockOrders: Order[] = [
  { id: 'DD20260325001', user: '张秀英', avatar: '👩', amount: 298, status: '待核销', type: '直播', items: '玫瑰花束x2', time: '03-25 14:32' },
  { id: 'DD20260325002', user: '李大爷', avatar: '👨', amount: 168, status: '待核销', type: '直播', items: '多肉盆栽x1', time: '03-25 15:18' },
  { id: 'DD20260325003', user: '赵阿姨', avatar: '👩', amount: 88, status: '待核销', type: '商城', items: '永生花x1', time: '03-25 16:00' },
  { id: 'DD20260324003', user: '孙大爷', avatar: '👴', amount: 520, status: '待核销', type: '商城', items: '百合花束x3', time: '03-24 10:05' },
  { id: 'DD20260324004', user: '王奶奶', avatar: '👵', amount: 88, status: '待收货', type: '直播', items: '永生花x1', time: '03-24 16:22' },
  { id: 'DD20260323005', user: '刘大爷', avatar: '👴', amount: 356, status: '待发货', type: '直播', items: '兰花盆栽x2', time: '03-23 20:10' },
  { id: 'DD20260323006', user: '陈秀芳', avatar: '👩', amount: 199, status: '已完成', type: '商城', items: '薰衣草花束x1', time: '03-23 11:45' },
  { id: 'DD20260322007', user: '周大爷', avatar: '👴', amount: 420, status: '售后', type: '直播', items: '盆栽组合x1', time: '03-22 19:30' },
]

const statusConfig: Record<string, { color: string; bg: string; icon: typeof Package }> = {
  '待核销': { color: 'text-red-600', bg: 'bg-red-50', icon: CircleDot },
  '待发货': { color: 'text-orange-600', bg: 'bg-orange-50', icon: Package },
  '待收货': { color: 'text-blue-600', bg: 'bg-blue-50', icon: Truck },
  '已完成': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  '售后': { color: 'text-purple-600', bg: 'bg-purple-50', icon: AlertCircle },
}

export default function OrderPage({ navigate, initialTab }: OrderPageProps) {
  const [activeStatus, setActiveStatus] = useState(initialTab ?? 0)
  const [searchText, setSearchText] = useState('')

  const filtered = mockOrders.filter(o => {
    if (statusTabs[activeStatus] !== '全部' && o.status !== statusTabs[activeStatus]) return false
    if (searchText && !o.user.includes(searchText) && !o.id.includes(searchText)) return false
    return true
  })

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="px-4 py-3">
          <h1 className="text-2xl font-bold mb-3">订单管理</h1>
          {/* 搜索栏 */}
          <div className="relative">
            <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索订单号或用户名"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="age-input pl-12"
            />
          </div>
        </div>
      </header>

      <div className="px-4">
        {/* 状态筛选 */}
        <div className="flex gap-1 overflow-x-auto py-3">
          {statusTabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveStatus(i)}
              className={`px-5 py-2.5 rounded-xl text-base font-semibold whitespace-nowrap transition-all ${
                activeStatus === i
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 订单列表 */}
        <div className="space-y-3">
          {filtered.map(order => {
            const cfg = statusConfig[order.status]
            const Icon = cfg.icon
            return (
              <button
                key={order.id}
                onClick={() => navigate('order-detail', { orderId: order.id })}
                className="age-card w-full text-left active:bg-secondary/30"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{order.avatar}</span>
                    <div>
                      <div className="text-lg font-bold">{order.user}</div>
                      <div className="text-sm text-muted-foreground">{order.time} · {order.type}</div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 px-3 py-1.5 rounded-lg ${cfg.bg}`}>
                    <Icon size={18} className={cfg.color} />
                    <span className={`text-base font-bold ${cfg.color}`}>{order.status}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base text-muted-foreground">{order.items}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">¥{order.amount}</span>
                    <ChevronRight size={20} className="text-muted-foreground" />
                  </div>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">
              暂无相关订单
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
