import {
  Home, Radio, ShoppingCart, ScanLine, User
} from 'lucide-react'
import type { PageKey } from '../App'

interface BottomNavProps {
  current: PageKey
  onNavigate: (page: PageKey) => void
}

const tabs: { key: PageKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: '首页', icon: Home },
  { key: 'live', label: '直播', icon: Radio },
  { key: 'order', label: '订单', icon: ShoppingCart },
  { key: 'verify', label: '核销', icon: ScanLine },
  { key: 'profile', label: '我的', icon: User },
]

export default function BottomNav({ current, onNavigate }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-50 safe-bottom"
      style={{
        background: 'hsl(0 0% 100% / 0.88)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderTop: '1px solid hsl(220 13% 90% / 0.5)',
        boxShadow: '0 -1px 12px hsl(220 20% 40% / 0.06)',
      }}
    >
      <div className="flex items-stretch justify-around h-[4.2rem]">
        {tabs.map(({ key, label, icon: Icon }) => {
          const active = current === key
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 transition-all duration-300 ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
            >
              <div className={`relative flex items-center justify-center w-10 h-10 rounded-2xl transition-all duration-300 ${
                active ? 'bg-primary/10' : ''
              }`}>
                {active && (
                  <div className="absolute -bottom-1 w-5 h-1 rounded-full bg-primary transition-all duration-300" />
                )}
                <Icon size={active ? 24 : 22} strokeWidth={active ? 2.5 : 1.8} className="transition-all duration-300" />
              </div>
              <span className={`text-xs transition-all duration-300 ${active ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
