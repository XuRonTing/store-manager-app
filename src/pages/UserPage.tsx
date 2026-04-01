import { useState, useMemo } from 'react'
import { Search, Star, Ticket, ShoppingBag, ChevronRight, QrCode, Share2, UserPlus, UserCheck, Building2, TrendingUp } from 'lucide-react'
import type { PageKey } from '../App'
import PageHeader from '../components/PageHeader'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

type RegisterSource = '门店推广码' | '直播分享' | '好友邀请' | '活动页面' | '线下扫码' | '总部分配'

const sourceConfig: Record<RegisterSource, { color: string; bg: string; icon: typeof QrCode; lineColor: string }> = {
  '门店推广码': { color: 'text-blue-700', bg: 'bg-blue-50', icon: QrCode, lineColor: '#3b82f6' },
  '直播分享': { color: 'text-red-700', bg: 'bg-red-50', icon: Share2, lineColor: '#ef4444' },
  '好友邀请': { color: 'text-green-700', bg: 'bg-green-50', icon: UserPlus, lineColor: '#22c55e' },
  '活动页面': { color: 'text-purple-700', bg: 'bg-purple-50', icon: UserCheck, lineColor: '#a855f7' },
  '线下扫码': { color: 'text-orange-700', bg: 'bg-orange-50', icon: QrCode, lineColor: '#f97316' },
  '总部分配': { color: 'text-teal-700', bg: 'bg-teal-50', icon: Building2, lineColor: '#14b8a6' },
}

interface UserPageProps {
  goBack: () => void
  navigate: (page: PageKey, params?: Record<string, unknown>) => void
}

const mockUsers = [
  { id: 'u1', name: '张秀英', avatar: '👩', phone: '138****1234', points: 2580, coupons: 5, orders: 12, amount: 3680, bindTime: '2025-01-15', source: '门店推广码' as RegisterSource },
  { id: 'u2', name: '李大爷', avatar: '👨', phone: '139****5678', points: 1200, coupons: 2, orders: 6, amount: 1560, bindTime: '2025-03-08', source: '直播分享' as RegisterSource },
  { id: 'u3', name: '赵阿姨', avatar: '👩', phone: '136****9012', points: 5600, coupons: 8, orders: 25, amount: 8900, bindTime: '2024-11-20', source: '好友邀请' as RegisterSource },
  { id: 'u4', name: '王奶奶', avatar: '👵', phone: '137****3456', points: 890, coupons: 1, orders: 3, amount: 680, bindTime: '2026-02-14', source: '门店推广码' as RegisterSource },
  { id: 'u5', name: '刘大爷', avatar: '👴', phone: '135****7890', points: 3200, coupons: 4, orders: 18, amount: 5200, bindTime: '2024-12-05', source: '总部分配' as RegisterSource },
  { id: 'u6', name: '陈秀芳', avatar: '👩', phone: '133****2345', points: 4100, coupons: 6, orders: 22, amount: 6800, bindTime: '2024-10-18', source: '线下扫码' as RegisterSource },
]

type DateTab = 'today' | 'yesterday' | 'week' | 'month'
type SourceFilter = '全部' | '直播分享' | '门店推广码' | '好友邀请'

const dateTabs: { key: DateTab; label: string }[] = [
  { key: 'today', label: '今天' },
  { key: 'yesterday', label: '昨天' },
  { key: 'week', label: '近7天' },
  { key: 'month', label: '近30天' },
]

const sourceFilters: SourceFilter[] = ['全部', '直播分享', '门店推广码', '好友邀请']

const chartColors: Record<SourceFilter, string> = {
  '全部': 'hsl(var(--primary))',
  '直播分享': sourceConfig['直播分享'].lineColor,
  '门店推广码': sourceConfig['门店推广码'].lineColor,
  '好友邀请': sourceConfig['好友邀请'].lineColor,
}

const lineNames: Record<string, string> = {
  count: '总计',
  live: '直播分享',
  store: '门店推广码',
  friend: '好友邀请',
}

type SinglePoint = { date: string; count: number }
type MultiPoint = { date: string; total: number; live: number; store: number; friend: number }

const singleChartData: Record<DateTab, Record<SourceFilter, SinglePoint[]>> = {
  today: {
    '直播分享': [
      { date: '09:00', count: 1 }, { date: '11:00', count: 0 }, { date: '13:00', count: 2 },
      { date: '15:00', count: 1 }, { date: '16:00', count: 2 }, { date: '17:00', count: 0 },
    ],
    '门店推广码': [
      { date: '09:00', count: 0 }, { date: '10:00', count: 2 }, { date: '11:00', count: 1 },
      { date: '13:00', count: 1 }, { date: '14:00', count: 1 }, { date: '15:00', count: 1 },
      { date: '16:00', count: 2 }, { date: '17:00', count: 1 },
    ],
    '好友邀请': [
      { date: '09:00', count: 1 }, { date: '10:00', count: 1 }, { date: '13:00', count: 1 },
      { date: '15:00', count: 1 }, { date: '16:00', count: 1 }, { date: '17:00', count: 1 },
    ],
    '全部': [],
  },
  yesterday: {
    '直播分享': [
      { date: '09:00', count: 0 }, { date: '10:00', count: 1 }, { date: '11:00', count: 1 },
      { date: '13:00', count: 1 }, { date: '15:00', count: 2 }, { date: '17:00', count: 1 },
    ],
    '门店推广码': [
      { date: '09:00', count: 1 }, { date: '10:00', count: 1 }, { date: '11:00', count: 1 },
      { date: '13:00', count: 1 }, { date: '14:00', count: 1 }, { date: '16:00', count: 1 },
    ],
    '好友邀请': [
      { date: '10:00', count: 0 }, { date: '11:00', count: 1 }, { date: '13:00', count: 0 },
      { date: '15:00', count: 1 }, { date: '16:00', count: 2 },
    ],
    '全部': [],
  },
  week: {
    '直播分享': [
      { date: '3/20', count: 2 }, { date: '3/21', count: 3 }, { date: '3/22', count: 2 },
      { date: '3/23', count: 3 }, { date: '3/24', count: 2 }, { date: '3/25', count: 4 },
      { date: '3/26', count: 3 },
    ],
    '门店推广码': [
      { date: '3/20', count: 2 }, { date: '3/21', count: 3 }, { date: '3/22', count: 2 },
      { date: '3/23', count: 3 }, { date: '3/24', count: 3 }, { date: '3/25', count: 4 },
      { date: '3/26', count: 4 },
    ],
    '好友邀请': [
      { date: '3/20', count: 1 }, { date: '3/21', count: 2 }, { date: '3/22', count: 2 },
      { date: '3/23', count: 3 }, { date: '3/24', count: 2 }, { date: '3/25', count: 3 },
      { date: '3/26', count: 3 },
    ],
    '全部': [],
  },
  month: {
    '直播分享': [
      { date: '2/25', count: 2 }, { date: '2/27', count: 3 }, { date: '3/1', count: 2 },
      { date: '3/3', count: 3 }, { date: '3/5', count: 2 }, { date: '3/7', count: 2 },
      { date: '3/9', count: 4 }, { date: '3/11', count: 3 }, { date: '3/13', count: 2 },
      { date: '3/15', count: 3 }, { date: '3/17', count: 2 }, { date: '3/19', count: 2 },
      { date: '3/21', count: 3 }, { date: '3/23', count: 3 }, { date: '3/25', count: 4 },
      { date: '3/26', count: 3 },
    ],
    '门店推广码': [
      { date: '2/25', count: 2 }, { date: '2/27', count: 3 }, { date: '3/1', count: 1 },
      { date: '3/3', count: 3 }, { date: '3/5', count: 2 }, { date: '3/7', count: 2 },
      { date: '3/9', count: 4 }, { date: '3/11', count: 2 }, { date: '3/13', count: 2 },
      { date: '3/15', count: 3 }, { date: '3/17', count: 2 }, { date: '3/19', count: 2 },
      { date: '3/21', count: 3 }, { date: '3/23', count: 3 }, { date: '3/25', count: 4 },
      { date: '3/26', count: 4 },
    ],
    '好友邀请': [
      { date: '2/25', count: 2 }, { date: '2/27', count: 2 }, { date: '3/1', count: 2 },
      { date: '3/3', count: 3 }, { date: '3/5', count: 3 }, { date: '3/7', count: 2 },
      { date: '3/9', count: 3 }, { date: '3/11', count: 3 }, { date: '3/13', count: 1 },
      { date: '3/15', count: 3 }, { date: '3/17', count: 3 }, { date: '3/19', count: 2 },
      { date: '3/21', count: 2 }, { date: '3/23', count: 3 }, { date: '3/25', count: 3 },
      { date: '3/26', count: 3 },
    ],
    '全部': [],
  },
}

// 合并"全部"的多线数据
function buildAllData(dt: DateTab): MultiPoint[] {
  const live = singleChartData[dt]['直播分享']
  const store = singleChartData[dt]['门店推广码']
  const friend = singleChartData[dt]['好友邀请']
  const dates = new Set([...live.map(d => d.date), ...store.map(d => d.date), ...friend.map(d => d.date)])
  return Array.from(dates).sort().map(date => {
    const l = live.find(d => d.date === date)?.count ?? 0
    const s = store.find(d => d.date === date)?.count ?? 0
    const f = friend.find(d => d.date === date)?.count ?? 0
    return { date, total: l + s + f, live: l, store: s, friend: f }
  })
}

const allChartData: Record<DateTab, MultiPoint[]> = {
  today: buildAllData('today'),
  yesterday: buildAllData('yesterday'),
  week: buildAllData('week'),
  month: buildAllData('month'),
}

const mockNewUsers = [
  { id: 'nu1', name: '张秀英', phone: '138****1234', source: '门店推广码' as RegisterSource, time: '2026-03-26 17:20' },
  { id: 'nu2', name: '李大爷', phone: '139****5678', source: '直播分享' as RegisterSource, time: '2026-03-26 16:05' },
  { id: 'nu3', name: '赵阿姨', phone: '136****9012', source: '好友邀请' as RegisterSource, time: '2026-03-26 15:30' },
  { id: 'nu4', name: '周大爷', phone: '137****5544', source: '门店推广码' as RegisterSource, time: '2026-03-26 14:10' },
  { id: 'nu5', name: '吴阿姨', phone: '158****4321', source: '直播分享' as RegisterSource, time: '2026-03-26 11:45' },
  { id: 'nu6', name: '孙大爷', phone: '135****7890', source: '好友邀请' as RegisterSource, time: '2026-03-26 10:20' },
  { id: 'nu7', name: '郑大爷', phone: '186****6543', source: '门店推广码' as RegisterSource, time: '2026-03-26 09:50' },
  { id: 'nu8', name: '黄秀英', phone: '159****8765', source: '直播分享' as RegisterSource, time: '2026-03-26 09:15' },
]

export default function UserPage({ goBack, navigate }: UserPageProps) {
  const [activeTab, setActiveTab] = useState<'list' | 'stats'>('list')
  const [searchText, setSearchText] = useState('')
  const [dateTab, setDateTab] = useState<DateTab>('today')
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('全部')

  const filtered = mockUsers.filter(u =>
    u.name.includes(searchText) || u.phone.includes(searchText)
  )

  const filteredNewUsers = useMemo(() => {
    if (sourceFilter === '全部') return mockNewUsers
    return mockNewUsers.filter(u => u.source === sourceFilter)
  }, [sourceFilter])

  return (
    <div className="page-container">
      <PageHeader
        title="客户管理"
        onBack={goBack}
        rightAction={
          activeTab === 'list' ? (
            <Search size={22} className="text-foreground" />
          ) : undefined
        }
      />
      {activeTab === 'list' && (
        <div className="px-4 mb-3">
          <div className="relative">
            <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索昵称或手机号"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="age-input pl-12"
            />
          </div>
        </div>
      )}

      {/* Tab切换 */}
      <div className="px-4 mb-3">
        <div className="flex gap-1">
          {([
            { key: 'list' as const, label: '客户列表' },
            { key: 'stats' as const, label: '数据统计' },
          ]).map(t => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex-1 py-2 text-center text-base font-semibold rounded-xl transition-all ${
                activeTab === t.key ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 日期维度（仅数据统计tab显示） */}
      {activeTab === 'stats' && (
        <div className="px-4 mb-3">
          <div className="flex gap-1">
            {dateTabs.map(t => (
              <button
                key={t.key}
                onClick={() => setDateTab(t.key)}
                className={`flex-1 py-2 text-center text-base font-semibold rounded-xl transition-all ${
                  dateTab === t.key ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'list' && (
        <div className="px-4">
          <div className="text-base text-muted-foreground mb-3">
            共 {filtered.length} 位客户
          </div>
          <div className="space-y-3">
            {filtered.map(user => (
              <button
                key={user.id}
                onClick={() => navigate('user-detail', { userId: user.id })}
                className="age-card w-full text-left active:bg-secondary/30"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{user.avatar}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">{user.name}</span>
                      <div className="flex items-center gap-2">
                        {(() => { const c = sourceConfig[user.source]; const I = c.icon; return (
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${c.bg} ${c.color}`}><I size={12} />{user.source}</span>
                        )})()}
                        <ChevronRight size={22} className="text-muted-foreground flex-shrink-0" />
                      </div>
                    </div>
                    <div className="text-base text-muted-foreground">{user.phone}</div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1 text-base">
                        <ShoppingBag size={16} className="text-muted-foreground" />
                        <span>{user.orders}单</span>
                      </div>
                      <div className="flex items-center gap-1 text-base">
                        <Ticket size={16} className="text-primary" />
                        <span>{user.coupons}优惠券</span>
                      </div>
                      <div className="flex items-center gap-1 text-base">
                        <Star size={16} className="text-amber-500" />
                        <span>{user.points}积分</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground text-lg">
                未找到相关客户
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="px-4">
          {/* 来源筛选 */}
          <div className="flex gap-1 mb-4">
            {sourceFilters.map(s => (
              <button
                key={s}
                onClick={() => setSourceFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  sourceFilter === s
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* 折线图 */}
          <div className="age-card mb-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={18} className="text-primary" />
              <span className="text-base font-bold">新增用户趋势</span>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                {sourceFilter === '全部' ? (
                  <LineChart data={allChartData[dateTab]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#a1a1aa" />
                    <YAxis tick={{ fontSize: 11 }} stroke="#a1a1aa" allowDecimals={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 13 }} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="total" name="总计" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                    <Line type="monotone" dataKey="live" name="直播分享" stroke={chartColors['直播分享']} strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                    <Line type="monotone" dataKey="store" name="门店推广码" stroke={chartColors['门店推广码']} strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                    <Line type="monotone" dataKey="friend" name="好友邀请" stroke={chartColors['好友邀请']} strokeWidth={1.5} strokeDasharray="5 3" dot={false} />
                  </LineChart>
                ) : (
                  <LineChart data={singleChartData[dateTab][sourceFilter]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#a1a1aa" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#a1a1aa" allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 14 }}
                      formatter={(v: number) => [`${v}人`, sourceFilter]}
                    />
                    <Line type="monotone" dataKey="count" stroke={chartColors[sourceFilter]} strokeWidth={2.5} dot={{ r: 4, fill: chartColors[sourceFilter] }} activeDot={{ r: 6 }} />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* 注册用户列表 */}
          <div className="age-card">
            <div className="text-base font-bold mb-3">
              新增用户明细
              <span className="text-muted-foreground font-normal ml-1">（{filteredNewUsers.length}人）</span>
            </div>
            <div className="space-y-2">
              {filteredNewUsers.map(u => {
                const c = sourceConfig[u.source]
                const Icon = c.icon
                return (
                  <div key={u.id} className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${c.bg}`}>
                        <Icon size={16} className={c.color} />
                      </div>
                      <div>
                        <div className="text-base font-semibold">{u.name}</div>
                        <div className="text-sm text-muted-foreground">{u.phone} · {u.time}</div>
                      </div>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${c.bg} ${c.color}`}>
                      {u.source}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
