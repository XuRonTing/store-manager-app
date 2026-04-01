import { useState } from 'react'
import {
  Bell, Megaphone, Building2, Smartphone, BookOpen,
  CheckCircle, ChevronRight, Filter, Circle
} from 'lucide-react'
import PageHeader from '../components/PageHeader'

type MsgType = 'all' | 'system' | 'activity' | 'hq' | 'app' | 'learning'

interface Notification {
  id: string
  type: MsgType
  title: string
  content: string
  time: string
  read: boolean
}

const typeTabs: { key: MsgType; label: string; icon: typeof Bell }[] = [
  { key: 'all', label: '全部', icon: Bell },
  { key: 'system', label: '系统通知', icon: Megaphone },
  { key: 'activity', label: '活动消息', icon: Megaphone },
  { key: 'hq', label: '总部通知', icon: Building2 },
  { key: 'app', label: '版本更新', icon: Smartphone },
  { key: 'learning', label: '学习内容', icon: BookOpen },
]

const typeConfig: Record<Exclude<MsgType, 'all'>, { color: string; bg: string }> = {
  system: { color: 'text-blue-600', bg: 'bg-blue-50' },
  activity: { color: 'text-orange-600', bg: 'bg-orange-50' },
  hq: { color: 'text-violet-600', bg: 'bg-violet-50' },
  app: { color: 'text-emerald-600', bg: 'bg-emerald-50' },
  learning: { color: 'text-amber-600', bg: 'bg-amber-50' },
}

const typeLabel: Record<Exclude<MsgType, 'all'>, string> = {
  system: '系统通知',
  activity: '活动消息',
  hq: '总部通知',
  app: '版本更新',
  learning: '学习内容',
}

const mockData: Notification[] = [
  { id: 'n1', type: 'system', title: '订单提现规则更新', content: '门店提现已更新为分批提现模式：确认收货后T+1天可提现90%，剩余10%在T+10天后可提现。请知悉。', time: '03-27 10:00', read: false },
  { id: 'n2', type: 'activity', title: '春季鲜花节大促开始', content: '全场满200减50活动已开启，活动时间3月27日-3月30日，请在商品管理中确认参与活动的商品。', time: '03-27 09:00', read: false },
  { id: 'n3', type: 'hq', title: '关于新增"已注销门店"订单查询功能', content: '总部通知：系统已支持查看已注销门店的历史订单数据，便于门店承接原客户服务。', time: '03-26 16:30', read: false },
  { id: 'n4', type: 'learning', title: '新课程上线：直播带货话术实战', content: '学习空间新增《直播带货话术实战》课程，共12节，助您提升直播间转化率。', time: '03-26 14:00', read: true },
  { id: 'n5', type: 'app', title: 'APP v2.3.0 版本更新', content: '本次更新：1.新增发货功能；2.库存预警提醒；3.待办事项增加待发货；4.提现页面优化。请更新至最新版本。', time: '03-26 10:00', read: true },
  { id: 'n6', type: 'system', title: '系统维护通知', content: '系统将于3月28日凌晨2:00-4:00进行维护升级，期间部分功能可能暂时不可用，请提前做好安排。', time: '03-25 18:00', read: true },
  { id: 'n7', type: 'activity', title: '邀请新客奖励活动', content: '通过推广码邀请新客户注册，每成功一位奖励30元优惠券。活动截止至4月30日。', time: '03-25 09:00', read: true },
  { id: 'n8', type: 'hq', title: '清明节放假安排通知', content: '总部通知：清明节期间（4月4日-4月6日），客服热线调整服务时间为9:00-18:00，物流可能存在延迟。', time: '03-24 15:00', read: true },
  { id: 'n9', type: 'learning', title: '新课程上线：客户关系维护技巧', content: '学习空间新增《客户关系维护技巧》课程，共8节，涵盖客户分类、沟通话术、复购引导等内容。', time: '03-24 10:00', read: true },
  { id: 'n10', type: 'app', title: 'APP v2.2.0 版本更新', content: '本次更新：1.新增已注销门店历史订单查看；2.订单详情新增确收状态；3.优化首页待办提醒。', time: '03-22 11:00', read: true },
  { id: 'n11', type: 'system', title: '库存预警功能上线', content: '系统已支持库存预警功能，当商品库存低于阈值时将在库存页面显示预警提示。', time: '03-22 09:00', read: true },
  { id: 'n12', type: 'hq', title: '关于调整提现手续费的公告', content: '自3月25日起，提现手续费调整为每笔0.6%，最低1元。具体请查看提现规则。', time: '03-20 14:00', read: true },
]

export default function NotificationPage({ goBack, navigate }: { goBack: () => void; navigate?: (page: string) => void }) {
  const [activeTab, setActiveTab] = useState<MsgType>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = activeTab === 'all'
    ? mockData
    : mockData.filter(n => n.type === activeTab)

  const unreadCount = mockData.filter(n => !n.read).length

  const handleMarkAllRead = () => {
    mockData.forEach(n => { n.read = true })
    setActiveTab(activeTab) // force re-render
  }

  return (
    <div className="page-container">
      <PageHeader
        title="站内信"
        onBack={goBack}
        rightAction={
          unreadCount > 0 ? (
            <button onClick={handleMarkAllRead} className="text-primary text-base font-semibold active:opacity-70">
              全部已读
            </button>
          ) : undefined
        }
      />

      <div className="px-4 space-y-4">
        {/* 消息统计 */}
        <div className="age-card">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bell size={20} className="text-primary" />
              <span className="text-lg font-bold">消息概览</span>
            </div>
            <span className="text-base text-muted-foreground">共 {mockData.length} 条</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {typeTabs.filter(t => t.key !== 'all').map(({ key, label, icon: Icon }) => {
              const count = mockData.filter(n => n.type === key && !n.read).length
              const cfg = typeConfig[key]
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all ${
                    activeTab === key
                      ? `${cfg.bg} ring-2 ring-offset-1`
                      : 'bg-secondary/40 active:bg-secondary/60'
                  }`}
                  style={activeTab === key ? { ringColor: `hsl(var(--primary) / 0.2)` } : undefined}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${cfg.bg}`}>
                    <Icon size={16} className={cfg.color} />
                  </div>
                  <span className="text-xs font-semibold text-foreground leading-tight">{label}</span>
                  {count > 0 && (
                    <span className="min-w-[1.1rem] h-[1.1rem] flex items-center justify-center rounded-full bg-red-500 text-white text-[0.6rem] font-bold leading-none px-1">
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* 消息列表 */}
        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-12 text-base text-muted-foreground">暂无消息</div>
          )}
          {filtered.map(msg => {
            const cfg = typeConfig[msg.type]
            const expanded = expandedId === msg.id
            return (
              <button
                key={msg.id}
                onClick={() => setExpandedId(expanded ? null : msg.id)}
                className="age-card w-full text-left flex items-start gap-3"
              >
                {!msg.read && (
                  <Circle size={8} className="text-red-500 flex-shrink-0 mt-2 fill-red-500" />
                )}
                {msg.read && <div className="w-2 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-base font-bold truncate">{msg.title}</span>
                    <span className="text-sm text-muted-foreground flex-shrink-0 ml-2">{msg.time}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-xs px-2 py-0.5 rounded-md font-semibold ${cfg.bg} ${cfg.color}`}>
                      {typeLabel[msg.type]}
                    </span>
                  </div>
                  <p className={`text-base text-muted-foreground leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
                    {msg.content}
                  </p>
                  {expanded && (
                    <div className="flex items-center gap-1 mt-2 text-sm text-primary font-semibold">
                      <span>展开全文</span>
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
