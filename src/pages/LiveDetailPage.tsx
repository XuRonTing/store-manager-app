import { useState } from 'react'
import { Eye, Users, ShoppingBag, CreditCard, Share2, Copy, CheckCircle2, MessageCircle, Link2, QrCode, Image, ChevronDown } from 'lucide-react'
import PageHeader from '../components/PageHeader'

type LiveStatus = '即将开播' | '直播中' | '已完播'

interface LiveRoom {
  id: string; name: string; date: string; status: LiveStatus; cover: string
  viewers: number; customers: number; buyers: number; amount: number; rate: string
  watchRate: string; consumeRate: string; avgPrice: string
  link: string
}

const roomsData: Record<string, LiveRoom> = {
  '1': {
    id: '1', name: '春季鲜花专场', date: '03-26 14:00', status: '直播中', cover: '🌹',
    viewers: 86, customers: 520, buyers: 23, amount: 6800, rate: '72%',
    watchRate: '16.5%', consumeRate: '26.7%', avgPrice: '¥296',
    link: 'https://mp.weixin.qq.com/s/live_spring_flower_2026',
  },
  '2': {
    id: '2', name: '母亲节预热专场', date: '03-26 19:00', status: '即将开播', cover: '🌷',
    viewers: 0, customers: 520, buyers: 0, amount: 0, rate: '--',
    watchRate: '--', consumeRate: '--', avgPrice: '--',
    link: 'https://mp.weixin.qq.com/s/live_mothers_day_2026',
  },
  '3': {
    id: '3', name: '周末限时特惠', date: '03-27 10:00', status: '即将开播', cover: '🎁',
    viewers: 0, customers: 480, buyers: 0, amount: 0, rate: '--',
    watchRate: '--', consumeRate: '--', avgPrice: '--',
    link: 'https://mp.weixin.qq.com/s/live_weekend_sale_2026',
  },
  '4': {
    id: '4', name: '新品首发专场', date: '03-25 14:00', status: '已完播', cover: '🌸',
    viewers: 368, customers: 550, buyers: 120, amount: 42300, rate: '78%',
    watchRate: '66.9%', consumeRate: '32.6%', avgPrice: '¥353',
    link: '',
  },
  '5': {
    id: '5', name: '鲜花养护教学', date: '03-24 19:00', status: '已完播', cover: '🪴',
    viewers: 245, customers: 480, buyers: 62, amount: 18400, rate: '65%',
    watchRate: '51.0%', consumeRate: '25.3%', avgPrice: '¥297',
    link: '',
  },
  '6': {
    id: '6', name: '元宵节花艺直播', date: '03-22 20:00', status: '已完播', cover: '🏮',
    viewers: 412, customers: 550, buyers: 89, amount: 28600, rate: '71%',
    watchRate: '74.9%', consumeRate: '21.6%', avgPrice: '¥321',
    link: '',
  },
}

export default function LiveDetailPage({
  goBack,
  roomId = '1',
}: {
  goBack: () => void
  roomId?: string
}) {
  const [currentRoomId, setCurrentRoomId] = useState(roomId)
  const [showRoomSelector, setShowRoomSelector] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [showPoster, setShowPoster] = useState(false)

  const room = roomsData[currentRoomId] || roomsData['1']
  const canShare = room.status === '直播中' || room.status === '即将开播'

  const handleCopyLink = () => {
    setLinkCopied(true)
    setTimeout(() => setLinkCopied(false), 2000)
  }

  const handleSelectRoom = (id: string) => {
    setCurrentRoomId(id)
    setShowRoomSelector(false)
  }

  return (
    <div className="page-container">
      <PageHeader title="直播间详情" onBack={goBack} />

      <div className="px-4 space-y-4">
        {/* 直播间选择器 */}
        <div className="age-card">
          <button
            onClick={() => setShowRoomSelector(!showRoomSelector)}
            className="w-full flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{room.cover}</span>
              <div>
                <div className="text-lg font-bold">{room.name}</div>
                <div className="text-sm text-muted-foreground">{room.date}</div>
              </div>
            </div>
            <ChevronDown size={20} className={`text-muted-foreground transition-transform ${showRoomSelector ? 'rotate-180' : ''}`} />
          </button>
          {showRoomSelector && (
            <div className="border-t border-border">
              {Object.values(roomsData).map(r => (
                <button
                  key={r.id}
                  onClick={() => handleSelectRoom(r.id)}
                  className={`w-full flex items-center gap-3 p-4 border-b border-border last:border-0 transition-colors ${
                    r.id === currentRoomId ? 'bg-primary/5' : 'hover:bg-secondary/40'
                  }`}
                >
                  <span className="text-2xl">{r.cover}</span>
                  <div className="flex-1 text-left">
                    <div className="text-base font-semibold">{r.name}</div>
                    <div className="text-sm text-muted-foreground">{r.date} · {r.status}</div>
                  </div>
                  {r.id === currentRoomId && <CheckCircle2 size={18} className="text-primary" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 直播间信息 */}
        <div className="age-card p-0 overflow-hidden">
          <div className="w-full h-44 bg-secondary/40 flex items-center justify-center relative">
            <span className="text-7xl">{room.cover}</span>
            {room.status === '直播中' && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-600 text-white px-3 py-1.5 rounded-lg">
                <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                <span className="text-base font-bold">直播中</span>
              </div>
            )}
            {room.status === '即将开播' && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-orange-500 text-white px-3 py-1.5 rounded-lg">
                <span className="text-base font-bold">即将开播</span>
              </div>
            )}
            {room.status === '已完播' && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-gray-600 text-white px-3 py-1.5 rounded-lg">
                <span className="text-base font-bold">已完播</span>
              </div>
            )}
          </div>
          <div className="p-5">
            <h2 className="text-2xl font-bold">{room.name}</h2>
            <p className="text-base text-muted-foreground mt-1">开播时间：{room.date}</p>
          </div>
        </div>

        {/* 微信分享（仅直播中/即将开播） */}
        {canShare && (
          <div className="age-card border-primary/30 bg-primary/5">
            <div className="flex items-center gap-2 mb-3">
              <MessageCircle size={22} className="text-primary" />
              <h3 className="text-lg font-bold">分享至微信</h3>
            </div>
            <p className="text-base text-muted-foreground mb-4">
              生成小程序卡片链接，分享到微信群或好友，用户点击可直接进入直播间
            </p>

            {/* 小程序卡片预览 */}
            <div className="bg-white rounded-2xl border border-border p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                  {room.cover}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-lg font-bold truncate">{room.name}</div>
                  <div className="text-sm text-muted-foreground">馨香花坊·旗舰店 直播中</div>
                </div>
              </div>
              <div className="h-px bg-border mb-3" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Link2 size={14} />
                <span className="truncate">{room.link}</span>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCopyLink}
                className="age-btn bg-primary text-primary-foreground !min-h-[52px]"
              >
                {linkCopied ? <CheckCircle2 size={22} className="mr-2" /> : <Copy size={22} className="mr-2" />}
                {linkCopied ? '已复制链接' : '复制链接'}
              </button>
              <button className="age-btn bg-green-600 text-white !min-h-[52px]">
                <Share2 size={22} className="mr-2" />
                分享到微信
              </button>
            </div>
          </div>
        )}

        {/* 推广码生成 */}
        {canShare && (
          <div className="age-card">
            <div className="flex items-center gap-2 mb-3">
              <QrCode size={22} className="text-primary" />
              <h3 className="text-lg font-bold">直播间推广码</h3>
            </div>
            <p className="text-base text-muted-foreground mb-4">
              生成直播间专属推广二维码,客户扫码可直接进入直播间并绑定门店关系
            </p>
            <button
              onClick={() => setShowQRCode(!showQRCode)}
              className="age-btn bg-secondary w-full !min-h-[52px]"
            >
              <QrCode size={22} className="mr-2" />
              {showQRCode ? '收起推广码' : '生成推广码'}
            </button>
            {showQRCode && (
              <div className="mt-4 p-6 bg-white rounded-2xl border border-border text-center">
                <div className="w-48 h-48 mx-auto bg-secondary/40 rounded-xl flex items-center justify-center mb-3">
                  <QrCode size={120} className="text-primary" />
                </div>
                <div className="text-base font-semibold">{room.name}</div>
                <div className="text-sm text-muted-foreground mt-1">直播间推广码</div>
                <button className="mt-4 age-btn bg-primary text-primary-foreground w-full">
                  保存推广码
                </button>
              </div>
            )}
          </div>
        )}

        {/* 分享海报生成 */}
        {canShare && (
          <div className="age-card">
            <div className="flex items-center gap-2 mb-3">
              <Image size={22} className="text-primary" />
              <h3 className="text-lg font-bold">分享海报</h3>
            </div>
            <p className="text-base text-muted-foreground mb-4">
              生成直播间分享海报图片,可保存到相册或分享到朋友圈
            </p>
            <button
              onClick={() => setShowPoster(!showPoster)}
              className="age-btn bg-secondary w-full !min-h-[52px]"
            >
              <Image size={22} className="mr-2" />
              {showPoster ? '收起海报' : '生成海报'}
            </button>
            {showPoster && (
              <div className="mt-4 p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-border">
                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="text-6xl mb-4">{room.cover}</div>
                  <div className="text-2xl font-bold mb-2">{room.name}</div>
                  <div className="text-base text-muted-foreground mb-4">{room.date}</div>
                  <div className="w-32 h-32 mx-auto bg-secondary/40 rounded-lg flex items-center justify-center mb-4">
                    <QrCode size={80} className="text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">扫码观看直播</div>
                </div>
                <button className="mt-4 age-btn bg-primary text-primary-foreground w-full">
                  保存海报
                </button>
              </div>
            )}
          </div>
        )}

        {/* 核心数据 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">直播数据</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-secondary/60 rounded-xl">
              <Users size={28} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">{room.customers}</div>
                <div className="text-sm text-muted-foreground">客户人数</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary/60 rounded-xl">
              <Eye size={28} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">{room.viewers || '--'}</div>
                <div className="text-sm text-muted-foreground">观看人数</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary/60 rounded-xl">
              <ShoppingBag size={28} className="text-primary" />
              <div>
                <div className="text-2xl font-bold">{room.buyers || '--'}</div>
                <div className="text-sm text-muted-foreground">消费人数</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary/60 rounded-xl">
              <CreditCard size={28} className="text-accent" />
              <div>
                <div className="text-2xl font-bold">
                  {room.amount > 0 ? `¥${room.amount >= 10000 ? (room.amount / 10000).toFixed(1) + '万' : room.amount.toLocaleString()}` : '--'}
                </div>
                <div className="text-sm text-muted-foreground">消费金额</div>
              </div>
            </div>
          </div>
        </div>

        {/* 关键指标 */}
        {room.status !== '即将开播' && (
          <div className="age-card">
            <h3 className="text-lg font-bold mb-4">关键指标</h3>
            <div className="space-y-3">
              {[
                { label: '观看率（上播率）', value: room.watchRate, desc: `${room.viewers}/${room.customers}客户进播` },
                { label: '完播率（观看45分钟+）', value: room.rate, desc: room.viewers > 0 ? `${Math.round(parseInt(room.rate) * room.viewers / 100)}人完播` : '--' },
                { label: '消费率', value: room.consumeRate, desc: room.viewers > 0 ? `${room.buyers}/${room.viewers}观众下单` : '--' },
                { label: '客单价', value: room.avgPrice, desc: '消费金额/消费人数' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <div className="text-lg font-semibold">{item.label}</div>
                    <div className="text-sm text-muted-foreground">{item.desc}</div>
                  </div>
                  <div className="text-xl font-bold text-primary">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 已完播提示 */}
        {room.status === '已完播' && (
          <div className="age-card bg-secondary/40 text-center py-4">
            <p className="text-base text-muted-foreground">
              该直播已结束，分享功能仅支持"直播中"和"即将开播"的直播间
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
