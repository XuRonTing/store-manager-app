import { useState, useMemo } from 'react'
import { TrendingUp, ArrowDownLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

type DateTab = 'yesterday' | 'today' | 'week' | 'month'

const dateTabs: { key: DateTab; label: string }[] = [
  { key: 'today', label: '今天' },
  { key: 'yesterday', label: '昨天' },
  { key: 'week', label: '近7天' },
  { key: 'month', label: '近30天' },
]

const chartData: Record<DateTab, { date: string; amount: number }[]> = {
  today: [
    { date: '09:00', amount: 320 }, { date: '10:00', amount: 680 }, { date: '11:00', amount: 1250 },
    { date: '12:00', amount: 980 }, { date: '13:00', amount: 450 }, { date: '14:00', amount: 1560 },
    { date: '15:00', amount: 2100 }, { date: '16:00', amount: 1890 }, { date: '17:00', amount: 2350 },
  ],
  yesterday: [
    { date: '09:00', amount: 280 }, { date: '10:00', amount: 520 }, { date: '11:00', amount: 1100 },
    { date: '12:00', amount: 860 }, { date: '13:00', amount: 390 }, { date: '14:00', amount: 1320 },
    { date: '15:00', amount: 1780 }, { date: '16:00', amount: 1560 }, { date: '17:00', amount: 2100 },
  ],
  week: [
    { date: '3/20', amount: 3680 }, { date: '3/21', amount: 4120 }, { date: '3/22', amount: 2890 },
    { date: '3/23', amount: 5230 }, { date: '3/24', amount: 4560 }, { date: '3/25', amount: 3890 },
    { date: '3/26', amount: 6120 },
  ],
  month: [
    { date: '2/25', amount: 3200 }, { date: '2/27', amount: 4100 }, { date: '3/1', amount: 3680 },
    { date: '3/3', amount: 5230 }, { date: '3/5', amount: 4560 }, { date: '3/7', amount: 2890 },
    { date: '3/9', amount: 6120 }, { date: '3/11', amount: 4780 }, { date: '3/13', amount: 3680 },
    { date: '3/15', amount: 5230 }, { date: '3/17', amount: 4100 }, { date: '3/19', amount: 3680 },
    { date: '3/21', amount: 5230 }, { date: '3/23', amount: 4560 }, { date: '3/25', amount: 3890 },
    { date: '3/26', amount: 6120 },
  ],
}

const summaryData: Record<DateTab, { total: string; orders: string; refund: string }> = {
  today: { total: '11,580', orders: '28', refund: '380' },
  yesterday: { total: '9,910', orders: '22', refund: '220' },
  week: { total: '30,490', orders: '86', refund: '1,560' },
  month: { total: '58,600', orders: '168', refund: '3,820' },
}

const mockOrders = [
  { id: 'DD20260326001', user: '张秀英', items: '玫瑰花束x2', amount: 298, time: '03-26 17:20', type: '正向' as const },
  { id: 'DD20260326002', user: '李大爷', items: '百合花束x1', amount: 168, time: '03-26 16:05', type: '正向' as const },
  { id: 'TK20260326003', user: '赵阿姨', items: '多肉盆栽x3（退货退款）', amount: -264, time: '03-26 15:30', type: '逆向' as const },
  { id: 'DD20260326004', user: '王奶奶', items: '永生花礼盒x1', amount: 398, time: '03-26 14:10', type: '正向' as const },
  { id: 'DD20260326005', user: '刘大爷', items: '薰衣草花束x2', amount: 196, time: '03-26 11:45', type: '正向' as const },
  { id: 'TK20260326006', user: '陈秀芳', items: '兰花盆栽x1（仅退款）', amount: -120, time: '03-26 10:20', type: '逆向' as const },
  { id: 'DD20260326007', user: '张秀英', items: '向日葵花束x1', amount: 128, time: '03-26 09:50', type: '正向' as const },
  { id: 'DD20260326008', user: '赵阿姨', items: '康乃馨花束x3', amount: 354, time: '03-26 09:15', type: '正向' as const },
]

export default function StatisticsPage({ goBack }: { goBack: () => void }) {
  const [activeTab, setActiveTab] = useState<DateTab>('today')
  const [orderFilter, setOrderFilter] = useState<'all' | '正向' | '逆向'>('all')

  const data = chartData[activeTab]
  const summary = summaryData[activeTab]

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'all') return mockOrders
    return mockOrders.filter(o => o.type === orderFilter)
  }, [orderFilter])

  const forwardCount = mockOrders.filter(o => o.type === '正向').length
  const reverseCount = mockOrders.filter(o => o.type === '逆向').length

  return (
    <div className="page-container">
      <PageHeader title="数据统计" onBack={goBack} />

      <div className="px-4">
        {/* 日期切换 */}
        <div className="flex gap-1 mb-4">
          {dateTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 text-center text-base font-semibold rounded-xl transition-all ${
                activeTab === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 汇总 */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center py-3 bg-secondary/60 rounded-xl">
            <span className="text-xl font-bold text-primary">¥{summary.total}</span>
            <span className="text-xs text-muted-foreground mt-0.5">成交额</span>
          </div>
          <div className="flex flex-col items-center py-3 bg-secondary/60 rounded-xl">
            <span className="text-xl font-bold text-green-600">{summary.orders}</span>
            <span className="text-xs text-muted-foreground mt-0.5">订单数</span>
          </div>
          <div className="flex flex-col items-center py-3 bg-secondary/60 rounded-xl">
            <span className="text-xl font-bold text-red-500">¥{summary.refund}</span>
            <span className="text-xs text-muted-foreground mt-0.5">退款额</span>
          </div>
        </div>

        {/* 折线图 */}
        <div className="age-card mb-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-primary" />
            <span className="text-base font-bold">收益趋势</span>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#a1a1aa" />
                <YAxis tick={{ fontSize: 12 }} stroke="#a1a1aa" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 14 }}
                  formatter={(v: number) => [`¥${v}`, '收益']}
                />
                <Line type="monotone" dataKey="amount" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 订单明细 */}
        <div className="age-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-base font-bold">订单明细</span>
            <div className="flex gap-1">
              {([
                { key: 'all' as const, label: '全部' },
                { key: '正向' as const, label: `正向单(${forwardCount})` },
                { key: '逆向' as const, label: `逆向单(${reverseCount})` },
              ]).map(f => (
                <button
                  key={f.key}
                  onClick={() => setOrderFilter(f.key)}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                    orderFilter === f.key
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {filteredOrders.map(o => (
              <div key={o.id} className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-xs font-bold ${
                      o.type === '正向' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {o.type === '正向' ? <TrendingUp size={10} /> : <ArrowDownLeft size={10} />}
                      {o.type === '正向' ? '正向单' : '逆向单'}
                    </span>
                    <span className="text-sm text-muted-foreground truncate">{o.id}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-base">
                    <span className="font-semibold truncate">{o.user}</span>
                    <span className="text-muted-foreground truncate">{o.items}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mt-0.5">{o.time}</div>
                </div>
                <span className={`text-lg font-bold flex-shrink-0 ml-2 ${o.amount >= 0 ? 'text-primary' : 'text-red-500'}`}>
                  {o.amount >= 0 ? '+' : ''}¥{Math.abs(o.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
