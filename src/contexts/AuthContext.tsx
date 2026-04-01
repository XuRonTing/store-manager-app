import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

export interface RoleIdentity {
  id: string
  shopName: string
  role: string       // '店长' | '区域经理' | '店员'
  avatar?: string
}

export interface UserAccount {
  phone: string
  name: string
  identities: RoleIdentity[]
  currentIdentity: RoleIdentity
}

interface AuthContextType {
  user: UserAccount | null
  isLoggedIn: boolean
  currentIdentity: RoleIdentity | null
  login: (account: UserAccount) => void
  switchIdentity: (identity: RoleIdentity) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

// Demo 数据：一个手机号对应多个身份
const MOCK_ACCOUNTS: Record<string, UserAccount> = {
  '13800005678': {
    phone: '138****5678',
    name: '王建国',
    identities: [
      { id: '1', shopName: '馨香花坊·旗舰店', role: '店长' },
      { id: '2', shopName: '馨香花坊·城南店', role: '店长' },
      { id: '3', shopName: '馨香花坊·区域管理', role: '区域经理' },
    ],
    currentIdentity: { id: '1', shopName: '馨香花坊·旗舰店', role: '店长' },
  },
  '13900001234': {
    phone: '139****1234',
    name: '李芳',
    identities: [
      { id: '4', shopName: '馨香花坊·旗舰店', role: '店员' },
    ],
    currentIdentity: { id: '4', shopName: '馨香花坊·旗舰店', role: '店员' },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null)

  const login = useCallback((account: UserAccount) => {
    setUser(account)
  }, [])

  const switchIdentity = useCallback((identity: RoleIdentity) => {
    setUser(prev => prev ? { ...prev, currentIdentity: identity } : null)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, currentIdentity: user?.currentIdentity ?? null, login, switchIdentity, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

/** Mock 登录：发送验证码后查询账号 */
export function mockSendCode(phone: string): { success: boolean; message: string } {
  const masked = phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  const found = Object.keys(MOCK_ACCOUNTS).find(k => k.startsWith(phone.slice(0, 3)))
  if (!found) {
    return { success: false, message: '该手机号未注册' }
  }
  return { success: true, message: `验证码已发送至 ${masked}` }
}

/** Mock 登录：验证码校验 + 获取账号 */
export function mockVerifyCode(phone: string): { success: boolean; account?: UserAccount } {
  const key = Object.keys(MOCK_ACCOUNTS).find(k => k.startsWith(phone.slice(0, 3)))
  if (!key) return { success: false }
  return { success: true, account: MOCK_ACCOUNTS[key] }
}
