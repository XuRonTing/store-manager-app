import { useState } from 'react'
import { Phone, ArrowRight, ShieldCheck, Store, UserCog } from 'lucide-react'
import { useAuth, mockSendCode, mockVerifyCode, type UserAccount, type RoleIdentity } from '../contexts/AuthContext'

interface LoginPageProps {
  onLoginSuccess: () => void
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const { login } = useAuth()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [error, setError] = useState('')
  const [account, setAccount] = useState<UserAccount | null>(null)

  const handleSendCode = () => {
    if (phone.length < 11) { setError('请输入正确的手机号'); return }
    const result = mockSendCode(phone)
    if (!result.success) { setError(result.message); return }
    setError('')
    setCodeSent(true)
    setCountdown(60)
    const timer = setInterval(() => {
      setCountdown(c => { if (c <= 1) { clearInterval(timer); return 0 } return c - 1 })
    }, 1000)
  }

  const handleVerify = () => {
    if (code.length < 4) { setError('请输入验证码'); return }
    const result = mockVerifyCode(phone)
    if (!result.success || !result.account) { setError('验证失败'); return }
    setError('')
    setAccount(result.account)
  }

  const handleSelectIdentity = (identity: RoleIdentity) => {
    login({ ...account!, currentIdentity: identity })
    onLoginSuccess()
  }

  // Step 3: 多角色选择
  if (account && account.identities.length > 1) {
    return (
      <div className="page-container flex flex-col">
        <div className="bg-primary text-primary-foreground px-5 pt-10 pb-8">
          <h1 className="text-2xl font-bold">选择登录身份</h1>
          <p className="text-primary-foreground/80 mt-1">{account.phone} ({account.name})</p>
        </div>
        <div className="px-4 -mt-4 space-y-3">
          {account.identities.map(identity => (
            <button
              key={identity.id}
              onClick={() => handleSelectIdentity(identity)}
              className="age-card w-full flex items-center gap-4 p-5 active:bg-secondary/60 transition-colors"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                {identity.role === '区域经理'
                  ? <UserCog size={28} className="text-primary" />
                  : <Store size={28} className="text-primary" />
                }
              </div>
              <div className="flex-1 text-left">
                <div className="text-lg font-bold">{identity.shopName}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{identity.role}</div>
              </div>
              <ArrowRight size={22} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Step 1-2: 登录表单
  return (
    <div className="page-container flex flex-col">
      <div className="bg-primary text-primary-foreground px-5 pt-12 pb-10">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-primary-foreground/20 rounded-2xl flex items-center justify-center">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">直播电商管家</h1>
            <p className="text-primary-foreground/80 mt-0.5 text-base">门店运营管理平台</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-5">
        <div className="age-card space-y-5">
          {/* 手机号 */}
          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">手机号</label>
            <div className="flex items-center gap-3 bg-secondary/60 rounded-xl px-4 py-3">
              <Phone size={20} className="text-muted-foreground flex-shrink-0" />
              <input
                type="tel"
                maxLength={11}
                placeholder="请输入手机号"
                value={phone}
                onChange={e => { setPhone(e.target.value.replace(/\D/g, '')); setError('') }}
                className="flex-1 bg-transparent outline-none text-lg"
              />
            </div>
          </div>

          {/* 验证码 */}
          {codeSent && (
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">验证码</label>
              <div className="flex items-center gap-3 bg-secondary/60 rounded-xl px-4 py-3">
                <ShieldCheck size={20} className="text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  maxLength={6}
                  placeholder="请输入验证码"
                  value={code}
                  onChange={e => { setCode(e.target.value.replace(/\D/g, '')); setError('') }}
                  className="flex-1 bg-transparent outline-none text-lg tracking-widest"
                />
                <button
                  onClick={countdown === 0 ? handleSendCode : undefined}
                  disabled={countdown > 0}
                  className="text-sm text-primary font-semibold whitespace-nowrap disabled:text-muted-foreground"
                >
                  {countdown > 0 ? `${countdown}s` : '重新获取'}
                </button>
              </div>
            </div>
          )}

          {/* 错误提示 */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* 按钮 */}
          {!codeSent ? (
            <button onClick={handleSendCode} disabled={phone.length < 11} className="age-btn bg-primary text-primary-foreground w-full disabled:opacity-50">
              获取验证码
            </button>
          ) : (
            <button onClick={handleVerify} disabled={code.length < 4} className="age-btn bg-primary text-primary-foreground w-full disabled:opacity-50">
              登录
            </button>
          )}
        </div>

        {/* 提示 */}
        <p className="text-center text-sm text-muted-foreground mt-5">
          演示账号：13800005678（多身份）或 13900001234（单身份）
        </p>
      </div>
    </div>
  )
}
