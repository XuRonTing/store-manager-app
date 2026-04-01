import { useState } from 'react'
import { Share2, ShoppingCart, ChevronRight, Minus, Plus, CheckCircle, X, QrCode, Banknote } from 'lucide-react'
import PageHeader from '../components/PageHeader'

const allProducts: Record<string, {
  id: string; name: string; price: number; originalPrice: number; stock: number;
  image: string; desc: string; specs: string[]; details: string
}> = {
  lp1: { id: 'lp1', name: '红玫瑰花束', price: 149, originalPrice: 199, stock: 45, image: '🌹', desc: '精选A级红玫瑰11朵，配尤加利叶', specs: ['小型(9朵)', '大型(11朵)', '豪华(19朵)'], details: '花材：A级红玫瑰11朵 + 尤加利叶适量\n包装：韩式雾面纸 + 丝带\n尺寸：约50cm高\n花期：鲜花3-5天\n配送：同城2小时达' },
  lp2: { id: 'lp2', name: '粉色百合花束', price: 168, originalPrice: 218, stock: 22, image: '🌷', desc: '香水百合5枝，清新淡雅', specs: ['标准(3枝)', '豪华(5枝)'], details: '花材：香水百合5枝 + 满天星\n包装：粉色系包装\n尺寸：约60cm高\n花期：鲜花5-7天\n配送：同城2小时达' },
  lp3: { id: 'lp3', name: '永生花礼盒', price: 399, originalPrice: 499, stock: 15, image: '🎁', desc: '厄瓜多尔进口永生花，保值3年', specs: ['方形礼盒', '心形礼盒'], details: '花材：进口永生花混合\n包装：高端礼盒装\n尺寸：25x25x15cm\n保值：3年以上\n配送：全国包邮' },
  sp1: { id: 'sp1', name: '兰花盆栽', price: 356, originalPrice: 456, stock: 8, image: '🪴', desc: '蝴蝶兰盆栽，带陶瓷花盆', specs: ['单株', '双株'], details: '品种：蝴蝶兰\n花盆：陶瓷花盆（含托盘）\n尺寸：高约40cm\n养护：散射光，每周浇水1-2次\n配送：全国包邮，防摔包装' },
}

export default function ProductDetailPage({
  goBack,
  productId = 'lp1',
  source = 'live',
}: {
  goBack: () => void
  productId?: string
  source?: string
}) {
  const product = allProducts[productId] || allProducts['lp1']
  const [selectedSpec, setSelectedSpec] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [showPushSuccess, setShowPushSuccess] = useState(false)
  const [showOrderSuccess, setShowOrderSuccess] = useState(false)
  const [showPayModal, setShowPayModal] = useState(false)
  const [payMethod, setPayMethod] = useState<'wechat' | 'alipay' | null>(null)
  const [paySuccess, setPaySuccess] = useState(false)
  const [showCashConfirm, setShowCashConfirm] = useState(false)

  const handlePush = () => {
    setShowPushSuccess(true)
    setTimeout(() => setShowPushSuccess(false), 2000)
  }

  const handlePlaceOrder = () => {
    setPayMethod(null)
    setPaySuccess(false)
    setShowCashConfirm(false)
    setShowPayModal(true)
  }

  const handleCashConfirm = () => {
    setPaySuccess(true)
  }

  const handleClosePayModal = () => {
    if (paySuccess) {
      setShowPayModal(false)
      setShowOrderSuccess(true)
      setTimeout(() => setShowOrderSuccess(false), 2000)
    } else {
      setShowPayModal(false)
    }
  }

  return (
    <div className="page-container">
      <PageHeader title="商品详情" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 商品展示 */}
        <div className="age-card p-0 overflow-hidden">
          <div className="w-full aspect-square bg-secondary/40 flex items-center justify-center text-8xl">
            {product.image}
          </div>
          <div className="p-5">
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p className="text-base text-muted-foreground mt-1">{product.desc}</p>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-3xl font-bold text-primary">¥{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through">¥{product.originalPrice}</span>
              )}
              <span className={`text-sm px-2 py-0.5 rounded ${
                product.stock > 20 ? 'bg-green-100 text-green-700' :
                product.stock > 5 ? 'bg-orange-100 text-orange-700' :
                'bg-red-100 text-red-700'
              }`}>
                库存 {product.stock}
              </span>
            </div>
          </div>
        </div>

        {/* 规格选择 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">选择规格</h3>
          <div className="flex flex-wrap gap-3">
            {product.specs.map((spec, i) => (
              <button
                key={spec}
                onClick={() => setSelectedSpec(i)}
                className={`px-5 py-3 rounded-xl text-lg font-semibold transition-all ${
                  selectedSpec === i
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* 商品详情 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">商品详情</h3>
          <div className="text-base text-muted-foreground whitespace-pre-line leading-relaxed">
            {product.details}
          </div>
        </div>

        {/* 数量选择 + 操作 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">代客下单</h3>
          {/* 选择客户 */}
          <button className="w-full flex items-center justify-between p-4 bg-secondary/60 rounded-xl mb-4 active:bg-secondary transition-colors">
            <span className="text-lg font-semibold">选择客户</span>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-base">请选择下单客户</span>
              <ChevronRight size={22} />
            </div>
          </button>
          {/* 数量 */}
          <div className="flex items-center justify-between p-4 bg-secondary/60 rounded-xl mb-4">
            <span className="text-lg font-semibold">购买数量</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center active:bg-secondary transition-colors"
              >
                <Minus size={22} />
              </button>
              <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center active:bg-secondary transition-colors"
              >
                <Plus size={22} />
              </button>
            </div>
          </div>
          {/* 金额 */}
          <div className="flex items-center justify-between py-3 border-t border-border">
            <span className="text-lg font-bold">合计金额</span>
            <span className="text-3xl font-bold text-primary">¥{product.price * quantity}</span>
          </div>
        </div>

        {/* 成功提示 */}
        {showPushSuccess && (
          <div className="age-card bg-green-50 border-green-300 flex items-center gap-3">
            <CheckCircle size={36} className="text-green-600" />
            <div className="text-lg font-bold text-green-700">商品已推送给客户</div>
          </div>
        )}
        {showOrderSuccess && (
          <div className="age-card bg-green-50 border-green-300 flex items-center gap-3">
            <CheckCircle size={36} className="text-green-600" />
            <div className="text-lg font-bold text-green-700">代客下单成功！订单已生成</div>
          </div>
        )}

        {/* 底部操作按钮 */}
        <div className="grid grid-cols-2 gap-3 pb-4">
          <button onClick={handlePush} className="age-btn bg-secondary text-foreground">
            <Share2 size={22} className="mr-2" />
            推送给客户
          </button>
          <button onClick={handlePlaceOrder} className="age-btn bg-primary text-primary-foreground">
            <ShoppingCart size={22} className="mr-2" />
            代客下单
          </button>
        </div>
      </div>

      {/* 收款弹窗 */}
      {showPayModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-card rounded-t-3xl w-full max-w-lg p-6 pb-8 space-y-5 animate-slide-up">
            {/* 头部 */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">收银台</h3>
              <button onClick={handleClosePayModal} className="text-muted-foreground"><X size={24} /></button>
            </div>

            {/* 金额 */}
            <div className="text-center py-4">
              <div className="text-base text-muted-foreground mb-1">收款金额</div>
              <div className="text-4xl font-bold text-primary">¥{product.price * quantity}</div>
              <div className="text-sm text-muted-foreground mt-1">{product.name} x{quantity}</div>
            </div>

            {paySuccess ? (
              /* 支付成功 */
              <div className="text-center py-6 space-y-4">
                <CheckCircle size={64} className="text-green-600 mx-auto" />
                <div className="text-2xl font-bold text-green-700">收款成功</div>
                <div className="text-base text-muted-foreground">
                  {payMethod === 'wechat' ? '微信支付' : payMethod === 'alipay' ? '支付宝' : '现金'} · ¥{product.price * quantity}
                </div>
                <button onClick={handleClosePayModal} className="age-btn bg-primary text-primary-foreground w-full">
                  完成
                </button>
              </div>
            ) : showCashConfirm ? (
              /* 现金收款确认 */
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <Banknote size={28} className="text-amber-600" />
                  <div>
                    <div className="text-lg font-bold text-amber-700">现金收款</div>
                    <div className="text-base text-amber-600">请确认已收到客户现金 ¥{product.price * quantity}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setShowCashConfirm(false)} className="age-btn bg-secondary text-foreground">返回</button>
                  <button onClick={handleCashConfirm} className="age-btn bg-green-600 text-white">确认收款</button>
                </div>
              </div>
            ) : payMethod ? (
              /* 付款码展示 */
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  {payMethod === 'wechat' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-green-50 text-green-700 font-bold text-base">
                      <span className="w-5 h-5 bg-green-500 rounded text-white text-xs flex items-center justify-center">W</span> 微信支付
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-bold text-base">
                      <span className="w-5 h-5 bg-blue-500 rounded text-white text-xs flex items-center justify-center">A</span> 支付宝
                    </span>
                  )}
                </div>
                <div className="mx-auto w-52 h-52 bg-white border-2 border-zinc-200 rounded-2xl flex flex-col items-center justify-center gap-2 p-4">
                  <QrCode size={48} className="text-zinc-800" />
                  <div className="w-full h-px bg-zinc-200" />
                  <div className="text-sm text-muted-foreground">请客户扫码支付</div>
                </div>
                <div className="text-sm text-muted-foreground">有效期 5 分钟 · 收款金额 ¥{product.price * quantity}</div>
                <button onClick={() => setPayMethod(null)} className="age-btn bg-secondary text-foreground w-full">切换支付方式</button>
              </div>
            ) : (
              /* 选择支付方式 */
              <div className="space-y-3">
                <button
                  onClick={() => setPayMethod('wechat')}
                  className="w-full flex items-center gap-4 p-4 bg-secondary/60 rounded-xl active:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">W</div>
                  <div className="text-left">
                    <div className="text-lg font-bold">微信支付</div>
                    <div className="text-sm text-muted-foreground">生成收款码，客户扫码付款</div>
                  </div>
                  <ChevronRight size={22} className="text-muted-foreground ml-auto" />
                </button>
                <button
                  onClick={() => setPayMethod('alipay')}
                  className="w-full flex items-center gap-4 p-4 bg-secondary/60 rounded-xl active:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">A</div>
                  <div className="text-left">
                    <div className="text-lg font-bold">支付宝</div>
                    <div className="text-sm text-muted-foreground">生成收款码，客户扫码付款</div>
                  </div>
                  <ChevronRight size={22} className="text-muted-foreground ml-auto" />
                </button>
                <button
                  onClick={() => setShowCashConfirm(true)}
                  className="w-full flex items-center gap-4 p-4 bg-secondary/60 rounded-xl active:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white">
                    <Banknote size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-lg font-bold">现金收款</div>
                    <div className="text-sm text-muted-foreground">确认已收到客户现金</div>
                  </div>
                  <ChevronRight size={22} className="text-muted-foreground ml-auto" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
