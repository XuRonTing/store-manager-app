import { useState, useRef } from 'react'
import PageHeader from '../components/PageHeader'
import { Package, Truck, CheckCircle, Send, Camera, ImagePlus, Film, X, Play, RotateCcw, RefreshCw, Tag, ArrowLeftRight, DollarSign, ChevronDown, ChevronUp } from 'lucide-react'

type AfterSaleType = 'order' | 'logistics'

type OrderSubType = '退货退款' | '仅退款' | '换货' | '补发' | '退差价' | '退运费'

const orderSubTypes: { value: OrderSubType; label: string; desc: string; icon: typeof Package }[] = [
  { value: '退货退款', label: '退货退款', desc: '退回商品并退款', icon: RotateCcw },
  { value: '仅退款', label: '仅退款', desc: '不退货直接退款', icon: DollarSign },
  { value: '换货', label: '换货', desc: '更换商品', icon: ArrowLeftRight },
  { value: '补发', label: '补发', desc: '补发商品', icon: RefreshCw },
  { value: '退差价', label: '退差价', desc: '退还差价金额', icon: Tag },
  { value: '退运费', label: '退运费', desc: '退还运费', icon: DollarSign },
]

interface AfterSalesFormPageProps {
  goBack: () => void
  orderId?: string
  logisticsNo?: string
  product?: string
  afterSaleType?: string
  userName?: string
  phone?: string
  orderAmount?: string
  actualAmount?: string
  orderType?: string
  orderTime?: string
  address?: string
  payMethod?: string
  payFlowNo?: string
  couponName?: string
  logisticsCompany?: string
  logisticsStatus?: string
}

const orderReasons = ['商品质量问题', '发错商品', '商品破损', '不想要了', '其他']
const logisticsReasons = ['物流丢失', '物流破损', '数量短缺', '包装破损', '超时未到货', '其他']

export default function AfterSalesFormPage({ goBack, orderId, logisticsNo, product: productProp, afterSaleType, userName, phone, orderAmount, actualAmount, orderType, orderTime, address, payMethod, payFlowNo, couponName, logisticsCompany, logisticsStatus }: AfterSalesFormPageProps) {
  const [saleType, setSaleType] = useState<AfterSaleType>(orderId ? 'order' : logisticsNo ? 'logistics' : 'order')
  const sourceNo = orderId || logisticsNo || ''
  const [sourceNoInput, setSourceNoInput] = useState(sourceNo)
  const [product, setProduct] = useState(productProp || '')
  const [amount, setAmount] = useState(orderAmount || '')
  const [reason, setReason] = useState(afterSaleType || '')
  const [detail, setDetail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [files, setFiles] = useState<{ id: string; name: string; type: 'image' | 'video'; size: string; preview: string }[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const [showOrderInfo, setShowOrderInfo] = useState(false)

  // 有 orderId 来自订单发起，锁定为订单售后；有 afterSaleType 来自物流发起，锁定为物流售后
  const lockType: AfterSaleType | null = orderId ? 'order' : afterSaleType ? 'logistics' : null
  const [orderSubType, setOrderSubType] = useState<OrderSubType>('退货退款')

  const reasons = saleType === 'order' ? orderReasons : logisticsReasons

  const formatSize = (bytes: number) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)}KB` : `${(bytes / (1024 * 1024)).toFixed(1)}MB`

  const handleFiles = (fileList: FileList | null, acceptType: 'image' | 'video') => {
    if (!fileList) return
    const maxCount = 6
    const remaining = maxCount - files.length
    if (remaining <= 0) return
    const toAdd = Array.from(fileList).slice(0, remaining)
    const newFiles = toAdd.map(f => {
      const preview = f.type.startsWith('video') ? '' : URL.createObjectURL(f)
      return {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: f.name,
        type: f.type.startsWith('video') ? 'video' as const : 'image' as const,
        size: formatSize(f.size),
        preview,
      }
    })
    setFiles(prev => [...prev, ...newFiles].slice(0, maxCount))
  }

  const removeFile = (id: string) => {
    setFiles(prev => {
      const target = prev.find(f => f.id === id)
      if (target?.preview) URL.revokeObjectURL(target.preview)
      return prev.filter(f => f.id !== id)
    })
  }

  const handleSubmit = () => {
    if (!sourceNoInput.trim() || !product.trim() || !amount || !reason) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="page-container">
        <PageHeader title="发起售后" onBack={goBack} />
        <div className="px-4">
          <div className="age-card text-center py-12 mt-8">
            <CheckCircle size={56} className="text-green-600 mx-auto mb-4" />
            <div className="text-2xl font-bold text-green-700 mb-2">售后申请已提交</div>
            <div className="text-base text-muted-foreground">售后单号：AS20260326{Math.floor(Math.random() * 900 + 100)}</div>
            <div className="text-base text-muted-foreground mt-1">请耐心等待审核处理</div>
            <button
              onClick={goBack}
              className="age-btn bg-primary text-primary-foreground mt-6"
            >
              返回
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <PageHeader title="发起售后" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 售后类型 + 订单信息 */}
        {lockType ? (
          <div className="age-card">
            <div className="flex items-center gap-2 mb-3">
              {lockType === 'order' ? <Package size={20} className="text-primary" /> : <Truck size={20} className="text-primary" />}
              <span className="text-base font-bold">{lockType === 'order' ? '订单售后' : '物流售后'}</span>
            </div>
            <div className="space-y-2 text-base">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{saleType === 'order' ? '订单编号' : '物流单号'}</span>
                <span className="font-semibold">{sourceNo}</span>
              </div>
              {saleType === 'order' && userName && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">用户</span>
                  <span className="font-semibold">{userName}</span>
                </div>
              )}
              {product && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">商品</span>
                  <span className="font-semibold truncate max-w-[60%] text-right">{product}</span>
                </div>
              )}
              {payMethod && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">支付方式</span>
                  <span className="font-semibold">{payMethod}</span>
                </div>
              )}
            </div>
            {/* 展开订单信息 */}
            <button
              onClick={() => setShowOrderInfo(v => !v)}
              className="flex items-center justify-center gap-1 w-full pt-3 mt-3 border-t border-border text-sm text-muted-foreground"
            >
              <span>{showOrderInfo ? '收起订单信息' : '展开订单信息'}</span>
              {showOrderInfo ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {showOrderInfo && (
              <div className="mt-3 pt-3 border-t border-border space-y-2 text-sm text-muted-foreground">
                {orderType && (
                  <div className="flex justify-between">
                    <span>订单类型</span>
                    <span className="font-medium text-foreground">{orderType}</span>
                  </div>
                )}
                {orderTime && (
                  <div className="flex justify-between">
                    <span>下单时间</span>
                    <span className="font-medium text-foreground">{orderTime}</span>
                  </div>
                )}
                {phone && (
                  <div className="flex justify-between">
                    <span>联系电话</span>
                    <span className="font-medium text-foreground">{phone}</span>
                  </div>
                )}
                {orderAmount && (
                  <div className="flex justify-between">
                    <span>订单金额</span>
                    <span className="font-medium text-foreground">¥{orderAmount}</span>
                  </div>
                )}
                {actualAmount && actualAmount !== orderAmount && (
                  <div className="flex justify-between">
                    <span>实付金额</span>
                    <span className="font-medium text-primary">¥{actualAmount}</span>
                  </div>
                )}
                {couponName && (
                  <div className="flex justify-between">
                    <span>优惠券</span>
                    <span className="font-medium text-foreground">{couponName}</span>
                  </div>
                )}
                {payFlowNo && (
                  <div className="flex justify-between">
                    <span>支付流水号</span>
                    <span className="font-medium text-foreground truncate max-w-[60%] text-right">{payFlowNo}</span>
                  </div>
                )}
                {address && (
                  <div className="flex justify-between">
                    <span>收货地址</span>
                    <span className="font-medium text-foreground truncate max-w-[60%] text-right">{address}</span>
                  </div>
                )}
                {logisticsCompany && (
                  <div className="flex justify-between">
                    <span>物流公司</span>
                    <span className="font-medium text-foreground">{logisticsCompany}</span>
                  </div>
                )}
                {logisticsStatus && (
                  <div className="flex justify-between">
                    <span>物流状态</span>
                    <span className="font-medium text-foreground">{logisticsStatus}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="age-card">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => { setSaleType('order'); setSourceNoInput(orderId || '') }}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                  saleType === 'order'
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-secondary/30'
                }`}
              >
                <Package size={20} className={saleType === 'order' ? 'text-primary' : 'text-muted-foreground'} />
                <span className={`text-base font-bold ${saleType === 'order' ? 'text-primary' : 'text-muted-foreground'}`}>订单售后</span>
              </button>
              <button
                onClick={() => { setSaleType('logistics'); setSourceNoInput(logisticsNo || '') }}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                  saleType === 'logistics'
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-secondary/30'
                }`}
              >
                <Truck size={20} className={saleType === 'logistics' ? 'text-primary' : 'text-muted-foreground'} />
                <span className={`text-base font-bold ${saleType === 'logistics' ? 'text-primary' : 'text-muted-foreground'}`}>物流售后</span>
              </button>
            </div>
            <div className="space-y-2 text-base">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">{saleType === 'order' ? '订单编号' : '物流单号'}</span>
                <input
                  type="text"
                  placeholder={`请输入${saleType === 'order' ? '订单编号' : '物流单号'}`}
                  value={sourceNoInput}
                  onChange={e => setSourceNoInput(e.target.value)}
                  className="age-input !min-h-0 !py-1.5 !px-3 w-auto max-w-[60%] text-right text-base"
                />
              </div>
            </div>
          </div>
        )}

        {/* 表单 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">售后信息</h3>

          <div className="space-y-4">
            {/* 商品名称（非锁定时显示） */}
            {!productProp && saleType === 'order' && (
              <div>
                <label className="block text-base font-semibold mb-2">商品名称</label>
                <input
                  type="text"
                  placeholder="请输入商品名称及数量"
                  value={product}
                  onChange={e => setProduct(e.target.value)}
                  className="age-input"
                />
              </div>
            )}

            {/* 售后方式 */}
            {saleType === 'order' && (
              <div>
                <label className="block text-base font-semibold mb-2">售后方式</label>
                <div className="grid grid-cols-3 gap-2">
                  {orderSubTypes.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => setOrderSubType(value)}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-all ${
                        orderSubType === value
                          ? 'border-primary bg-primary/5'
                          : 'border-border bg-secondary/30'
                      }`}
                    >
                      <Icon size={18} className={orderSubType === value ? 'text-primary' : 'text-muted-foreground'} />
                      <span className={`text-xs font-semibold ${orderSubType === value ? 'text-primary' : 'text-muted-foreground'}`}>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 退款金额 */}
            <div>
              <label className="block text-base font-semibold mb-2">退款金额（元）</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-muted-foreground">¥</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="age-input pl-10"
                />
              </div>
            </div>

            {/* 售后原因 */}
            <div>
              <label className="block text-base font-semibold mb-3">售后原因</label>
              <div className="flex flex-wrap gap-2">
                {reasons.map(r => (
                  <button
                    key={r}
                    onClick={() => setReason(r)}
                    className={`px-4 py-2.5 rounded-xl text-base font-semibold transition-all ${
                      reason === r
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* 补充说明 */}
            <div>
              <label className="block text-base font-semibold mb-2">补充说明（选填）</label>
              <textarea
                placeholder="请详细描述售后原因..."
                value={detail}
                onChange={e => setDetail(e.target.value)}
                className="age-input min-h-[120px] resize-none"
                rows={4}
              />
            </div>

            {/* 上传凭证 */}
            <div>
              <label className="block text-base font-semibold mb-2">上传凭证（图片/视频，最多6个）</label>
              {files.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-3">
                  {files.map(file => (
                    <div key={file.id} className="relative w-20 h-20 rounded-xl overflow-hidden bg-secondary group">
                      {file.type === 'image' ? (
                        <img src={file.preview} alt={file.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-800 text-white">
                          <Play size={24} />
                          <Film size={14} className="mt-1 opacity-70" />
                        </div>
                      )}
                      <button
                        onClick={() => removeFile(file.id)}
                        className="absolute top-0.5 right-0.5 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 px-1 py-0.5 bg-black/50 text-white text-xs text-center truncate">{file.size}</div>
                    </div>
                  ))}
                </div>
              )}
              {files.length < 6 && (
                <div className="flex gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-20 h-20 rounded-xl border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center gap-1 active:bg-zinc-50 transition-colors"
                  >
                    <ImagePlus size={24} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">图片</span>
                  </button>
                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className="w-20 h-20 rounded-xl border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center gap-1 active:bg-zinc-50 transition-colors"
                  >
                    <Camera size={24} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">视频</span>
                  </button>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={e => handleFiles(e.target.files, 'image')}
              />
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                multiple
                className="hidden"
                onChange={e => handleFiles(e.target.files, 'video')}
              />
            </div>
          </div>
        </div>

        {/* 提交按钮 */}
        <div className="pb-4">
          <button
            onClick={handleSubmit}
            disabled={!sourceNoInput.trim() || !product.trim() || !amount || !reason}
            className="age-btn bg-primary text-primary-foreground w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={22} className="mr-2" />
            提交售后申请
          </button>
        </div>
      </div>
    </div>
  )
}
