import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Clock, CheckCircle, ChevronRight, User, Package, Phone } from 'lucide-react'

type OrderVerifyStatus = 'pending' | 'verified'

interface InventoryOrdersPageProps {
  goBack: () => void
  productId?: string
  productName?: string
  verifyStatus?: string
}

const mockOrders: Record<string, {
  pending: { id: string; user: string; phone: string; phoneFull: string; qty: number; time: string; orderNo: string; product: string }[]
  verified: { id: string; user: string; phone: string; qty: number; time: string; orderNo: string; product: string }[]
}> = {
  all: {
    pending: [
      { id: 'p1', user: '张秀英', phone: '138****1234', phoneFull: '13812341234', qty: 2, time: '03-25 14:32', orderNo: 'DD20260325001', product: '玫瑰花束（红）' },
      { id: 'p2', user: '李大爷', phone: '139****5678', phoneFull: '13956785678', qty: 3, time: '03-25 15:18', orderNo: 'DD20260325002', product: '玫瑰花束（红）' },
      { id: 'p3', user: '赵阿姨', phone: '136****9012', phoneFull: '13690129012', qty: 1, time: '03-24 10:05', orderNo: 'DD20260324003', product: '玫瑰花束（红）' },
      { id: 'p4', user: '陈秀芳', phone: '133****2345', phoneFull: '13323452345', qty: 2, time: '03-24 16:22', orderNo: 'DD20260324004', product: '玫瑰花束（红）' },
      { id: 'p5', user: '孙大爷', phone: '135****7890', phoneFull: '13578907890', qty: 1, time: '03-24 11:30', orderNo: 'DD20260324005', product: '玫瑰花束（红）' },
      { id: 'p6', user: '周大爷', phone: '137****5544', phoneFull: '13755445544', qty: 3, time: '03-23 19:30', orderNo: 'DD20260323006', product: '玫瑰花束（红）' },
      { id: 'p10', user: '王奶奶', phone: '137****3456', phoneFull: '13734563456', qty: 2, time: '03-25 10:00', orderNo: 'DD20260325010', product: '百合花束（白）' },
      { id: 'p11', user: '赵阿姨', phone: '136****9012', phoneFull: '13690129012', qty: 3, time: '03-24 15:30', orderNo: 'DD20260324011', product: '百合花束（白）' },
    ],
    verified: [
      { id: 'v1', user: '王奶奶', phone: '137****3456', qty: 2, time: '03-25 09:00', orderNo: 'DD20260325007', product: '玫瑰花束（红）' },
      { id: 'v2', user: '刘大爷', phone: '135****7766', qty: 1, time: '03-24 14:20', orderNo: 'DD20260324008', product: '玫瑰花束（红）' },
      { id: 'v3', user: '陈秀芳', phone: '133****2345', qty: 4, time: '03-23 11:45', orderNo: 'DD20260323009', product: '玫瑰花束（红）' },
      { id: 'v10', user: '张秀英', phone: '138****1234', qty: 5, time: '03-24 09:15', orderNo: 'DD20260324012', product: '百合花束（白）' },
      { id: 'v11', user: '李大爷', phone: '139****5678', qty: 2, time: '03-23 16:00', orderNo: 'DD20260323013', product: '百合花束（白）' },
    ],
  },
  '1': {
    pending: [
      { id: 'p1', user: '张秀英', phone: '138****1234', phoneFull: '13812341234', qty: 2, time: '03-25 14:32', orderNo: 'DD20260325001', product: '玫瑰花束（红）' },
      { id: 'p2', user: '李大爷', phone: '139****5678', phoneFull: '13956785678', qty: 3, time: '03-25 15:18', orderNo: 'DD20260325002', product: '玫瑰花束（红）' },
      { id: 'p3', user: '赵阿姨', phone: '136****9012', phoneFull: '13690129012', qty: 1, time: '03-24 10:05', orderNo: 'DD20260324003', product: '玫瑰花束（红）' },
      { id: 'p4', user: '陈秀芳', phone: '133****2345', phoneFull: '13323452345', qty: 2, time: '03-24 16:22', orderNo: 'DD20260324004', product: '玫瑰花束（红）' },
      { id: 'p5', user: '孙大爷', phone: '135****7890', phoneFull: '13578907890', qty: 1, time: '03-24 11:30', orderNo: 'DD20260324005', product: '玫瑰花束（红）' },
      { id: 'p6', user: '周大爷', phone: '137****5544', phoneFull: '13755445544', qty: 3, time: '03-23 19:30', orderNo: 'DD20260323006', product: '玫瑰花束（红）' },
    ],
    verified: [
      { id: 'v1', user: '王奶奶', phone: '137****3456', qty: 2, time: '03-25 09:00', orderNo: 'DD20260325007', product: '玫瑰花束（红）' },
      { id: 'v2', user: '刘大爷', phone: '135****7766', qty: 1, time: '03-24 14:20', orderNo: 'DD20260324008', product: '玫瑰花束（红）' },
      { id: 'v3', user: '陈秀芳', phone: '133****2345', qty: 4, time: '03-23 11:45', orderNo: 'DD20260323009', product: '玫瑰花束（红）' },
    ],
  },
  '2': {
    pending: [
      { id: 'p10', user: '王奶奶', phone: '137****3456', phoneFull: '13734563456', qty: 2, time: '03-25 10:00', orderNo: 'DD20260325010', product: '百合花束（白）' },
      { id: 'p11', user: '赵阿姨', phone: '136****9012', phoneFull: '13690129012', qty: 3, time: '03-24 15:30', orderNo: 'DD20260324011', product: '百合花束（白）' },
    ],
    verified: [
      { id: 'v10', user: '张秀英', phone: '138****1234', qty: 5, time: '03-24 09:15', orderNo: 'DD20260324012', product: '百合花束（白）' },
      { id: 'v11', user: '李大爷', phone: '139****5678', qty: 2, time: '03-23 16:00', orderNo: 'DD20260323013', product: '百合花束（白）' },
    ],
  },
}

export default function InventoryOrdersPage({ goBack, productId, productName, verifyStatus }: InventoryOrdersPageProps) {
  const status: OrderVerifyStatus = verifyStatus === 'verified' ? 'verified' : 'pending'
  const [activeTab, setActiveTab] = useState<OrderVerifyStatus>(status)

  const product = mockOrders[productId || '1'] || mockOrders['1']
  const orders = activeTab === 'pending' ? product.pending : product.verified

  return (
    <div className="page-container">
      <PageHeader title={productId === 'all' ? '库存汇总明细' : '库存订单明细'} onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 商品信息 */}
        <div className="age-card">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center">
              <Package size={24} className="text-primary" />
            </div>
            <div>
              <div className="text-lg font-bold">{productName || '玫瑰花束（红）'}</div>
              <div className="text-sm text-muted-foreground">
                {activeTab === 'pending'
                  ? <span className="text-orange-600">{product.pending.reduce((s, o) => s + o.qty, 0)}件待核销 · {product.pending.length}笔订单</span>
                  : <span className="text-green-600">{product.verified.reduce((s, o) => s + o.qty, 0)}件已核销 · {product.verified.length}笔订单</span>
                }
              </div>
            </div>
          </div>
          {/* Tab 切换 */}
          <div className="flex gap-1 p-1 bg-secondary rounded-xl">
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex-1 py-2.5 text-center text-base font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'pending' ? 'bg-card text-orange-600 shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <Clock size={18} />
              待核销 ({product.pending.length})
            </button>
            <button
              onClick={() => setActiveTab('verified')}
              className={`flex-1 py-2.5 text-center text-base font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'verified' ? 'bg-card text-green-600 shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <CheckCircle size={18} />
              已核销 ({product.verified.length})
            </button>
          </div>
        </div>

        {/* 订单列表 */}
        <div className="space-y-3 pb-4">
          {orders.map(order => (
            <div key={order.id} className="age-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-muted-foreground" />
                  <span className="text-lg font-bold">{order.user}</span>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-bold ${
                  activeTab === 'pending' ? 'bg-orange-50 text-orange-700' : 'bg-green-50 text-green-700'
                }`}>
                  {activeTab === 'pending' ? <Clock size={14} /> : <CheckCircle size={14} />}
                  {activeTab === 'pending' ? '待核销' : '已核销'}
                </span>
              </div>
              <div className="space-y-2 text-base">
                {'product' in order && order.product && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">商品</span>
                    <span className="font-semibold">{order.product}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">订单编号</span>
                  <span className="font-semibold">{order.orderNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">联系电话</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{order.phone}</span>
                    {activeTab === 'pending' && 'phoneFull' in order && (
                      <a href={`tel:${order.phoneFull}`} className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white active:bg-green-600 transition-colors">
                        <Phone size={16} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">数量</span>
                  <span className="font-bold text-primary">x{order.qty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">下单时间</span>
                  <span className="text-sm text-muted-foreground">{order.time}</span>
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">暂无相关订单</div>
          )}
        </div>
      </div>
    </div>
  )
}
