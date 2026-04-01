import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { PlayCircle, BookOpen, HelpCircle, Clock, Search, X, Play, Pause, SkipBack, SkipForward, Settings } from 'lucide-react'

const categories = [
  {
    key: 'beginner',
    label: '新手入门',
    icon: BookOpen,
    color: 'text-green-600',
    bg: 'bg-green-50',
    videos: [
      { title: '如何开好一场直播', duration: '15分钟', views: 1260 },
      { title: '门店客户管理入门', duration: '10分钟', views: 890 },
      { title: '核销券使用教程', duration: '8分钟', views: 1560 },
    ],
  },
  {
    key: 'advanced',
    label: '开店进阶',
    icon: PlayCircle,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    videos: [
      { title: '提高直播转化率的秘诀', duration: '20分钟', views: 680 },
      { title: '拓客推广实战技巧', duration: '18分钟', views: 450 },
    ],
  },
  {
    key: 'faq',
    label: '常见问题',
    icon: HelpCircle,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    videos: [
      { title: '售后流程详细说明', duration: '12分钟', views: 2100 },
      { title: '店员权限怎么设置', duration: '6分钟', views: 920 },
      { title: '库存不足怎么办', duration: '9分钟', views: 780 },
    ],
  },
]

export default function LearningPage({ goBack }: { goBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [playingVideo, setPlayingVideo] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playSpeed, setPlaySpeed] = useState(1)
  const [showLearningRecord, setShowLearningRecord] = useState(false)

  const learningRecords = [
    { title: '如何开好一场直播', time: '03-25', progress: '100%' },
    { title: '门店客户管理入门', time: '03-24', progress: '60%' },
    { title: '核销券使用教程', time: '03-22', progress: '100%' },
  ]

  const filteredCategories = categories.map(cat => ({
    ...cat,
    videos: cat.videos.filter(v => 
      searchQuery === '' || v.title.includes(searchQuery)
    )
  })).filter(cat => cat.videos.length > 0)

  return (
    <div className="page-container">
      <PageHeader title="学习空间" onBack={goBack} rightAction={
        <button onClick={() => setShowSearch(!showSearch)} className="p-2">
          <Search size={22} />
        </button>
      } />

      <div className="px-4 space-y-4">
        {/* 搜索框 */}
        {showSearch && (
          <div className="age-card">
            <div className="flex items-center gap-3">
              <Search size={20} className="text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索教程..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 text-base outline-none"
                autoFocus
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="p-1">
                  <X size={18} className="text-muted-foreground" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* 学习记录 */}
        <div className="age-card">
          <button
            onClick={() => setShowLearningRecord(!showLearningRecord)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-primary" />
              <span className="text-lg font-bold">学习记录</span>
              <span className="text-sm text-muted-foreground">({learningRecords.length})</span>
            </div>
            <span className="text-sm text-primary">{showLearningRecord ? '收起' : '展开'}</span>
          </button>
          {showLearningRecord && (
            <div className="mt-3 pt-3 border-t border-border space-y-2">
              {learningRecords.map((r, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-secondary/60 rounded-xl">
                  <div>
                    <div className="text-base font-semibold">{r.title}</div>
                    <div className="text-sm text-muted-foreground">{r.time}</div>
                  </div>
                  <span className={`text-sm font-bold ${r.progress === '100%' ? 'text-green-600' : 'text-orange-600'}`}>
                    {r.progress}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 视频列表 */}
        {filteredCategories.map(cat => {
          const Icon = cat.icon
          return (
            <div key={cat.key} className="age-card">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.bg}`}>
                  <Icon size={22} className={cat.color} />
                </div>
                <h3 className="text-xl font-bold">{cat.label}</h3>
              </div>
              <div className="space-y-2">
                {cat.videos.map((v, i) => (
                  <button 
                    key={i} 
                    onClick={() => setPlayingVideo(v.title)}
                    className="w-full flex items-center gap-4 p-4 bg-secondary/60 rounded-xl active:bg-secondary transition-colors text-left"
                  >
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <PlayCircle size={28} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-lg font-bold truncate">{v.title}</div>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock size={14} />{v.duration}</span>
                        <span>{v.views}人已学</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* 视频播放器弹窗 */}
      {playingVideo && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 bg-black/80">
            <button onClick={() => { setPlayingVideo(null); setIsPlaying(false); }} className="text-white">
              <X size={24} />
            </button>
            <span className="text-white text-base font-semibold truncate flex-1 mx-4">{playingVideo}</span>
            <button 
              onClick={() => setPlaySpeed(s => s === 2 ? 0.5 : s + 0.5)}
              className="text-white text-sm font-bold px-3 py-1 bg-white/20 rounded"
            >
              {playSpeed}x
            </button>
          </div>
          <div className="flex-1 bg-black flex items-center justify-center">
            <div className="text-white text-center">
              <PlayCircle size={80} className="mx-auto mb-4 opacity-50" />
              <div className="text-lg">视频播放区域</div>
              <div className="text-sm text-white/60 mt-2">播放速度: {playSpeed}x</div>
            </div>
          </div>
          <div className="p-4 bg-black/80">
            <div className="flex items-center justify-center gap-6">
              <button className="text-white p-3">
                <SkipBack size={28} />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white p-4 bg-primary rounded-full"
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} />}
              </button>
              <button className="text-white p-3">
                <SkipForward size={28} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
