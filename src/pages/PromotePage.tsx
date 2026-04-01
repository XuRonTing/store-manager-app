import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { QrCode, Share2, Download, Users, TrendingUp, BarChart3, Calendar } from 'lucide-react'
import type { PageKey } from '../App'

export default function PromotePage({ goBack, navigate }: { goBack: () => void; navigate: (page: PageKey, params?: Record<string, unknown>) => void }) {
  const [showStats, setShowStats] = useState(false)

  return (
    <div className="page-container">
      <PageHeader title="拓客推广" onBack={goBack} />

      <div className="px-4 space-y-5">
        {/* 推广数据概览 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-4">推广数据</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
              <Users size={24} className="text-primary mb-1" />
              <span className="text-2xl font-bold">256</span>
              <span className="text-sm text-muted-foreground">总扫码</span>
            </div>
            <button onClick={() => navigate('register-list')} className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl active:bg-green-50 transition-colors">
              <TrendingUp size={24} className="text-green-600 mb-1" />
              <span className="text-2xl font-bold">189</span>
              <span className="text-sm text-muted-foreground">已注册</span>
            </button>
            <div className="flex flex-col items-center p-4 bg-secondary/60 rounded-xl">
              <span className="text-2xl font-bold text-primary">74%</span>
              <span className="text-sm text-muted-foreground">转化率</span>
            </div>
          </div>
        </div>

        {/* 推广统计 */}
        <div className="age-card">
          <button
            onClick={() => setShowStats(!showStats)}
            className="w-full flex items-center justify-between mb-3"
          >
            <div className="flex items-center gap-2">
              <BarChart3 size={22} className="text-primary" />
              <h3 className="text-lg font-bold">推广统计</h3>
            </div>
            <span className="text-sm text-primary">{showStats ? '收起' : '展开'}</span>
          </button>
          {showStats && (
            <div className="space-y-3 pt-3 border-t border-border">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-secondary/60 rounded-xl">
                  <div className="text-sm text-muted-foreground mb-1">今日扫码</div>
                  <div className="text-2xl font-bold">32</div>
                  <div className="text-xs text-green-600 mt-1">↑ 12%</div>
                </div>
                <div className="p-3 bg-secondary/60 rounded-xl">
                  <div className="text-sm text-muted-foreground mb-1">今日注册</div>
                  <div className="text-2xl font-bold text-green-600">24</div>
                  <div className="text-xs text-green-600 mt-1">↑ 8%</div>
                </div>
              </div>
              <div className="p-3 bg-secondary/60 rounded-xl">
                <div className="text-sm font-semibold mb-2">近7天趋势</div>
                <div className="space-y-2">
                  {[
                    { date: '03-25', scan: 32, reg: 24 },
                    { date: '03-24', scan: 28, reg: 21 },
                    { date: '03-23', scan: 35, reg: 28 },
                    { date: '03-22', scan: 30, reg: 22 },
                    { date: '03-21', scan: 42, reg: 35 },
                    { date: '03-20', scan: 38, reg: 30 },
                    { date: '03-19', scan: 51, reg: 29 },
                  ].map(d => (
                    <div key={d.date} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{d.date}</span>
                      <div className="flex items-center gap-4">
                        <span>扫码 {d.scan}</span>
                        <span className="text-green-600">注册 {d.reg}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 门店推广码 */}
        <div className="age-card">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold">门店推广码</h3>
              <p className="text-base text-muted-foreground">用户扫码后自动绑定您的门店</p>
            </div>
          </div>
          <div className="flex flex-col items-center py-6 bg-secondary/40 rounded-xl mb-4">
            <div className="w-36 h-36 bg-white border-2 border-dashed border-primary/30 rounded-2xl flex items-center justify-center mb-3">
              <QrCode size={80} className="text-primary/60" />
            </div>
            <span className="text-base text-muted-foreground">门店推广二维码</span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
              <span className="text-base text-muted-foreground">扫码次数</span>
              <span className="text-xl font-bold">256</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
              <span className="text-base text-muted-foreground">注册客户</span>
              <span className="text-xl font-bold text-green-600">189</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="age-btn bg-primary text-primary-foreground !min-h-[52px]">
              <Share2 size={22} className="mr-2" />分享
            </button>
            <button className="age-btn bg-secondary text-foreground !min-h-[52px]">
              <Download size={22} className="mr-2" />保存图片
            </button>
          </div>
        </div>


      </div>
    </div>
  )
}
