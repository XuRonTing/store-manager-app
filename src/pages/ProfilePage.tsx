import { useState } from 'react'
import { ChevronRight, BookOpen, Users, QrCode, Package, Settings, LogOut, MessageSquare, Store, Wallet, RotateCcw, Truck, ArrowRight, UserCog, X, Check, Bell, Info } from 'lucide-react'
import type { PageKey } from '../App'
import { useAuth, type RoleIdentity } from '../contexts/AuthContext'

interface ProfilePageProps {
  navigate: (page: PageKey, params?: Record<string, unknown>) => void
}

const menuItems: { key: PageKey; label: string; icon: typeof BookOpen; desc?: string }[] = [
  { key: 'commission', label: '我的提成', icon: Wallet, desc: '可提现 ¥9,151.70' },
  { key: 'after-sales', label: '售后管理', icon: RotateCcw, desc: '售后单 · 发起售后' },
  { key: 'inbound-logistics', label: '到货物流', icon: Truck, desc: '厂家发货物流跟踪' },
  { key: 'shop', label: '商品管理', icon: Store, desc: '直播商品 · 货架商品' },
  { key: 'learning', label: '学习空间', icon: BookOpen, desc: '新手入门 · 开店进阶' },
  { key: 'staff', label: '店员管理', icon: Users, desc: '3名店员' },
  { key: 'promote', label: '拓客推广', icon: QrCode, desc: '推广码 · 招募' },
  { key: 'inventory', label: '库存查看', icon: Package, desc: '进销存管理' },
]

function IdentitySwitcher({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, switchIdentity, currentIdentity } = useAuth()
  if (!open || !user || user.identities.length <= 1) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-sm max-h-[80vh] bg-card rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* 标题栏 */}
        <div className="flex-shrink-0 flex items-center justify-between px-6 pt-6 pb-3">
          <h3 className="text-lg font-bold">切换身份</h3>
          <button onClick={onClose} aria-label="关闭" className="p-1 rounded-full active:bg-secondary transition-colors">
            <X size={22} className="text-muted-foreground" />
          </button>
        </div>
        {/* 身份列表：弹性高度，超出可滚动 */}
        <div className="overflow-y-auto flex-1 overscroll-contain px-4 pb-6 -webkit-overflow-scrolling-touch">
          <div className="space-y-2">
            {user.identities.map(id => {
              const active = id.id === currentIdentity.id
              return (
                <button
                  key={id.id}
                  onClick={() => { switchIdentity(id); onClose() }}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active ? 'bg-primary/10 ring-1 ring-primary' : 'bg-secondary/60 active:bg-secondary'}`}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${active ? 'bg-primary text-primary-foreground' : 'bg-primary/10'}`}>
                    {id.role === '区域经理' ? <UserCog size={24} /> : <Store size={24} />}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="text-base font-bold truncate">{id.shopName}</div>
                    <div className="text-sm text-muted-foreground">{id.role}</div>
                  </div>
                  {active && <Check size={22} className="text-primary flex-shrink-0" />}
                </button>
              )
            })}
          </div>
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}

export default function ProfilePage({ navigate }: ProfilePageProps) {
  const { user, logout, currentIdentity } = useAuth()
  const [showSwitcher, setShowSwitcher] = useState(false)
  const [showMessageSettings, setShowMessageSettings] = useState(false)
  const [showAbout, setShowAbout] = useState(false)

  const hasMultipleIdentities = user && user.identities.length > 1

  return (
    <div className="page-container">
      {/* 个人信息 */}
      <div className="bg-primary text-primary-foreground px-5 pt-8 pb-10">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-primary-foreground/20 rounded-full flex items-center justify-center text-4xl">
            👨‍💼
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold">{user?.name ?? '用户'}</h2>
            <p className="text-primary-foreground/80 text-base mt-1">{user?.phone ?? ''}</p>
            <p className="text-primary-foreground/70 text-sm mt-0.5 truncate">{currentIdentity?.shopName} · {currentIdentity?.role}</p>
          </div>
          {hasMultipleIdentities && (
            <button
              onClick={() => setShowSwitcher(true)}
              className="flex items-center gap-1 bg-primary-foreground/20 rounded-full px-3 py-1.5 text-sm active:bg-primary-foreground/30 transition-colors"
            >
              切换 <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 -mt-5">
        {/* 功能菜单 */}
        <div className="age-card mb-5">
          <h3 className="text-lg font-bold mb-3">功能入口</h3>
          <div className="space-y-1">
            {menuItems.map(({ key, label, icon: Icon, desc }) => (
              <button
                key={key}
                onClick={() => navigate(key)}
                className="w-full flex items-center justify-between p-4 rounded-xl active:bg-secondary/60 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold">{label}</div>
                    {desc && <div className="text-sm text-muted-foreground">{desc}</div>}
                  </div>
                </div>
                <ChevronRight size={22} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>

        {/* 系统功能 */}
        <div className="age-card">
          <div className="space-y-1">
            <button className="w-full flex items-center justify-between p-4 rounded-xl active:bg-secondary/60 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center">
                  <MessageSquare size={24} className="text-muted-foreground" />
                </div>
                <span className="text-lg font-bold">消息设置</span>
              </div>
              <ChevronRight size={22} className="text-muted-foreground" />
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl active:bg-secondary/60 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center">
                  <Settings size={24} className="text-muted-foreground" />
                </div>
                <span className="text-lg font-bold">账号设置</span>
              </div>
              <ChevronRight size={22} className="text-muted-foreground" />
            </button>
            <button
              onClick={logout}
              className="w-full flex items-center justify-between p-4 rounded-xl active:bg-secondary/60 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-secondary rounded-xl flex items-center justify-center">
                  <LogOut size={24} className="text-red-500" />
                </div>
                <span className="text-lg font-bold text-red-500">退出登录</span>
              </div>
              <ChevronRight size={22} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>

      <IdentitySwitcher open={showSwitcher} onClose={() => setShowSwitcher(false)} />

      {/* 消息设置弹窗 */}
      {showMessageSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell size={22} className="text-primary" />
                <h3 className="text-xl font-bold">消息设置</h3>
              </div>
              <button onClick={() => setShowMessageSettings(false)} className="text-muted-foreground">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-3">
              {[
                { label: '订单消息', desc: '订单状态变更通知', enabled: true },
                { label: '售后消息', desc: '售后处理进度通知', enabled: true },
                { label: '系统消息', desc: '系统公告和更新', enabled: false },
                { label: '活动消息', desc: '促销活动提醒', enabled: true },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
                  <div>
                    <div className="text-base font-semibold">{item.label}</div>
                    <div className="text-sm text-muted-foreground">{item.desc}</div>
                  </div>
                  <button className={`w-12 h-7 rounded-full transition-colors ${item.enabled ? 'bg-primary' : 'bg-gray-300'}`}>
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 关于我们弹窗 */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Info size={22} className="text-primary" />
                <h3 className="text-xl font-bold">关于我们</h3>
              </div>
              <button onClick={() => setShowAbout(false)} className="text-muted-foreground">
                <X size={24} />
              </button>
            </div>
            <div className="text-center py-6">
              <div className="text-6xl mb-4">🌸</div>
              <div className="text-2xl font-bold mb-2">馨香花坊</div>
              <div className="text-base text-muted-foreground mb-4">门店管理系统 v1.0.0</div>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>© 2026 馨香花坊科技有限公司</div>
                <div>客服热线: 400-888-8888</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
