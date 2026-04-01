import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { CheckCircle, XCircle, Clock, User, Ticket, ChevronRight, Phone, RotateCcw, Package, Filter, ChevronDown } from 'lucide-react'

type VerifyStatus = 'verified' | 'unverified'

interface VerifyRecordsPageProps {
  goBack: () => void
  initialStatus?: string
}

const mockRecords = {
  verified: [
    { id: 'v1', user: '张秀英', phone: '138****1234', coupon: '满100减20', product: '玫瑰花束（红）', time: '03-25 15:30', orderNo: 'DD20260325001', mode: 'pickup' as const },
    { id: 'v2', user: '李大爷', phone: '139****5678', coupon: '满200减50', product: '兰花盆栽', time: '03-25 14:22', orderNo: 'DD20260325002', mode: 'pickup' as const },
    { id: 'v3', user: '赵阿姨', phone: '136****9012', coupon: '新品8折券', product: '百合花束（白）', time: '03-24 16:10', orderNo: 'DD20260324003', mode: 'aftersale' as const },
    { id: 'v4', user: '王奶奶', phone: '137****3456', coupon: '满50减10', product: '多肉盆栽', time: '03-24 11:05', orderNo: 'DD20260324004', mode: 'pickup' as const },
    { id: 'v5', user: '孙大爷', phone: '135****7890', coupon: '满100减20', product: '薰衣草花束', time: '03-23 19:30', orderNo: 'DD20260323005', mode: 'aftersale' as const },
    { id: 'v6', user: '陈秀芳', phone: '133****2345', coupon: '满200减50', product: '永生花礼盒', time: '03-23 14:15', orderNo: 'DD20260323006', mode: 'pickup' as const },
    { id: 'v7', user: '周大爷', phone: '137****5544', coupon: '新品8折券', product: '玫瑰花束（红）', time: '03-22 10:00', orderNo: 'DD20260322007', mode: 'pickup' as const },
    { id: 'v8', user: '刘大爷', phone: '135****7766', coupon: '满50减10', product: '盆栽组合', time: '03-22 09:30', orderNo: 'DD20260322008', mode: 'aftersale' as const },
  ],
  unverified: [
    { id: 'u1', user: '张秀英', phone: '138****1234', phoneFull: '13812341234', coupon: '满100减20', product: '玫瑰花束（红）', time: '03-25 16:00', orderNo: 'DD20260325009' },
    { id: 'u2', user: '赵阿姨', phone: '136****9012', phoneFull: '13690129012', coupon: '新品8折券', product: '百合花束（白）', time: '03-25 14:50', orderNo: 'DD20260325010' },
    { id: 'u3', user: '李大爷', phone: '139****5678', phoneFull: '13956785678', coupon: '满200减50', product: '兰花盆栽', time: '03-25 11:20', orderNo: 'DD20260325011' },
    { id: 'u4', user: '王奶奶', phone: '137****3456', phoneFull: '13734563456', coupon: '满50减10', product: '多肉盆栽', time: '03-24 17:30', orderNo: 'DD20260324012' },
    { id: 'u5', user: '陈秀芳', phone: '133****2345', phoneFull: '13323452345', coupon: '满100减20', product: '永生花礼盒', time: '03-24 15:00', orderNo: 'DD20260324013' },
  ],
}

export default function VerifyRecordsPage({ goBack, initialStatus }: VerifyRecordsPageProps) {
  const [activeTab, setActiveTab] = useState<VerifyStatus>(initialStatus === 'unverified' ? 'unverified' : 'verified')
  const [showFilter, setShowFilter] = useState(false)
  const [filterProduct, setFilterProduct] = useState('')
  const [filterDate, setFilterDate] = useState('')
  const orders = activeTab === 'verified' ? mockRecords.verified : mockRecords.unverified
  const filteredOrders = orders.filter(o => {
    if (filterProduct && !o.product.includes(filterProduct)) return false
    if (filterDate && !o.time.includes(filterDate)) return false
    return true
  })

  return (
    <div className="page-container">
      <PageHeader title="核销明细" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* Tab 切换 */}
        <div className="age-card">
          <div className="flex gap-1 p-1 bg-secondary rounded-xl">
            <button
              onClick={() => setActiveTab('verified')}
              className={`flex-1 py-2.5 text-center text-base font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'verified' ? 'bg-card text-green-600 shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <CheckCircle size={18} />
              已核销 ({mockRecords.verified.length})
            </button>
            <button
              onClick={() => setActiveTab('unverified')}
              className={`flex-1 py-2.5 text-center text-base font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === 'unverified' ? 'bg-card text-orange-600 shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <Clock size={18} />
              未核销 ({mockRecords.unverified.length})
            </button>
          </div>
        </div>

        {/* 筛选功能 */}
        <div className="age-card">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="w-full flex items-center justify-between p-3"
          >
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-primary" />
              <span className="text-base font-semibold">筛选条件</span>
              {(filterProduct || filterDate) && (
                <span className="text-sm text-primary">({(filterProduct ? 1 : 0) + (filterDate ? 1 : 0)}项)</span>
              )}
            </div>
            <ChevronDown size={18} className={`text-muted-foreground transition-transform ${showFilter ? 'rotate-180' : ''}`} />
          </button>
          {showFilter && (
            <div className="border-t border-border p-4 space-y-3">
              <div>
                <label className="text-sm font-semibold mb-2 block">商品名称</label>
                <input
                  type="text"
                  placeholder="输入商品名称筛选"
                  value={filterProduct}
                  onChange={e => setFilterProduct(e.target.value)}
                  className="age-input w-full"
                />
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block">核销时间</label>
                <input
                  type="text"
                  placeholder="输入日期筛选(如: 03-25)"
                  value={filterDate}
                  onChange={e => setFilterDate(e.target.value)}
                  className="age-input w-full"
                />
              </div>
              <button
                onClick={() => { setFilterProduct(''); setFilterDate(''); }}
                className="age-btn bg-secondary text-foreground w-full"
              >
                清空筛选
              </button>
            </div>
          )}
        </div>

        {/* 明细列表 */}
        <div className="space-y-3 pb-4">
          {filteredOrders.map(order => (
            <div key={order.id} className="age-card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <User size={18} className="text-muted-foreground" />
                    <span className="text-lg font-bold">{order.user}</span>
                    {activeTab === 'verified' && 'mode' in order && (
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-sm font-bold ${
                        order.mode === 'aftersale' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {order.mode === 'aftersale' ? <RotateCcw size={12} /> : <Package size={12} />}
                        {order.mode === 'aftersale' ? '售后核销' : '提货核销'}
                      </span>
                    )}
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-bold ${
                    activeTab === 'verified' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
                  }`}>
                    {activeTab === 'verified' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {activeTab === 'verified' ? '已核销' : '未核销'}
                  </span>
                </div>
              <div className="space-y-2 text-base">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">订单编号</span>
                  <span className="font-semibold">{order.orderNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">联系电话</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{order.phone}</span>
                    {activeTab === 'unverified' && 'phoneFull' in order && (
                      <a href={`tel:${order.phoneFull}`} className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white active:bg-green-600 transition-colors">
                        <Phone size={16} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">优惠券</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold text-sm">
                    <Ticket size={14} />
                    {order.coupon}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">商品</span>
                  <span className="font-semibold">{order.product}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">核销时间</span>
                  <span className="text-sm text-muted-foreground">{order.time}</span>
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">暂无记录</div>
          )}
        </div>
      </div>
    </div>
  )
}
