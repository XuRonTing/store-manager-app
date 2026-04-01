import { useState } from 'react'
import { Wallet, CheckCircle, Clock, XCircle, AlertTriangle, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const withdrawRecords = [
  { id: 'w1', amount: 2000.00, method: '微信零钱', account: '138****5678', time: '2026-03-20 14:30', status: '已到账' },
  { id: 'w2', amount: 1500.00, method: '微信零钱', account: '138****5678', time: '2026-03-15 10:00', status: '已到账' },
  { id: 'w3', amount: 20.00, method: '银行卡', account: '工商银行 ****6789', time: '2026-03-10 16:20', status: '已到账' },
  { id: 'w4', amount: 500.00, method: '微信零钱', account: '138****5678', time: '2026-03-05 09:15', status: '已到账' },
]

const withdrawRules = [
  { title: '分批提现', content: '订单确认收货后 T+1 天可提现 90%，剩余 10% 在 T+10 天后可提现' },
  { title: '提现上限', content: '单笔最高提现金额为 50,000 元，每日最多提现 3 次' },
  { title: '到账时间', content: '提现申请后 1-3 个工作日内到账，节假顺延' },
  { title: '手续费', content: '每笔提现收取 0.6% 手续费，最低 1 元' },
  { title: '提现方式', content: '支持提现至微信零钱、银行卡' },
]

export default function WithdrawPage({ goBack }: { goBack: () => void }) {
  const [amount, setAmount] = useState('')
  const [selectedMethod, setSelectedMethod] = useState('wechat')
  const [activeTab, setActiveTab] = useState<'withdraw' | 'record' | 'rule'>('withdraw')
  const [showRules, setShowRules] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const availableBalance = 8236.53   // 可提现(90%)
  const frozenBalance = 915.17         // 冻结中(T+10可提)
  const balance = availableBalance     // 当前可提现余额
  const parsedAmount = parseFloat(amount) || 0

  const handleWithdraw = () => {
    if (parsedAmount <= 0 || parsedAmount > balance) return
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setAmount('')
    }, 2500)
  }

  const quickAmounts = [100, 500, 1000, 2000, 5000]

  const statusStyle: Record<string, { color: string; bg: string; icon: typeof CheckCircle }> = {
    '已到账': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle },
    '处理中': { color: 'text-blue-600', bg: 'bg-blue-50', icon: Clock },
    '已驳回': { color: 'text-red-600', bg: 'bg-red-50', icon: XCircle },
  }

  return (
    <div className="page-container">
      <PageHeader title="提现" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* Tab 切换 */}
        <div className="flex gap-1 p-1 bg-secondary rounded-2xl">
          {([
            { key: 'withdraw' as const, label: '申请提现' },
            { key: 'record' as const, label: '提现记录' },
            { key: 'rule' as const, label: '提现规则' },
          ]).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 py-3 text-center text-base font-bold rounded-xl transition-all ${
                activeTab === key
                  ? 'bg-card text-primary shadow-sm'
                  : 'text-muted-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* 成功提示 */}
        {showSuccess && (
          <div className="age-card bg-green-50 border-green-300 flex items-center gap-3">
            <CheckCircle size={36} className="text-green-600" />
            <div>
              <div className="text-lg font-bold text-green-700">提现申请已提交</div>
              <div className="text-base text-green-600/70">预计1-3个工作日到账</div>
            </div>
          </div>
        )}

        {activeTab === 'withdraw' && (
          <>
            {/* 可提现余额 */}
            <div className="age-card text-center">
              <div className="text-base text-muted-foreground">可提现余额</div>
              <div className="text-3xl font-bold text-primary mt-1">
                ¥{availableBalance.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}
              </div>
              <div className="flex items-center justify-center gap-4 mt-3 text-base">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-green-600">可提现(90%) ¥{availableBalance.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-orange-500">冻结中(T+10) ¥{frozenBalance.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* 提现金额 */}
            <div className="age-card">
              <h3 className="text-lg font-bold mb-3">提现金额</h3>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">¥</span>
                <input
                  type="number"
                  placeholder="请输入提现金额"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="age-input pl-12 text-3xl font-bold"
                />
              </div>
              {/* 快捷金额 */}
              <div className="flex flex-wrap gap-2 mt-3">
                {quickAmounts.map(amt => (
                  <button
                    key={amt}
                    onClick={() => setAmount(String(amt))}
                    className={`px-4 py-2 rounded-xl text-base font-semibold transition-all ${
                      parsedAmount === amt
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground'
                    }`}
                  >
                    {amt >= 1000 ? `${amt / 1000}千` : amt}
                  </button>
                ))}
                <button
                  onClick={() => setAmount(String(balance))}
                  className={`px-4 py-2 rounded-xl text-base font-semibold transition-all ${
                    parsedAmount === balance
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  全部提现
                </button>
              </div>
              {/* 手续费提示 */}
              {parsedAmount > 0 && (
                <div className="mt-3 p-3 bg-secondary/60 rounded-xl text-base text-muted-foreground">
                  实际到账：<span className="font-bold text-foreground">
                    ¥{(parsedAmount - Math.max(1, parsedAmount * 0.006)).toFixed(2)}
                  </span>
                  <span className="text-sm ml-2">（手续费 {(Math.max(1, parsedAmount * 0.006)).toFixed(2)} 元）</span>
                </div>
              )}
            </div>

            {/* 提现方式 */}
            <div className="age-card">
              <h3 className="text-lg font-bold mb-3">提现方式</h3>
              <div className="space-y-2">
                {[
                  { key: 'wechat', label: '微信零钱', desc: '138****5678', icon: '💬' },
                  { key: 'bank', label: '银行卡', desc: '工商银行 ****6789', icon: '🏦' },
                ].map(m => (
                  <button
                    key={m.key}
                    onClick={() => setSelectedMethod(m.key)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                      selectedMethod === m.key ? 'bg-primary/5 border-2 border-primary' : 'bg-secondary/60 border-2 border-transparent'
                    }`}
                  >
                    <span className="text-2xl">{m.icon}</span>
                    <div className="flex-1 text-left">
                      <div className="text-lg font-bold">{m.label}</div>
                      <div className="text-sm text-muted-foreground">{m.desc}</div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedMethod === m.key ? 'border-primary bg-primary' : 'border-border'
                    }`}>
                      {selectedMethod === m.key && <div className="w-3 h-3 bg-white rounded-full" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 提现按钮 */}
            <button
              onClick={handleWithdraw}
              disabled={parsedAmount <= 0 || parsedAmount > balance}
              className={`age-btn w-full ${
                parsedAmount > 0 && parsedAmount <= balance
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {parsedAmount <= 0 ? '请输入提现金额' : parsedAmount > balance ? '金额超出余额' : '确认提现'}
            </button>

            {/* 提现规则简述 */}
            <button
              onClick={() => setActiveTab('rule')}
              className="w-full flex items-center justify-center gap-2 py-3 text-base text-muted-foreground"
            >
              <AlertTriangle size={16} />
              <span>提现前请了解规则</span>
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {activeTab === 'record' && (
          <div className="age-card">
            <h3 className="text-lg font-bold mb-4">提现记录</h3>
            <div className="space-y-3">
              {withdrawRecords.map(record => {
                const style = statusStyle[record.status] || statusStyle['已到账']
                const Icon = style.icon
                return (
                  <div key={record.id} className="p-4 bg-secondary/60 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">-{record.amount.toFixed(2)}</span>
                        <span className={`text-sm px-2 py-0.5 rounded ${style.bg} ${style.color} flex items-center gap-1`}>
                          <Icon size={14} />
                          {record.status}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">{record.time}</span>
                    </div>
                    <div className="text-base text-muted-foreground">
                      {record.method} · {record.account}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {activeTab === 'rule' && (
          <div className="age-card">
            <h3 className="text-lg font-bold mb-4">提现规则</h3>
            <div className="space-y-3">
              {withdrawRules.map((rule, i) => (
                <div key={i} className="p-4 bg-secondary/60 rounded-xl">
                  <div className="text-lg font-bold mb-1">{rule.title}</div>
                  <div className="text-base text-muted-foreground">{rule.content}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-orange-50 rounded-xl">
              <div className="flex items-center gap-2 text-base text-orange-700">
                <AlertTriangle size={18} />
                <span className="font-bold">温馨提示</span>
              </div>
              <p className="text-base text-orange-600/80 mt-1">
                提现前请仔细核对提现账户信息，提现申请提交后无法撤回。如有疑问请联系客服。
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
