import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { Truck, Phone, User, Package, RotateCcw, ScanLine, Keyboard, CheckCircle, XCircle, CircleDot, ClipboardCheck, AlertCircle, CheckSquare, AlertTriangle } from 'lucide-react'

interface OrderDetailPageProps {
  goBack: () => void
  orderId?: string
  initialStatus?: string
}

const orderData: Record<string, {
  id: string
  status: string
  user: string
  phone: string
  time: string
  type: string
  items: { name: string; spec: string; qty: number; price: number }[]
  freight: number
  discount: number
  total: number
  actual: number
  address: string
  logistics?: { company: string; no: string; status: string }
  pickupCode?: string
  couponCode?: string
  couponName?: string
  payFlowNo?: string
}> = {
  'DD20260325001': {
    id: 'DD20260325001',
    status: '待核销',
    user: '张秀英',
    phone: '138****1234',
    time: '2026-03-25 14:32',
    type: '直播订单',
    items: [
      { name: '玫瑰花束（红）', spec: '大型', qty: 2, price: 149 },
    ],
    freight: 0,
    discount: 20,
    total: 298,
    actual: 278,
    address: '北京市朝阳区建国路88号 馨香小区3号楼501',
    couponCode: 'HX20260326001',
    couponName: '满200减20优惠券',
    payFlowNo: 'WX20260325001345678',
  },
  'DD20260325002': {
    id: 'DD20260325002',
    status: '待收货',
    user: '李大爷',
    phone: '139****5678',
    time: '2026-03-25 15:18',
    type: '直播订单',
    items: [
      { name: '多肉盆栽', spec: '大型', qty: 1, price: 168 },
    ],
    freight: 0,
    discount: 0,
    total: 168,
    actual: 168,
    address: '北京市海淀区中关村大街22号 阳光花园6-302',
    logistics: { company: '顺丰速运', no: 'SF1234567890', status: '已送达' },
    pickupCode: 'TH2026032600188',
    payFlowNo: 'WX20260325002987654',
  },
  'DD20260323006': {
    id: 'DD20260323006',
    status: '已完成',
    user: '陈秀芳',
    phone: '136****9988',
    time: '2026-03-23 11:45',
    type: '商城订单',
    items: [
      { name: '薰衣草花束', spec: '中号', qty: 1, price: 199 },
    ],
    freight: 0,
    discount: 30,
    total: 199,
    actual: 169,
    address: '北京市丰台区南三环西路18号 芳城园2-501',
    logistics: { company: '中通快递', no: 'ZT9876543210', status: '已签收' },
    payFlowNo: 'WX20260323009876543',
  },
  'DD20260323005': {
    id: 'DD20260323005',
    status: '待发货',
    user: '刘大爷',
    phone: '135****7766',
    time: '2026-03-23 20:10',
    type: '直播订单',
    items: [
      { name: '兰花盆栽', spec: '大型', qty: 2, price: 178 },
    ],
    freight: 0,
    discount: 0,
    total: 356,
    actual: 356,
    address: '北京市西城区复兴门外大街9号 金融街10-602',
    payFlowNo: 'WX20260323112223344',
  },
  'DD20260322007': {
    id: 'DD20260322007',
    status: '售后',
    user: '周大爷',
    phone: '137****5544',
    time: '2026-03-22 19:30',
    type: '直播订单',
    items: [
      { name: '盆栽组合', spec: '默认', qty: 1, price: 420 },
    ],
    freight: 0,
    discount: 50,
    total: 420,
    actual: 370,
    address: '北京市东城区安定门外大街6号 兴化苑3-201',
    logistics: { company: '顺丰速运', no: 'SF1111222233', status: '退回中' },
    payFlowNo: 'WX20260322445566778',
  },
}

export default function OrderDetailPage({ goBack, navigate, orderId, initialStatus }: OrderDetailPageProps) {
  const currentOrder = orderData[orderId || 'DD20260325001'] || orderData['DD20260325001']
  const isVerify = currentOrder.status === '待核销'
  const isPickup = currentOrder.status === '待收货'
  const isCompleted = currentOrder.status === '已完成'
  const isPending = currentOrder.status === '待发货'
  const isAfterSale = currentOrder.status === '售后'
  const isFinished = isCompleted || isPending || isAfterSale

  const [confirmed, setConfirmed] = useState(false)
  const [showPickup, setShowPickup] = useState(false)
  const [pickupCode, setPickupCode] = useState('')
  const [pickupResult, setPickupResult] = useState<'success' | 'fail' | null>(null)
  const [showAfterSaleVerify, setShowAfterSaleVerify] = useState(false)
  const [afterSaleCode, setAfterSaleCode] = useState('')
  const [afterSaleResult, setAfterSaleResult] = useState<'success' | 'fail' | null>(null)
  const [showShipForm, setShowShipForm] = useState(false)
  const [shipCompany, setShipCompany] = useState('')
  const [shipNo, setShipNo] = useState('')
  const [shipResult, setShipResult] = useState<'success' | null>(null)
  const [showConfirmReceipt, setShowConfirmReceipt] = useState(false)
  const [showDamageExchange, setShowDamageExchange] = useState(false)

  const statusLabel = isVerify && confirmed ? '已核销'
    : isVerify ? '待核销'
    : isPickup && confirmed ? '已交付'
    : isPickup ? '待收货'
    : currentOrder.status

  const statusHint = confirmed
    ? (isVerify ? '核销成功，订单已完成' : '提货码核验成功，订单已完成')
    : isVerify ? '请扫码核销用户出示的核销码'
    : isPickup ? '请用户出示提货码完成交付'
    : isCompleted ? '订单已完成，感谢您的支持'
    : isPending ? '商品准备中，请耐心等待发货'
    : isAfterSale ? '售后处理中，请关注进度'
    : ''

  const handleScanPickup = () => {
    // 模拟扫码成功
    setPickupCode(isVerify ? (currentOrder.couponCode || '') : (currentOrder.pickupCode || ''))
    setPickupResult('success')
    setTimeout(() => {
      setPickupResult(null)
      setConfirmed(true)
      setShowPickup(false)
    }, 1500)
  }

  const handleManualVerify = () => {
    if (!pickupCode.trim()) return
    const targetCode = isVerify ? (currentOrder.couponCode || '') : (currentOrder.pickupCode || '')
    if (pickupCode === targetCode) {
      setPickupResult('success')
      setTimeout(() => {
        setPickupResult(null)
        setConfirmed(true)
        setShowPickup(false)
      }, 1500)
    } else {
      setPickupResult('fail')
      setTimeout(() => setPickupResult(null), 2000)
    }
  }

  // 发起售后 - 非已完成订单需先验提货码
  const needVerifyForAfterSale = !isCompleted && !isAfterSale

  const handleInitAfterSale = () => {
    if (needVerifyForAfterSale) {
      setShowAfterSaleVerify(true)
    } else {
      navigate?.('after-sales-form', {
        orderId: currentOrder.id,
        userName: currentOrder.user,
        phone: currentOrder.phone,
        product: currentOrder.items.map(i => `${i.name}x${i.qty}`).join('、'),
        orderAmount: String(currentOrder.total),
        actualAmount: String(currentOrder.actual),
        orderType: currentOrder.type,
        orderTime: currentOrder.time,
        address: currentOrder.address,
        couponName: currentOrder.couponName,
        logisticsCompany: currentOrder.logistics?.company,
        logisticsStatus: currentOrder.logistics?.status,
        payFlowNo: currentOrder.payFlowNo,
      })
    }
  }

  const handleAfterSaleScan = () => {
    const targetCode = isVerify ? (currentOrder.couponCode || '') : (currentOrder.pickupCode || '')
    setAfterSaleCode(targetCode)
    setAfterSaleResult('success')
    setTimeout(() => {
      setAfterSaleResult(null)
      setShowAfterSaleVerify(false)
      setAfterSaleCode('')
      navigate?.('after-sales-form', {
        orderId: currentOrder.id,
        userName: currentOrder.user,
        phone: currentOrder.phone,
        product: currentOrder.items.map(i => `${i.name}x${i.qty}`).join('、'),
        orderAmount: String(currentOrder.total),
        actualAmount: String(currentOrder.actual),
        orderType: currentOrder.type,
        orderTime: currentOrder.time,
        address: currentOrder.address,
        couponName: currentOrder.couponName,
        logisticsCompany: currentOrder.logistics?.company,
        logisticsStatus: currentOrder.logistics?.status,
        payFlowNo: currentOrder.payFlowNo,
      })
    }, 1500)
  }

  const handleAfterSaleManualVerify = () => {
    if (!afterSaleCode.trim()) return
    const targetCode = isVerify ? (currentOrder.couponCode || '') : (currentOrder.pickupCode || '')
    if (afterSaleCode === targetCode) {
      setAfterSaleResult('success')
      setTimeout(() => {
        setAfterSaleResult(null)
        setShowAfterSaleVerify(false)
        setAfterSaleCode('')
        navigate?.('after-sales-form', {
          orderId: currentOrder.id,
          userName: currentOrder.user,
          phone: currentOrder.phone,
          product: currentOrder.items.map(i => `${i.name}x${i.qty}`).join('、'),
          orderAmount: String(currentOrder.total),
          actualAmount: String(currentOrder.actual),
          orderType: currentOrder.type,
          orderTime: currentOrder.time,
          address: currentOrder.address,
          couponName: currentOrder.couponName,
          logisticsCompany: currentOrder.logistics?.company,
          logisticsStatus: currentOrder.logistics?.status,
          payFlowNo: currentOrder.payFlowNo,
        })
      }, 1500)
    } else {
      setAfterSaleResult('fail')
      setTimeout(() => setAfterSaleResult(null), 2000)
    }
  }

  const goToAfterSalesForm = () => {
    navigate?.('after-sales-form', {
      orderId: currentOrder.id,
      userName: currentOrder.user,
      phone: currentOrder.phone,
      product: currentOrder.items.map(i => `${i.name}x${i.qty}`).join('、'),
      orderAmount: String(currentOrder.total),
      actualAmount: String(currentOrder.actual),
      orderType: currentOrder.type,
      orderTime: currentOrder.time,
      address: currentOrder.address,
      couponName: currentOrder.couponName,
      logisticsCompany: currentOrder.logistics?.company,
      logisticsStatus: currentOrder.logistics?.status,
      payFlowNo: currentOrder.payFlowNo,
    })
  }

  const handleShip = () => {
    if (!shipCompany.trim() || !shipNo.trim()) return
    setShipResult('success')
    setTimeout(() => {
      setShipResult(null)
      setShowShipForm(false)
      setShipCompany('')
      setShipNo('')
    }, 1500)
  }

  const expressCompanies = ['顺丰速运', '中通快递', '圆通速递', '韵达快递', '申通快递', '京东物流', '极兔速递']

  return (
    <>
    <div className="page-container">
      <PageHeader title="订单详情" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 状态 */}
        <div className={`age-card text-center py-6 ${
          confirmed ? 'bg-green-50 border-green-200'
          : isVerify ? 'bg-red-50 border-red-200'
          : isPickup ? 'bg-blue-50 border-blue-200'
          : isCompleted ? 'bg-green-50 border-green-200'
          : isPending ? 'bg-orange-50 border-orange-200'
          : 'bg-purple-50 border-purple-200'
        }`}>
          {confirmed ? (
            <>
              <CheckCircle size={40} className="text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-700">{statusLabel}</div>
              <div className="text-base text-green-600/70 mt-1">{statusHint}</div>
            </>
          ) : isVerify ? (
            <>
              <ClipboardCheck size={40} className="text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-red-700">待核销</div>
              <div className="text-base text-red-600/70 mt-1">{statusHint}</div>
            </>
          ) : isPickup ? (
            <>
              <Truck size={40} className="text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-700">待收货</div>
              <div className="text-base text-blue-600/70 mt-1">{statusHint}</div>
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle size={40} className="text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-700">已完成</div>
              <div className="text-base text-green-600/70 mt-1">{statusHint}</div>
            </>
          ) : isPending ? (
            <>
              <Package size={40} className="text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-orange-700">待发货</div>
              <div className="text-base text-orange-600/70 mt-1">{statusHint}</div>
            </>
          ) : (
            <>
              <AlertCircle size={40} className="text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-700">售后中</div>
              <div className="text-base text-purple-600/70 mt-1">{statusHint}</div>
            </>
          )}
        </div>

        {/* 订单信息 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">订单信息</h3>
          <div className="space-y-2 text-base">
            <div className="flex justify-between">
              <span className="text-muted-foreground">订单号</span>
              <span className="font-semibold">{currentOrder.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">订单类型</span>
              <span className="font-semibold">{currentOrder.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">下单时间</span>
              <span className="font-semibold">{currentOrder.time}</span>
            </div>
            {currentOrder.couponName && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">优惠券</span>
                <span className="font-semibold">{currentOrder.couponName}</span>
              </div>
            )}
            {currentOrder.payFlowNo && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">支付流水号</span>
                <span className="font-semibold">{currentOrder.payFlowNo}</span>
              </div>
            )}
          </div>
        </div>

        {/* 用户信息 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">用户信息</h3>
          <div className="space-y-2 text-base">
            <div className="flex items-center gap-3">
              <User size={18} className="text-muted-foreground" />
              <span className="font-semibold">{currentOrder.user}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-muted-foreground" />
              <span>{currentOrder.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Package size={18} className="text-muted-foreground" />
              <span>{currentOrder.address}</span>
            </div>
          </div>
        </div>

        {/* 商品信息 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">商品信息</h3>
          <div className="space-y-3">
            {currentOrder.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <div className="text-lg font-semibold">{item.name}</div>
                  <div className="text-sm text-muted-foreground">{item.spec} x{item.qty}</div>
                </div>
                <span className="text-lg font-bold">¥{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 金额信息 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">金额明细</h3>
          <div className="space-y-2 text-base">
            <div className="flex justify-between">
              <span className="text-muted-foreground">订单金额</span>
              <span className="font-semibold">¥{currentOrder.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">运费</span>
              <span className="font-semibold">{currentOrder.freight === 0 ? '免运费' : `¥${currentOrder.freight}`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">优惠</span>
              <span className="font-semibold text-green-600">-¥{currentOrder.discount}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-border">
              <span className="text-lg font-bold">实付金额</span>
              <span className="text-2xl font-bold text-primary">¥{currentOrder.actual}</span>
            </div>
          </div>
        </div>

        {/* 物流信息 */}
        {currentOrder.logistics && (
          <div className="age-card">
            <h3 className="text-lg font-bold mb-3">物流信息</h3>
            <div className="space-y-2 text-base">
              <div className="flex justify-between">
                <span className="text-muted-foreground">物流公司</span>
                <span className="font-semibold">{currentOrder.logistics.company}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">物流单号</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{currentOrder.logistics.no}</span>
                  <button className="text-primary font-semibold">复制</button>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">物流状态</span>
                <span className={`font-semibold ${confirmed ? 'text-green-600' : 'text-blue-600'}`}>
                  {confirmed ? '已签收' : currentOrder.logistics.status}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 底部占位 */}
        <div className="h-24" />
      </div>

      {/* 固定底部操作按钮 */}
      {!confirmed && (isVerify || isPickup) && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 flex gap-3 z-40">
          <button
            onClick={handleInitAfterSale}
            className="age-btn bg-secondary text-foreground flex-1"
          >
            <RotateCcw size={22} className="mr-2" />
            发起售后
          </button>
          <button
            onClick={() => setShowPickup(true)}
            className="age-btn bg-primary text-primary-foreground flex-1"
          >
            {isVerify
              ? <><ClipboardCheck size={22} className="mr-2" />扫码核销</>
              : <><ScanLine size={22} className="mr-2" />扫码提货</>
            }
          </button>
        </div>
      )}
      {!confirmed && isCompleted && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 z-40">
          <button
            onClick={goToAfterSalesForm}
            className="age-btn bg-secondary text-foreground w-full"
          >
            <RotateCcw size={22} className="mr-2" />
            发起售后
          </button>
        </div>
      )}
      {!confirmed && isPending && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 z-40">
          <button
            onClick={() => setShowShipForm(true)}
            className="age-btn bg-primary text-primary-foreground w-full"
          >
            <Truck size={22} className="mr-2" />
            填写发货信息
          </button>
        </div>
      )}

      {/* 代收货确认和破损换货按钮 */}
      {!confirmed && isPickup && (
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3 flex gap-3 z-40">
          <button
            onClick={() => setShowDamageExchange(true)}
            className="age-btn bg-orange-500 text-white flex-1"
          >
            <AlertTriangle size={22} className="mr-2" />
            破损换货
          </button>
          <button
            onClick={() => setShowConfirmReceipt(true)}
            className="age-btn bg-primary text-primary-foreground flex-1"
          >
            <CheckSquare size={22} className="mr-2" />
            代收货确认
          </button>
        </div>
      )}
    </div>

    {/* 核销/提货码弹窗 */}
    {showPickup && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isVerify ? <ClipboardCheck size={22} className="text-primary" /> : <ScanLine size={22} className="text-primary" />}
                <h3 className="text-xl font-bold">{isVerify ? '核销码核验' : '提货码核验'}</h3>
              </div>
              <button onClick={() => { setShowPickup(false); setPickupCode(''); setPickupResult(null) }} className="text-muted-foreground">
                <XCircle size={24} />
              </button>
            </div>
            <p className="text-base text-muted-foreground">
              {isVerify
                ? '请扫描用户出示的核销码，完成订单核销'
                : '请用户出示提货码，通过扫码或手动输入完成核验'
              }
            </p>

            {isVerify && currentOrder.couponName && (
              <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-xl">
                <span className="text-base text-orange-700">关联优惠券：{currentOrder.couponName}</span>
              </div>
            )}

            <button
              onClick={handleScanPickup}
              className="w-full flex items-center justify-center gap-3 p-5 bg-primary/5 border-2 border-dashed border-primary/30 rounded-2xl active:border-primary active:bg-primary/10 transition-all"
            >
              <ScanLine size={32} className="text-primary" />
              <span className="text-xl font-bold text-primary">{isVerify ? '点击扫码核销码' : '点击扫码提货码'}</span>
            </button>

            <div className="flex items-center gap-2">
              <Keyboard size={18} className="text-muted-foreground" />
              <span className="text-base font-semibold">手动输入{isVerify ? '核销码' : '提货码'}</span>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder={`请输入${isVerify ? '核销码' : '提货码'}`}
                value={pickupCode}
                onChange={e => setPickupCode(e.target.value)}
                className="age-input flex-1"
              />
              <button
                onClick={handleManualVerify}
                className="age-btn bg-primary text-primary-foreground !min-h-[56px] px-6"
              >
                核验
              </button>
            </div>

            {pickupResult && (
              <div className={`flex items-center gap-3 p-4 rounded-xl ${
                pickupResult === 'success' ? 'bg-green-50' : 'bg-red-50'
              }`}>
                {pickupResult === 'success'
                  ? <CheckCircle size={32} className="text-green-600" />
                  : <XCircle size={32} className="text-red-600" />
                }
                <span className={`text-lg font-bold ${
                  pickupResult === 'success' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {pickupResult === 'success'
                    ? `${isVerify ? '核销码' : '提货码'}核验成功！`
                    : `${isVerify ? '核销码' : '提货码'}无效，请重新输入`
                  }
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 发起售后 - 验提货码弹窗（非已完成订单） */}
      {showAfterSaleVerify && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
          <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RotateCcw size={22} className="text-orange-600" />
                <h3 className="text-xl font-bold">验码后发起售后</h3>
              </div>
              <button onClick={() => { setShowAfterSaleVerify(false); setAfterSaleCode(''); setAfterSaleResult(null) }} className="text-muted-foreground">
                <XCircle size={24} />
              </button>
            </div>
            <p className="text-base text-muted-foreground">
              请先验证用户的{isVerify ? '核销码' : '提货码'}，确认后自动进入售后申请
            </p>

            <button
              onClick={handleAfterSaleScan}
              className="w-full flex items-center justify-center gap-3 p-5 bg-orange-50 border-2 border-dashed border-orange-300 rounded-2xl active:border-orange-400 active:bg-orange-100 transition-all"
            >
              <ScanLine size={32} className="text-orange-600" />
              <span className="text-xl font-bold text-orange-600">点击扫码{isVerify ? '核销码' : '提货码'}</span>
            </button>

            <div className="flex items-center gap-2">
              <Keyboard size={18} className="text-muted-foreground" />
              <span className="text-base font-semibold">手动输入{isVerify ? '核销码' : '提货码'}</span>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder={`请输入${isVerify ? '核销码' : '提货码'}`}
                value={afterSaleCode}
                onChange={e => setAfterSaleCode(e.target.value)}
                className="age-input flex-1"
              />
              <button
                onClick={handleAfterSaleManualVerify}
                className="age-btn bg-orange-600 text-white !min-h-[56px] px-6"
              >
                验证并发起
              </button>
            </div>

            {afterSaleResult && (
              <div className={`flex items-center gap-3 p-4 rounded-xl ${
                afterSaleResult === 'success' ? 'bg-green-50' : 'bg-red-50'
              }`}>
                {afterSaleResult === 'success'
                  ? <CheckCircle size={32} className="text-green-600" />
                  : <XCircle size={32} className="text-red-600" />
                }
                <span className={`text-lg font-bold ${
                  afterSaleResult === 'success' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {afterSaleResult === 'success'
                    ? '验证成功，正在跳转售后申请...'
                    : `${isVerify ? '核销码' : '提货码'}无效，请重新输入`}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

    {/* 发货信息弹窗 */}
    {showShipForm && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
        <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Truck size={22} className="text-primary" />
              <h3 className="text-xl font-bold">填写发货信息</h3>
            </div>
            <button onClick={() => { setShowShipForm(false); setShipCompany(''); setShipNo(''); setShipResult(null) }} className="text-muted-foreground">
              <XCircle size={24} />
            </button>
          </div>

          {shipResult ? (
            <div className="flex items-center gap-3 p-6 rounded-xl bg-green-50">
              <CheckCircle size={40} className="text-green-600" />
              <div>
                <div className="text-xl font-bold text-green-700">发货成功</div>
                <div className="text-base text-green-600/70 mt-1">物流信息已提交，用户将收到通知</div>
              </div>
            </div>
          ) : (
            <>
              <div>
                <label className="text-lg font-bold mb-2 block">快递公司</label>
                <div className="grid grid-cols-3 gap-2">
                  {expressCompanies.map(c => (
                    <button
                      key={c}
                      onClick={() => setShipCompany(c)}
                      className={`py-2.5 px-2 text-sm font-semibold rounded-xl transition-all ${
                        shipCompany === c
                          ? 'bg-primary text-primary-foreground border-2 border-primary'
                          : 'bg-secondary/60 text-muted-foreground border-2 border-transparent'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-lg font-bold mb-2 block">物流单号</label>
                <input
                  type="text"
                  placeholder="请输入物流单号"
                  value={shipNo}
                  onChange={e => setShipNo(e.target.value)}
                  className="age-input w-full"
                />
              </div>

              <button
                onClick={handleShip}
                disabled={!shipCompany.trim() || !shipNo.trim()}
                className={`age-btn w-full ${
                  shipCompany.trim() && shipNo.trim()
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                <Truck size={22} className="mr-2" />
                确认发货
              </button>
            </>
          )}
        </div>
      </div>
    )}

    {/* 代收货确认弹窗 */}
    {showConfirmReceipt && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
        <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare size={22} className="text-primary" />
              <h3 className="text-xl font-bold">代收货确认</h3>
            </div>
            <button onClick={() => setShowConfirmReceipt(false)} className="text-muted-foreground">
              <XCircle size={24} />
            </button>
          </div>
          <p className="text-base text-muted-foreground">
            确认代替客户签收货物?确认后订单状态将变更为"已完成"
          </p>
          <div className="p-4 bg-secondary/60 rounded-xl space-y-2">
            <div className="text-base font-semibold">订单信息</div>
            <div className="text-sm text-muted-foreground">订单号: {currentOrder.id}</div>
            <div className="text-sm text-muted-foreground">客户: {currentOrder.user} ({currentOrder.phone})</div>
            <div className="text-sm text-muted-foreground">商品: {currentOrder.items.map(i => `${i.name}x${i.qty}`).join('、')}</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowConfirmReceipt(false)}
              className="age-btn bg-secondary text-foreground"
            >
              取消
            </button>
            <button
              onClick={() => { setConfirmed(true); setShowConfirmReceipt(false); }}
              className="age-btn bg-primary text-primary-foreground"
            >
              <CheckCircle size={22} className="mr-2" />
              确认签收
            </button>
          </div>
        </div>
      </div>
    )}

    {/* 破损换货弹窗 */}
    {showDamageExchange && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
        <div className="bg-card rounded-t-3xl sm:rounded-2xl p-6 w-full max-w-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle size={22} className="text-orange-500" />
              <h3 className="text-xl font-bold">破损换货</h3>
            </div>
            <button onClick={() => setShowDamageExchange(false)} className="text-muted-foreground">
              <XCircle size={24} />
            </button>
          </div>
          <p className="text-base text-muted-foreground">
            商品在运输过程中出现破损?可发起换货申请,重新发货给客户
          </p>
          <div className="p-4 bg-orange-50 rounded-xl space-y-2">
            <div className="text-base font-semibold text-orange-700">换货说明</div>
            <div className="text-sm text-orange-600">• 需上传破损商品照片作为凭证</div>
            <div className="text-sm text-orange-600">• 门店将重新发货同款商品</div>
            <div className="text-sm text-orange-600">• 原商品需退回门店</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowDamageExchange(false)}
              className="age-btn bg-secondary text-foreground"
            >
              取消
            </button>
            <button
              onClick={() => { setShowDamageExchange(false); goToAfterSalesForm(); }}
              className="age-btn bg-orange-500 text-white"
            >
              <RotateCcw size={22} className="mr-2" />
              发起换货
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}
