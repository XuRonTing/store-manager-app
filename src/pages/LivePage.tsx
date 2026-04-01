import { useState } from 'react'
import { Eye, Users, Clock, CheckCircle, Radio, ChevronRight, Share2, Copy, CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type LiveStatus = '即将开播' | '直播中' | '已完播'

const statusTabs: (LiveStatus | '全部')[] = ['全部', '直播中', '即将开播', '已完播']

interface LiveRoom {
  id: string
  name: string
  date: string
  status: LiveStatus
  cover: string
  viewers?: number
  customers?: number
  buyers?: number
  amount?: number
  rate?: string
}

const liveRooms: LiveRoom[] = [
  { id: '1', name: '春季鲜花专场', date: '03-26 14:00', status: '直播中', cover: '🌹', viewers: 86, customers: 520, buyers: 23, amount: 6800, rate: '72%' },
  { id: '2', name: '母亲节预热专场', date: '03-26 19:00', status: '即将开播', cover: '🌷' },
  { id: '3', name: '周末限时特惠', date: '03-27 10:00', status: '即将开播', cover: '🎁' },
  { id: '4', name: '新品首发专场', date: '03-25 14:00', status: '已完播', cover: '🌸', viewers: 368, customers: 520, buyers: 89, amount: 28600, rate: '71%' },
  { id: '5', name: '鲜花养护教学', date: '03-24 19:00', status: '已完播', cover: '🪴', viewers: 245, customers: 480, buyers: 62, amount: 18400, rate: '65%' },
  { id: '6', name: '元宵节花艺直播', date: '03-22 20:00', status: '已完播', cover: '🏮', viewers: 412, customers: 550, buyers: 120, amount: 42300, rate: '78%' },
]

const statusStyle: Record<LiveStatus, { bg: string; color: string; icon: typeof Radio }> = {
  '直播中': { bg: 'bg-red-50 border-red-200', color: 'text-red-600', icon: Radio },
  '即将开播': { bg: 'bg-orange-50 border-orange-200', color: 'text-orange-600', icon: Clock },
  '已完播': { bg: 'bg-secondary', color: 'text-muted-foreground', icon: CheckCircle },
}

export default function LivePage({ navigate }: { navigate: (page: string, params?: Record<string, unknown>) => void }) {
  const [activeTab, setActiveTab] = useState(0)

  const currentTab = statusTabs[activeTab]
  const filtered = currentTab === '全部' ? liveRooms : liveRooms.filter(r => r.status === currentTab)

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="px-5 py-4">
          <h1 className="text-2xl font-bold">直播间</h1>
        </div>
      </header>

      <div className="px-4">
        {/* Tab 切换 */}
        <div className="flex gap-1 mb-4 p-1 bg-secondary rounded-2xl">
          {statusTabs.map((tab, i) => {
            const count = tab === '全部' ? liveRooms.length : liveRooms.filter(r => r.status === tab).length
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-lg font-bold transition-all ${
                  activeTab === i
                    ? 'bg-card text-primary shadow-sm'
                    : 'text-muted-foreground'
                }`}
              >
                {tab}
                <span className={`text-sm px-1.5 py-0.5 rounded-full ${
                  activeTab === i ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                }`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* 直播间列表 */}
        <div className="space-y-3">
          {filtered.map(room => {
            const style = statusStyle[room.status]
            const Icon = style.icon
            return (
              <button
                key={room.id}
                onClick={() => navigate('live-detail', { roomId: room.id })}
                className="age-card w-full text-left active:bg-secondary/30"
              >
                <div className="flex gap-4">
                  {/* 封面 */}
                  <div className={`w-24 h-24 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 ${style.bg} border`}>
                    {room.cover}
                  </div>
                  {/* 信息 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold truncate pr-2">{room.name}</h3>
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg flex-shrink-0 text-sm font-bold ${style.bg} ${style.color}`}>
                        {room.status === '直播中' && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                        <Icon size={14} />
                        {room.status}
                      </div>
                    </div>
                    <div className="text-base text-muted-foreground mt-1">{room.date}</div>
                    {room.status !== '即将开播' && room.viewers != null && (
                      <div className="flex items-center gap-4 mt-2 text-base">
                        <span className="flex items-center gap-1"><Eye size={16} className="text-muted-foreground" />{room.viewers}人观看</span>
                        <span className="flex items-center gap-1"><Users size={16} className="text-muted-foreground" />{room.customers}客户</span>
                        <span className="font-bold text-primary">¥{(room.amount! / 10000).toFixed(1)}万</span>
                      </div>
                    )}
                    {room.status === '即将开播' && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-base text-orange-600 font-semibold">即将开播，点击查看详情</span>
                        <ChevronRight size={18} className="text-orange-400" />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground text-lg">
              暂无{statusTabs[activeTab] === '全部' ? '' : statusTabs[activeTab] + '的'}直播间
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
