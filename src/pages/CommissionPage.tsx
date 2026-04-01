import { useState } from 'react'
import { Wallet, TrendingUp, Clock, CheckCircle, ChevronRight, History, Info, RotateCcw, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import type { PageKey } from '../App'

type CommissionTab = 'all' | 'live' | 'shop' | 'refund'

const tabs: { key: CommissionTab; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'live', label: '直播' },
  { key: 'shop', label: '商城' },
  { key: 'refund', label: '退款' },
]

type CommissionRecord = {
  id: string
  type: '直播' | '商城'
  order: string
  user: string
  amount: number
  time: string
  status: '已结算' | '待结算' | '已退款' | '退款中'
  isRefund?: boolean
  refundReason?: string
  originalOrder?: string
  financeConfirmed?: boolean
}

const commissionRecords: CommissionRecord[] = [
  { id: 'c1', type: '直播', order: 'DD20260325001', user: '张秀英', amount: 27.80, time: '03-25 14:32', status: '已结算', financeConfirmed: true },
  { id: 'c2', type: '直播', order: 'DD20260325002', user: '李大爷', amount: 16.80, time: '03-25 15:18', status: '已结算', financeConfirmed: true },
  { id: 'r1', type: '直播', order: 'TK20260325001', user: '张秀英', amount: 27.80, time: '03-25 18:00', status: '已退款', isRefund: true, refundReason: '用户申请退款', originalOrder: 'DD20260325001' },
  { id: 'c3', type: '商城', order: 'DD20260324003', user: '赵阿姨', amount: 52.00, time: '03-24 10:05', status: '已结算', financeConfirmed: true },
  { id: 'c4', type: '直播', order: 'DD20260324004', user: '王奶奶', amount: 8.80, time: '03-24 16:22', status: '待结算', financeConfirmed: false },
  { id: 'r2', type: '商城', order: 'TK20260324002', user: '刘大爷', amount: 35.60, time: '03-24 09:15', status: '已退款', isRefund: true, refundReason: '商品质量问题', originalOrder: 'DD20260323005' },
  { id: 'c5', type: '商城', order: 'DD20260323005', user: '刘大爷', amount: 35.60, time: '03-23 20:10', status: '已结算', financeConfirmed: true },
  { id: 'c6', type: '直播', order: 'DD20260323006', user: '陈秀芳', amount: 19.90, time: '03-23 11:45', status: '已结算', financeConfirmed: false },
  { id: 'r3', type: '直播', order: 'TK20260323003', user: '王奶奶', amount: 8.80, time: '03-23 14:20', status: '退款中', isRefund: true, refundReason: '不想要了', originalOrder: 'DD20260324004' },
  { id: 'c7', type: '商城', order: 'DD20260322007', user: '周大爷', amount: 42.30, time: '03-22 19:30', status: '已结算', financeConfirmed: true },
]

export default function CommissionPage({ goBack, navigate }: { goBack: () => void; navigate: (page: PageKey, params?: Record<string, unknown>) => void }) {
  const [activeTab, setActiveTab] = useState(0)

  const filtered = activeTab === 0
    ? commissionRecords
    : activeTab === 3
    ? commissionRecords.filter(r => r.isRefund)
    : commissionRecords.filter(r => !r.isRefund && r.type === tabs[activeTab].label)

  const totalBalance = 12680.50
  const pendingAmount = 8.80
  const withdrawnAmount = 3520.00
  const withdrawable = totalBalance - pendingAmount - withdrawnAmount

  return (
    <div className="page-container">
      <PageHeader title="我的提成" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 余额卡片 */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-6">
          <div className="text-base text-primary-foreground/80 mb-1">可提现余额（元）</div>
          <div className="text-4xl font-bold mb-5">{withdrawable.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</div>
          <button
            onClick={() => navigate('withdraw')}
            className="w-full py-3.5 bg-white/20 hover:bg-white/30 rounded-xl text-lg font-bold transition-colors"
          >
            立即提现
          </button>
          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="text-center">
              <div className="text-xl font-bold">{totalBalance.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</div>
              <div className="text-sm text-primary-foreground/70">累计提成</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">{withdrawnAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</div>
              <div className="text-sm text-primary-foreground/70">已提现</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold">{pendingAmount.toFixed(2)}</div>
              <div className="text-sm text-primary-foreground/70">待结算</div>
            </div>
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('withdraw')}
            className="age-card flex items-center justify-center gap-2 text-primary active:bg-primary/5"
          >
            <Wallet size={22} />
            <span className="text-lg font-bold">提现记录</span>
          </button>
          <button className="age-card flex items-center justify-center gap-2 text-primary active:bg-primary/5">
            <Info size={22} />
            <span className="text-lg font-bold">提现规则</span>
          </button>
        </div>

        {/* 提成明细 */}
        <div className="age-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">提成明细</h3>
          </div>
          {/* Tab */}
          <div className="flex gap-1 mb-4 p-1 bg-secondary rounded-xl">
            {tabs.map((tab, i) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(i)}
                className={`flex-1 py-2.5 text-center text-base font-semibold rounded-lg transition-all ${
                  activeTab === i
                    ? 'bg-card text-primary shadow-sm'
                    : 'text-muted-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* 列表 */}
          <div className="space-y-2">
            {filtered.map(record => (
              <div key={record.id} className={`flex items-center justify-between p-4 rounded-xl ${
                record.isRefund ? 'bg-red-50 border border-red-200/50' : 'bg-secondary/60'
              }`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-lg font-bold">{record.user}</span>
                    {record.isRefund && (
                      <span className="flex items-center gap-1 text-sm px-1.5 py-0.5 rounded bg-red-100 text-red-700">
                        <RotateCcw size={12} />
                        退款
                      </span>
                    )}
                    {!record.isRefund && (
                      <span className={`text-sm px-1.5 py-0.5 rounded ${
                        record.type === '直播' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {record.type}
                      </span>
                    )}
                    <span className={`text-sm px-1.5 py-0.5 rounded ${
                      record.status === '已结算' ? 'bg-green-100 text-green-700' :
                      record.status === '已退款' ? 'bg-red-100 text-red-700' :
                      record.status === '退款中' ? 'bg-orange-100 text-orange-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {record.status}
                    </span>
                    {!record.isRefund && record.financeConfirmed !== undefined && (
                      <span className={`text-sm px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                        record.financeConfirmed ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                        <ShieldCheck size={12} />
                        {record.financeConfirmed ? '已确收' : '待确收'}
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    {record.isRefund && record.originalOrder && (
                      <span className="text-red-500">原单 {record.originalOrder} · </span>
                    )}
                    {record.order} · {record.time}
                  </div>
                  {record.isRefund && record.refundReason && (
                    <div className="text-sm text-red-500 mt-0.5">原因：{record.refundReason}</div>
                  )}
                </div>
                <span className={`text-xl font-bold ml-3 ${
                  record.isRefund
                    ? 'text-red-600'
                    : record.status === '已结算'
                    ? 'text-primary'
                    : 'text-orange-500'
                }`}>
                  {record.isRefund ? '-' : '+'}{record.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
