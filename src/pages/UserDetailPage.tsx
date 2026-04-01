import { useState } from 'react'
import { Star, Ticket, ShoppingBag, Phone, Calendar, Gift, Clock, Truck, CheckCircle, RotateCcw, QrCode, Share2, UserPlus, UserCheck, Building2, Store, MessageSquare } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type RegisterSource = '门店推广码' | '直播分享' | '好友邀请' | '活动页面' | '线下扫码' | '总部分配'

const sourceConfig: Record<RegisterSource, { color: string; bg: string; icon: typeof QrCode }> = {
  '门店推广码': { color: 'text-blue-700', bg: 'bg-blue-50', icon: QrCode },
  '直播分享': { color: 'text-red-700', bg: 'bg-red-50', icon: Share2 },
  '好友邀请': { color: 'text-green-700', bg: 'bg-green-50', icon: UserPlus },
  '活动页面': { color: 'text-purple-700', bg: 'bg-purple-50', icon: UserCheck },
  '线下扫码': { color: 'text-orange-700', bg: 'bg-orange-50', icon: QrCode },
  '总部分配': { color: 'text-teal-700', bg: 'bg-teal-50', icon: Building2 },
}

interface UserDetailPageProps {
  goBack: () => void
  userId?: string
}

const userData = {
  name: '张秀英', avatar: '👩', phone: '138****1234',
  wechatNickname: '秀英花花', storeRemark: 'VIP客户，偏好玫瑰类', source: '门店推广码' as RegisterSource,
  registerTime: '2025-01-15 09:30', storeName: '阳光花园旗舰店',
  bindTime: '2025-01-15', points: 2580, coupons: 5,
  totalOrders: 12, totalAmount: 3680
}

const mockPoints = [
  { desc: '签到奖励', value: '+10', time: '03-25' },
  { desc: '消费赠送', value: '+50', time: '03-24' },
  { desc: '兑换商品', value: '-200', time: '03-20' },
  { desc: '签到奖励', value: '+10', time: '03-19' },
]

const mockCoupons = [
  { name: '满100减20', expire: '2026-04-30', used: false },
  { name: '满200减50', expire: '2026-04-15', used: false },
  { name: '新品8折券', expire: '2026-03-31', used: true },
]

const deregisteredOrders = [
  { id: 'DD20260215001', items: '鲜花礼盒x1', amount: 198, time: '02-15', storeName: '西单花坊(已注销)', status: '已完成' },
  { id: 'DD20260128003', items: '绿萝盆栽x2', amount: 156, time: '01-28', storeName: '望京鲜花站(已注销)', status: '已退款' },
]

type DetailTab = 'info' | 'points' | 'coupons' | 'orders' | 'history'

export default function UserDetailPage({ goBack }: UserDetailPageProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('orders')

  return (
    <div className="page-container">
      <PageHeader title="客户详情" onBack={goBack} />

      <div className="px-4">
        {/* 用户信息卡 */}
        <div className="age-card mb-4 flex items-center gap-4">
          <span className="text-5xl">{userData.avatar}</span>
          <div className="flex-1">
            <div className="text-2xl font-bold">{userData.name}</div>
            <div className="flex items-center gap-4 mt-2 text-base text-muted-foreground">
              <span className="flex items-center gap-1"><Phone size={16} />{userData.phone}</span>
              <span className="flex items-center gap-1"><Calendar size={16} />{userData.bindTime}</span>
            </div>
          </div>
        </div>

        {/* 基本信息 */}
        <div className="age-card mb-4 space-y-3">
          <div className="text-lg font-bold mb-1">基本信息</div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-base">
            <div className="flex items-center gap-2">
              <MessageSquare size={16} className="text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground whitespace-nowrap">微信昵称</span>
              <span className="font-semibold truncate">{userData.wechatNickname}</span>
            </div>
            <div className="flex items-center gap-2">
              <Store size={16} className="text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground whitespace-nowrap">所属门店</span>
              <span className="font-semibold truncate">{userData.storeName}</span>
            </div>
            <div className="flex items-center gap-2">
              {(() => { const c = sourceConfig[userData.source]; const I = c.icon; return (
                <><I size={16} className={`${c.color} flex-shrink-0`} /></>
              )})()}
              <span className="text-muted-foreground whitespace-nowrap">注册来源</span>
              <span className={`font-semibold truncate ${sourceConfig[userData.source].color}`}>{userData.source}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground whitespace-nowrap">注册时间</span>
              <span className="font-semibold truncate">{userData.registerTime}</span>
            </div>
          </div>
          {userData.storeRemark && (
            <div className="flex items-start gap-2 pt-2 border-t border-border text-base">
              <MessageSquare size={16} className="text-muted-foreground flex-shrink-0 mt-0.5" />
              <span className="text-muted-foreground whitespace-nowrap">门店备注</span>
              <span className="font-semibold text-sm leading-relaxed">{userData.storeRemark}</span>
            </div>
          )}
        </div>

        {/* 资产概览 */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <button onClick={() => setActiveTab('orders')} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
            <ShoppingBag size={24} className="text-muted-foreground mb-1" />
            <span className="text-2xl font-bold">{userData.totalOrders}</span>
            <span className="text-sm text-muted-foreground">订单</span>
          </button>
          <button onClick={() => setActiveTab('coupons')} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
            <Ticket size={24} className="text-primary mb-1" />
            <span className="text-2xl font-bold">{userData.coupons}</span>
            <span className="text-sm text-muted-foreground">优惠券</span>
          </button>
          <button onClick={() => setActiveTab('points')} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
            <Star size={24} className="text-amber-500 mb-1" />
            <span className="text-2xl font-bold">{userData.points}</span>
            <span className="text-sm text-muted-foreground">积分</span>
          </button>
        </div>

        {/* 详情Tab */}
        <div className="age-card">
          <div className="flex gap-1 mb-4">
            {([
              { key: 'orders' as DetailTab, label: '订单' },
              { key: 'coupons' as DetailTab, label: '优惠券' },
              { key: 'points' as DetailTab, label: '积分记录' },
              { key: 'history' as DetailTab, label: '历史门店' },
            ]).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-1 py-2.5 text-center text-base font-semibold rounded-xl transition-all ${
                  activeTab === key ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'points' && (
            <div className="space-y-2">
              {mockPoints.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <div className="text-lg font-semibold">{p.desc}</div>
                    <div className="text-sm text-muted-foreground">{p.time}</div>
                  </div>
                  <span className={`text-xl font-bold ${p.value.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                    {p.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'coupons' && (
            <div className="space-y-2">
              {mockCoupons.map((c, i) => (
                <div key={i} className={`flex items-center justify-between p-4 rounded-xl ${c.used ? 'bg-gray-50 opacity-60' : 'bg-orange-50'}`}>
                  <div>
                    <div className="text-lg font-bold">{c.name}</div>
                    <div className="text-sm text-muted-foreground">有效期至 {c.expire}</div>
                  </div>
                  <span className={`text-base font-bold ${c.used ? 'text-gray-400' : 'text-orange-600'}`}>
                    {c.used ? '已使用' : '未使用'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-2">
              {[
                { id: 'DD001', items: '玫瑰花束x2', amount: 298, time: '03-25', status: '待提货' },
                { id: 'DD002', items: '百合花束x1', amount: 168, time: '03-24', status: '运输中' },
                { id: 'DD003', items: '多肉盆栽x3', amount: 264, time: '03-20', status: '运输中' },
                { id: 'DD004', items: '永生花礼盒x1', amount: 398, time: '03-18', status: '已提货' },
                { id: 'DD005', items: '薰衣草花束x2', amount: 196, time: '03-15', status: '已提货' },
                { id: 'DD006', items: '兰花盆栽x1', amount: 320, time: '03-12', status: '退款/退货' },
              ].map(o => {
                const cfg: Record<string, { color: string; bg: string; icon: typeof Clock }> = {
                  '待提货': { color: 'text-orange-600', bg: 'bg-orange-50', icon: Clock },
                  '运输中': { color: 'text-blue-600', bg: 'bg-blue-50', icon: Truck },
                  '已提货': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
                  '退款/退货': { color: 'text-red-600', bg: 'bg-red-50', icon: RotateCcw },
                }[o.status]!
                const Icon = cfg.icon
                return (
                  <div key={o.id} className="flex items-center justify-between p-4 bg-secondary/60 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${cfg.bg}`}>
                        <Icon size={18} className={cfg.color} />
                      </div>
                      <div>
                        <div className="text-base font-semibold">{o.items}</div>
                        <div className="text-sm text-muted-foreground">{o.time}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm px-2 py-0.5 rounded-md font-bold ${cfg.bg} ${cfg.color}`}>{o.status}</span>
                      <span className="text-lg font-bold text-primary">¥{o.amount}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
          {activeTab === 'history' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-xl text-base text-orange-700">
                <Store size={16} />
                <span className="font-semibold">以下为该客户在已注销门店的历史订单</span>
              </div>
              {deregisteredOrders.map(o => (
                <div key={o.id} className="p-4 bg-secondary/60 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold">{o.items}</span>
                      <span className={`text-sm px-2 py-0.5 rounded-md font-bold ${
                        o.status === '已完成' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>{o.status}</span>
                    </div>
                    <span className="text-lg font-bold text-primary">¥{o.amount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{o.id} · {o.time}</span>
                    <span className="text-orange-500 font-semibold">{o.storeName}</span>
                  </div>
                </div>
              ))}
              {deregisteredOrders.length === 0 && (
                <div className="text-center py-8 text-base text-muted-foreground">暂无历史门店订单</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


