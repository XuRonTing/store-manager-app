import { useState } from 'react'
import { ChevronRight, Package, Truck, Clock, CheckCircle, XCircle, MessageSquare, Wallet, RotateCcw, RefreshCw, X, ScanLine, ImagePlus, Upload } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type AfterSaleTab = 'all' | 'processing' | 'completed' | 'refunded' | 'closed'

const tabs: { key: AfterSaleTab; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'processing', label: '处理中' },
  { key: 'completed', label: '已完成' },
  { key: 'refunded', label: '已退款' },
  { key: 'closed', label: '已关闭' },
]

type SubStatus = '客服审核中' | '财务审核中' | '待退货' | '补发/换货待收货'

const subStatusConfig: Record<SubStatus, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  '客服审核中': { label: '客服审核中', color: 'text-blue-700', bg: 'bg-blue-50', icon: MessageSquare },
  '财务审核中': { label: '财务审核中', color: 'text-amber-700', bg: 'bg-amber-50', icon: Wallet },
  '待退货': { label: '待退货', color: 'text-orange-700', bg: 'bg-orange-50', icon: RotateCcw },
  '补发/换货待收货': { label: '补发/换货待收货', color: 'text-indigo-700', bg: 'bg-indigo-50', icon: RefreshCw },
}

const statusMap: Record<string, { label: string; color: string; bg: string; icon: typeof Clock }> = {
  '处理中': { label: '处理中', color: 'text-orange-600', bg: 'bg-orange-50', icon: Clock },
  '已完成': { label: '已完成', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: CheckCircle },
  '已退款': { label: '已退款', color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
  '已关闭': { label: '已关闭', color: 'text-zinc-500', bg: 'bg-zinc-100', icon: XCircle },
}

type AfterSaleType = '订单售后' | '物流售后'

interface AfterSaleItem {
  id: string
  type: AfterSaleType
  order: string
  user: string
  product: string
  amount: number
  reason: string
  time: string
  status: string
  subStatus?: SubStatus
  saleMethod?: string
  returnLogisticsNo?: string
}

const mockList: AfterSaleItem[] = [
  { id: 'AS20260325001', type: '订单售后', order: 'DD20260322007', user: '周大爷', product: '盆栽组合x1', amount: 420, reason: '商品破损', time: '03-25 09:30', status: '处理中', subStatus: '客服审核中' },
  { id: 'AS20260324002', type: '物流售后', order: 'WL20260320003', user: '-', product: '玫瑰花束x10', amount: 1500, reason: '物流丢失', time: '03-24 14:15', status: '处理中', subStatus: '财务审核中' },
  { id: 'AS20260323004', type: '订单售后', order: 'DD20260321009', user: '赵阿姨', product: '永生花礼盒x1', amount: 298, reason: '发错商品', time: '03-23 11:20', status: '处理中', subStatus: '待退货', saleMethod: '退货退款' },
  { id: 'AS20260322005', type: '订单售后', order: 'DD20260319012', user: '李大爷', product: '多肉盆栽x2', amount: 136, reason: '质量问题', time: '03-22 08:50', status: '处理中', subStatus: '补发/换货待收货' },
  { id: 'AS20260321006', type: '物流售后', order: 'WL20260318005', user: '-', product: '薰衣草x15', amount: 2100, reason: '包装破损', time: '03-21 15:00', status: '已完成' },
  { id: 'AS20260320007', type: '订单售后', order: 'DD20260317008', user: '陈秀芳', product: '百合花束x1', amount: 98, reason: '不想要了', time: '03-20 10:30', status: '已完成' },
  { id: 'AS20260319008', type: '订单售后', order: 'DD20260315005', user: '赵阿姨', product: '永生花x2', amount: 176, reason: '不想要了', time: '03-19 16:00', status: '已退款' },
  { id: 'AS20260317009', type: '物流售后', order: 'WL20260314001', user: '-', product: '百合花束x20', amount: 3800, reason: '数量短缺', time: '03-17 11:20', status: '已退款' },
  { id: 'AS20260315010', type: '订单售后', order: 'DD20260313003', user: '孙大爷', product: '多肉盆栽x1', amount: 88, reason: '发错商品', time: '03-15 08:45', status: '已关闭' },
  { id: 'AS20260313011', type: '物流售后', order: 'WL20260310002', user: '-', product: '兰花盆栽x5', amount: 890, reason: '包装破损', time: '03-13 17:30', status: '已关闭' },
]

export default function AfterSalesPage({ goBack, navigate }: { goBack: () => void; navigate?: (page: string, params?: Record<string, unknown>) => void }) {
  const [activeTab, setActiveTab] = useState<AfterSaleTab>('all')
  const [list, setList] = useState(mockList)
  const [logisticsModal, setLogisticsModal] = useState<{ id: string; product: string } | null>(null)
  const [logisticsInput, setLogisticsInput] = useState('')
  const [showImageUpload, setShowImageUpload] = useState<string | null>(null)
  const [uploadedImages, setUploadedImages] = useState<Record<string, string[]>>({})

  const handleClose = (id: string) => {
    setList(prev => prev.map(item =>
      item.id === id ? { ...item, status: '已关闭' as const } : item
    ))
  }

  const handleSubmitLogistics = () => {
    if (!logisticsModal || !logisticsInput.trim()) return
    setList(prev => prev.map(item =>
      item.id === logisticsModal.id
        ? { ...item, returnLogisticsNo: logisticsInput.trim(), subStatus: '客服审核中' as SubStatus }
        : item
    ))
    setLogisticsModal(null)
    setLogisticsInput('')
  }

  const filtered = activeTab === 'all'
    ? list
    : list.filter(item => {
        if (activeTab === 'processing') return item.status === '处理中'
        if (activeTab === 'completed') return item.status === '已完成'
        if (activeTab === 'refunded') return item.status === '已退款'
        if (activeTab === 'closed') return item.status === '已关闭'
        return true
      })

  const tabCount = (key: AfterSaleTab) => {
    if (key === 'all') return list.length
    const statusLabel: Record<string, string> = { processing: '处理中', completed: '已完成', refunded: '已退款', closed: '已关闭' }
    return list.filter(i => i.status === statusLabel[key]).length
  }

  return (
    <div className="page-container">
      <PageHeader title="售后管理" onBack={goBack} />

      <div className="px-4">
        {/* Tab 筛选 */}
        <div className="flex gap-1 py-3">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-xl text-base font-semibold whitespace-nowrap transition-all ${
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
            const cfg = statusMap[item.status]
            const Icon = cfg.icon
            return (
              <div key={item.id} className="age-card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-bold ${item.type === '订单售后' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
                      {item.type === '订单售后' ? <Package size={14} /> : <Truck size={14} />}
                      {item.type}
                    </span>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-bold ${cfg.bg} ${cfg.color}`}>
                      <Icon size={14} />
                      {item.status}
                    </span>
                    {item.status === '处理中' && item.subStatus && (() => {
                      const sub = subStatusConfig[item.subStatus!]
                      const SubIcon = sub.icon
                      return (
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-bold ${sub.bg} ${sub.color}`}>
                          <SubIcon size={14} />
                          {sub.label}
                        </span>
                      )
                    })()}
                  </div>
                  <span className="text-sm text-muted-foreground">{item.time}</span>
                </div>

                <div className="space-y-2 text-base">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">售后单号</span>
                    <span className="font-semibold">{item.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">关联单号</span>
                    <span className="font-semibold">{item.order}</span>
                  </div>
                  {item.type === '订单售后' && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">用户</span>
                      <span className="font-semibold">{item.user}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">商品</span>
                    <span className="font-semibold">{item.product}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">退款金额</span>
                    <span className="font-bold text-red-600">¥{item.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">售后原因</span>
                    <span className="font-semibold">{item.reason}</span>
                  </div>
                </div>

                {/* 退货物流单号 */}
                {item.subStatus === '待退货' && item.returnLogisticsNo && (
                  <div className="flex justify-between mt-3 pt-3 border-t border-border">
                    <span className="text-muted-foreground">退货物流单号</span>
                    <span className="font-semibold text-blue-600">{item.returnLogisticsNo}</span>
                  </div>
                )}

                {item.status === '处理中' && (
                  <div className="flex gap-3 mt-4">
                    {item.subStatus === '待退货' && !item.returnLogisticsNo && (
                      <button
                        onClick={() => { setLogisticsModal({ id: item.id, product: item.product }); setLogisticsInput('') }}
                        className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-base font-bold active:bg-blue-700 transition-colors"
                      >
                        <Truck size={18} className="inline mr-1" />
                        填写物流单号
                      </button>
                    )}
                    {item.subStatus === '待退货' && item.returnLogisticsNo && (
                      <button
                        onClick={() => { setLogisticsModal({ id: item.id, product: item.product }); setLogisticsInput(item.returnLogisticsNo || '') }}
                        className="flex-1 py-3 bg-blue-50 text-blue-600 rounded-xl text-base font-bold active:bg-blue-100 transition-colors"
                      >
                        <Truck size={18} className="inline mr-1" />
                        修改物流单号
                      </button>
                    )}
                    <button
                      onClick={() => handleClose(item.id)}
                      className="flex-1 py-3 bg-secondary text-muted-foreground rounded-xl text-base font-bold active:bg-secondary/80 transition-colors"
                    >
                      <XCircle size={18} className="inline mr-1" />
                      关闭售后单
                    </button>
                  </div>
                )}
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">暂无售后单</div>
          )}
        </div>
      </div>

      {/* 填写退货物流单号弹窗 */}
      {logisticsModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">填写退货物流单号</h3>
              <button onClick={() => { setLogisticsModal(null); setLogisticsInput('') }} className="text-muted-foreground"><X size={24} /></button>
            </div>
            <p className="text-base text-muted-foreground">
              为售后单 <span className="font-bold text-foreground">{logisticsModal.id}</span> 的退货商品填写物流信息
            </p>

            <button
              onClick={() => setLogisticsInput('SF' + Math.random().toString(36).substring(2, 12).toUpperCase())}
              className="w-full flex items-center justify-center gap-3 p-4 bg-blue-50 border-2 border-dashed border-blue-300 rounded-2xl active:border-blue-400 active:bg-blue-100 transition-all"
            >
              <ScanLine size={28} className="text-blue-600" />
              <span className="text-lg font-bold text-blue-600">扫码获取物流单号</span>
            </button>

            <input
              type="text"
              placeholder="请输入或扫码获取退货物流单号"
              value={logisticsInput}
              onChange={e => setLogisticsInput(e.target.value)}
              className="age-input w-full"
            />
            <div className="flex gap-3">
              <button onClick={() => { setLogisticsModal(null); setLogisticsInput('') }} className="flex-1 py-3 bg-secondary rounded-xl text-base font-bold active:bg-secondary/80 transition-colors">取消</button>
              <button onClick={handleSubmitLogistics} disabled={!logisticsInput.trim()} className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-base font-bold active:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">确认</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
