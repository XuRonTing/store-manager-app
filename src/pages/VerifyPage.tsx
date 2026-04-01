import { useState } from 'react'
import { ScanLine, Keyboard, CheckCircle, XCircle, Package, RotateCcw } from 'lucide-react'
import type { PageKey } from '../App'

type VerifyMode = 'pickup' | 'aftersale'

// 模拟扫码匹配到的订单数据
const mockScanOrders: Record<string, { orderNo: string; user: string; phone: string; product: string; coupon: string; amount: string; actual: string; payMethod: string; payFlowNo: string; orderType: string; orderTime: string; address: string; couponName: string }> = {
  'HX001': { orderNo: 'DD20260325001', user: '张秀英', phone: '138****1234', product: '玫瑰花束x2', coupon: 'HX20260326001', amount: '298.00', actual: '278.00', payMethod: '微信支付', payFlowNo: 'WX20260325001345678', orderType: '直播订单', orderTime: '2026-03-25 14:32', address: '北京市朝阳区建国路88号 馨香小区3号楼501', couponName: '满200减20优惠券' },
  'HX002': { orderNo: 'DD20260325002', user: '李大爷', phone: '139****5678', product: '兰花盆栽x1', coupon: 'TH2026032600188', amount: '168.00', actual: '168.00', payMethod: '微信支付', payFlowNo: 'WX20260325002987654', orderType: '直播订单', orderTime: '2026-03-25 15:18', address: '北京市海淀区中关村大街22号 阳光花园6-302', couponName: '' },
}

export default function VerifyPage({ navigate }: { navigate: (page: PageKey, params?: Record<string, unknown>) => void }) {
  const [verifyMode, setVerifyMode] = useState<VerifyMode>('pickup')
  const [lastResult, setLastResult] = useState<'success' | 'fail' | null>(null)
  const [manualCode, setManualCode] = useState('')

  const handleScan = () => {
    const mockCode = Math.random() > 0.5 ? 'HX001' : 'HX002'
    const order = mockScanOrders[mockCode]
    if (order) {
      setLastResult('success')
      if (verifyMode === 'aftersale') {
        setTimeout(() => navigate('after-sales-form', {
          orderId: order.orderNo, userName: order.user, phone: order.phone, product: order.product, orderAmount: order.amount, actualAmount: order.actual, payMethod: order.payMethod, payFlowNo: order.payFlowNo, orderType: order.orderType, orderTime: order.orderTime, address: order.address, couponName: order.couponName,
        }), 1000)
        return
      }
    } else {
      setLastResult('fail')
    }
    setTimeout(() => setLastResult(null), 3000)
  }

  const handleManualVerify = () => {
    if (!manualCode.trim()) return
    const order = mockScanOrders[manualCode.trim()]
    if (order) {
      setLastResult('success')
      setManualCode('')
      if (verifyMode === 'aftersale') {
        setTimeout(() => navigate('after-sales-form', {
          orderId: order.orderNo, userName: order.user, phone: order.phone, product: order.product, orderAmount: order.amount, actualAmount: order.actual, payMethod: order.payMethod, payFlowNo: order.payFlowNo, orderType: order.orderType, orderTime: order.orderTime, address: order.address, couponName: order.couponName,
        }), 1000)
        return
      }
    } else {
      setLastResult('fail')
    }
    setTimeout(() => setLastResult(null), 3000)
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="px-5 py-4">
          <h1 className="text-2xl font-bold">券核销</h1>
        </div>
      </header>

      <div className="px-4">
        {/* 券汇总 */}
        <div className="age-card mb-4">
          <h3 className="text-lg font-bold mb-3">券汇总</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: '总领取', value: '156', color: 'text-primary' },
              { label: '已核销', value: '98', color: 'text-green-600', page: 'verify-records' as PageKey, params: { status: 'verified' } },
              { label: '未核销', value: '58', color: 'text-orange-600', page: 'verify-records' as PageKey, params: { status: 'unverified' } },
            ].map(item => (
              <button
                key={item.label}
                onClick={() => item.page && navigate(item.page, item.params)}
                className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl active:bg-secondary transition-colors"
              >
                <span className={`text-3xl font-bold ${item.color}`}>{item.value}</span>
                <span className="text-sm text-muted-foreground mt-1">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 核销类型选择 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">核销类型</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setVerifyMode('pickup')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                verifyMode === 'pickup'
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-secondary/30'
              }`}
            >
              <Package size={28} className={verifyMode === 'pickup' ? 'text-primary' : 'text-muted-foreground'} />
              <span className={`text-base font-bold ${verifyMode === 'pickup' ? 'text-primary' : 'text-muted-foreground'}`}>提货核销</span>
              <span className="text-sm text-muted-foreground">扫码核销券码/提货码</span>
            </button>
            <button
              onClick={() => setVerifyMode('aftersale')}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                verifyMode === 'aftersale'
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-border bg-secondary/30'
              }`}
            >
              <RotateCcw size={28} className={verifyMode === 'aftersale' ? 'text-orange-600' : 'text-muted-foreground'} />
              <span className={`text-base font-bold ${verifyMode === 'aftersale' ? 'text-orange-600' : 'text-muted-foreground'}`}>售后核销</span>
              <span className="text-sm text-muted-foreground">扫码发起售后申请</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
            {/* 核销结果提示 */}
            {lastResult && (
              <div className={`age-card flex items-center gap-4 ${
                lastResult === 'success' ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
              }`}>
                {lastResult === 'success'
                  ? <CheckCircle size={40} className="text-green-600" />
                  : <XCircle size={40} className="text-red-600" />
                }
                <div>
                  <div className={`text-xl font-bold ${lastResult === 'success' ? 'text-green-700' : 'text-red-700'}`}>
                    {lastResult === 'success' ? '扫码成功' : '核销失败'}
                  </div>
                  <div className="text-base text-muted-foreground">
                    {lastResult === 'success'
                      ? verifyMode === 'aftersale'
                        ? '验证成功，正在跳转售后申请...'
                        : '核销码核验成功'
                      : '核销码无效或已过期'}
                  </div>
                </div>
              </div>
            )}

            {/* 扫码区域 */}
            <button
              onClick={handleScan}
              className={`age-card w-full flex flex-col items-center justify-center py-12 border-2 border-dashed active:bg-primary/10 transition-all ${
                verifyMode === 'aftersale'
                  ? 'bg-orange-50 border-orange-300 active:border-orange-400'
                  : 'bg-primary/5 border-primary/30 active:border-primary'
              }`}
            >
              <div className={`w-24 h-24 rounded-3xl flex items-center justify-center mb-4 ${
                verifyMode === 'aftersale' ? 'bg-orange-100' : 'bg-primary/10'
              }`}>
                <ScanLine size={48} className={verifyMode === 'aftersale' ? 'text-orange-600' : 'text-primary'} />
              </div>
              <span className={`text-xl font-bold ${verifyMode === 'aftersale' ? 'text-orange-600' : 'text-primary'}`}>
                点击扫码{verifyMode === 'aftersale' ? '售后核销' : '核销'}
              </span>
              <span className="text-base text-muted-foreground mt-1">
                {verifyMode === 'aftersale' ? '扫描订单码后填写售后单' : '将核销码对准扫描框'}
              </span>
            </button>

            {/* 手动输入 */}
            <div className="age-card">
              <div className="flex items-center gap-2 mb-3">
                <Keyboard size={22} className="text-muted-foreground" />
                <span className="text-lg font-bold">手动输入核销码</span>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder={verifyMode === 'aftersale' ? '请输入订单码（如HX001）' : '请输入核销码'}
                  value={manualCode}
                  onChange={e => setManualCode(e.target.value)}
                  className="age-input flex-1"
                />
                <button
                  onClick={handleManualVerify}
                  className={`age-btn !min-h-[56px] px-6 ${
                    verifyMode === 'aftersale'
                      ? 'bg-orange-600 text-white'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  核销
                </button>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}
