import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { UserPlus, QrCode, Share2, UserCheck, Search, Building2 } from 'lucide-react'

type RegisterSource = '门店推广码' | '直播分享' | '好友邀请' | '活动页面' | '线下扫码' | '总部分配'

const sourceConfig: Record<RegisterSource, { color: string; bg: string; icon: typeof QrCode }> = {
  '门店推广码': { color: 'text-blue-700', bg: 'bg-blue-50', icon: QrCode },
  '直播分享': { color: 'text-red-700', bg: 'bg-red-50', icon: Share2 },
  '好友邀请': { color: 'text-green-700', bg: 'bg-green-50', icon: UserPlus },
  '活动页面': { color: 'text-purple-700', bg: 'bg-purple-50', icon: UserCheck },
  '线下扫码': { color: 'text-orange-700', bg: 'bg-orange-50', icon: QrCode },
  '总部分配': { color: 'text-teal-700', bg: 'bg-teal-50', icon: Building2 },
}

const mockRegisters = [
  { id: '1', user: '张秀英', phone: '138****1234', source: '门店推广码' as RegisterSource, time: '2026-03-25 14:32' },
  { id: '2', user: '李大爷', phone: '139****5678', source: '直播分享' as RegisterSource, time: '2026-03-25 12:18' },
  { id: '3', user: '赵阿姨', phone: '136****9012', source: '好友邀请' as RegisterSource, time: '2026-03-24 16:10' },
  { id: '4', user: '王奶奶', phone: '137****3456', source: '门店推广码' as RegisterSource, time: '2026-03-24 11:05' },
  { id: '5', user: '孙大爷', phone: '135****7890', source: '线下扫码' as RegisterSource, time: '2026-03-24 09:30' },
  { id: '6', user: '陈秀芳', phone: '133****2345', source: '门店推广码' as RegisterSource, time: '2026-03-23 19:22' },
  { id: '7', user: '周大爷', phone: '137****5544', source: '活动页面' as RegisterSource, time: '2026-03-23 15:45' },
  { id: '8', user: '刘大爷', phone: '135****7766', source: '门店推广码' as RegisterSource, time: '2026-03-22 10:00' },
  { id: '9', user: '吴阿姨', phone: '158****4321', source: '直播分享' as RegisterSource, time: '2026-03-22 08:50' },
  { id: '10', user: '郑大爷', phone: '186****6543', source: '好友邀请' as RegisterSource, time: '2026-03-21 17:20' },
  { id: '11', user: '黄秀英', phone: '159****8765', source: '门店推广码' as RegisterSource, time: '2026-03-21 14:15' },
  { id: '12', user: '林阿姨', phone: '188****3210', source: '线下扫码' as RegisterSource, time: '2026-03-20 16:30' },
  { id: '13', user: '何大爷', phone: '152****1122', source: '总部分配' as RegisterSource, time: '2026-03-20 10:15' },
  { id: '14', user: '马阿姨', phone: '185****3344', source: '总部分配' as RegisterSource, time: '2026-03-19 09:00' },
]

type FilterSource = 'all' | RegisterSource

const sourceFilterTabs: { key: FilterSource; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: '门店推广码', label: '推广码' },
  { key: '直播分享', label: '直播' },
  { key: '好友邀请', label: '邀请' },
  { key: '活动页面', label: '活动' },
  { key: '线下扫码', label: '线下' },
  { key: '总部分配', label: '总部' },
]

export default function RegisterListPage({ goBack }: { goBack: () => void }) {
  const [activeFilter, setActiveFilter] = useState<FilterSource>('all')
  const [searchText, setSearchText] = useState('')

  const filtered = mockRegisters.filter(item => {
    if (activeFilter !== 'all' && item.source !== activeFilter) return false
    if (searchText && !item.user.includes(searchText) && !item.phone.includes(searchText)) return false
    return true
  })

  const filterCount = (key: FilterSource) => {
    if (key === 'all') return mockRegisters.length
    return mockRegisters.filter(i => i.source === key).length
  }

  return (
    <div className="page-container">
      <PageHeader title="用户注册记录" onBack={goBack} />

      <div className="px-4">
        {/* 搜索 */}
        <div className="relative mb-3">
          <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索用户名或手机号"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            className="age-input pl-12"
          />
        </div>

        {/* 来源筛选 */}
        <div className="flex gap-1 overflow-x-auto py-3">
          {sourceFilterTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-4 py-2.5 rounded-xl text-base font-semibold whitespace-nowrap transition-all ${
                activeFilter === tab.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {tab.label}
              <span className="ml-1 text-sm opacity-80">({filterCount(tab.key)})</span>
            </button>
          ))}
        </div>

        {/* 列表 */}
        <div className="space-y-3 pb-4">
          {filtered.map(item => {
            const cfg = sourceConfig[item.source]
            const Icon = cfg.icon
            return (
              <div key={item.id} className="age-card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <UserCheck size={18} className="text-muted-foreground" />
                    <span className="text-lg font-bold">{item.user}</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-bold ${cfg.bg} ${cfg.color}`}>
                    <Icon size={14} />
                    {item.source}
                  </span>
                </div>
                <div className="space-y-2 text-base">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">手机号</span>
                    <span className="font-semibold">{item.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">注册时间</span>
                    <span className="font-semibold">{item.time}</span>
                  </div>
                </div>
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">暂无注册记录</div>
          )}
        </div>
      </div>
    </div>
  )
}
