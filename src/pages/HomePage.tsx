import { useState, useEffect, useCallback } from 'react'
import { Users, Package, Ticket, Megaphone, Bell, Store, Truck, ShieldCheck, Radio, Sparkles, Gift } from 'lucide-react'
import type { PageKey } from '../App'
import { useAuth } from '../contexts/AuthContext'

interface HomePageProps {
  navigate: (page: PageKey, params?: Record<string, unknown>) => void
}

const quickEntries: { key: PageKey; label: string; icon: typeof Users; desc: string }[] = [
  { key: 'shop', label: '商品管理', icon: Store, desc: '直播商品与货架' },
  { key: 'user', label: '客户管理', icon: Users, desc: '查看门店客户' },
  { key: 'order', label: '订单管理', icon: Package, desc: '处理订单事务' },
  { key: 'verify', label: '券核销', icon: Ticket, desc: '扫码核销优惠券' },
  { key: 'promote', label: '拓客推广', icon: Megaphone, desc: '推广码与招募' },
  { key: 'inventory', label: '库存查看', icon: Package, desc: '进销存管理' },
  { key: 'inbound-logistics', label: '到货物流', icon: Truck, desc: '厂家发货物流' },
  { key: 'after-sales', label: '售后管理', icon: ShieldCheck, desc: '售后单与处理' },
]

const banners = [
  { id: 1, title: '春季鲜花节大促', desc: '全场满200减50，限时3天', bg: 'from-rose-500 to-orange-400', icon: Sparkles },
  { id: 2, title: '直播间入口', desc: '今日14:00准时开播', bg: 'from-violet-500 to-indigo-500', icon: Radio },
  { id: 3, title: '新客专享礼', desc: '注册即送30元优惠券', bg: 'from-emerald-500 to-teal-400', icon: Gift },
]

export default function HomePage({ navigate }: HomePageProps) {
  const { user, currentIdentity } = useAuth()
  const [current, setCurrent] = useState(0)
  const [touchStart, setTouchStart] = useState(0)

  const next = useCallback(() => setCurrent(i => (i + 1) % banners.length), [])

  useEffect(() => {
    const timer = setInterval(next, 4000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="page-container">
      {/* 门店信息 */}
      <div className="bg-primary text-primary-foreground px-5 pt-4 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold leading-tight">{currentIdentity?.shopName ?? '门店'}</h2>
            <p className="text-primary-foreground/80 text-sm mt-0.5">{currentIdentity?.role}：{user?.name ?? ''}</p>
          </div>
          <button onClick={() => navigate('notification')} className="relative p-1.5 active:opacity-70 transition-opacity" aria-label="消息通知">
            <Bell size={22} />
            <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-primary" />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-4">
        {/* Banner轮播 */}
        <div className="mb-4">
          <div
            className="relative overflow-hidden rounded-2xl"
            onTouchStart={e => setTouchStart(e.touches[0].clientX)}
            onTouchEnd={e => {
              const diff = touchStart - e.changedTouches[0].clientX
              if (Math.abs(diff) > 40) {
                setCurrent(c => diff > 0 ? (c + 1) % banners.length : (c - 1 + banners.length) % banners.length)
              }
            }}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {banners.map(b => {
                const Icon = b.icon
                return (
                  <div key={b.id} className={`min-w-full bg-gradient-to-r ${b.bg} p-5 text-white`}>
                    <div className="flex items-center gap-3">
                      <Icon size={40} className="bg-white/20 rounded-2xl p-2.5 flex-shrink-0" />
                      <div>
                        <div className="text-xl font-bold">{b.title}</div>
                        <p className="text-white/90 text-base mt-1">{b.desc}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {banners.map((_, i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-5 bg-white' : 'w-1.5 bg-white/50'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* 汇总数据 */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {([
            { label: '总客户数', value: '1,286', color: 'text-blue-500', bg: 'bg-blue-50', page: 'user' as PageKey, params: {} },
            { label: '成交金额', value: '58.6万', color: 'text-amber-500', bg: 'bg-amber-50', page: 'statistics' as PageKey, params: {} },
            { label: '退款金额', value: '1,230元', color: 'text-red-500', bg: 'bg-red-50', page: 'statistics' as PageKey, params: {} },
            { label: '待收货', value: '23', color: 'text-orange-500', bg: 'bg-orange-50', page: 'order' as PageKey, params: { tab: 3 } },
          ]).map(s => (
            <button
              key={s.label}
              onClick={() => navigate(s.page, s.params)}
              className="flex flex-col items-center py-2.5 px-1 bg-secondary/60 rounded-xl active:bg-secondary transition-colors"
            >
              <span className={`text-lg font-bold ${s.color}`}>{s.value}</span>
              <span className="text-xs text-muted-foreground mt-0.5">{s.label}</span>
            </button>
          ))}
        </div>

        {/* 待办事项 */}
        <div className="age-card mb-5">
          <h3 className="text-lg font-bold mb-3">待办事项</h3>
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => navigate('order' as PageKey)}
              className="flex flex-col items-center gap-1.5 p-3 bg-red-50 rounded-xl active:bg-red-100 transition-colors"
            >
              <div className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base">8</span>
              </div>
              <span className="text-sm font-semibold text-red-700">待核销</span>
            </button>
            <button
              onClick={() => navigate('order' as PageKey, { tab: 0 })}
              className="flex flex-col items-center gap-1.5 p-3 bg-amber-50 rounded-xl active:bg-amber-100 transition-colors"
            >
              <div className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base">6</span>
              </div>
              <span className="text-sm font-semibold text-amber-700">待发货</span>
            </button>
            <button
              onClick={() => navigate('order' as PageKey, { tab: 3 })}
              className="flex flex-col items-center gap-1.5 p-3 bg-orange-50 rounded-xl active:bg-orange-100 transition-colors"
            >
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base">5</span>
              </div>
              <span className="text-sm font-semibold text-orange-700">待收货</span>
            </button>
            <button
              onClick={() => navigate('after-sales')}
              className="flex flex-col items-center gap-1.5 p-3 bg-blue-50 rounded-xl active:bg-blue-100 transition-colors"
            >
              <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-base">3</span>
              </div>
              <span className="text-sm font-semibold text-blue-700">售后处理</span>
            </button>
          </div>
        </div>

        {/* 快捷入口 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">快捷入口</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickEntries.map(({ key, label, icon: Icon, desc }) => (
              <button
                key={key}
                onClick={() => navigate(key)}
                className="flex flex-col items-center gap-3 p-4 bg-secondary/60 rounded-2xl active:bg-secondary transition-colors"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Icon size={30} className="text-primary" />
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold">{label}</div>
                  <div className="text-sm text-muted-foreground">{desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
