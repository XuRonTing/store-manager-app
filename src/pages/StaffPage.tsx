import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { UserPlus, Shield, ToggleLeft, ToggleRight, Trash2, Check, X } from 'lucide-react'

const initialStaff = [
  { id: 's1', name: '小李', phone: '136****1111', status: true, role: '核销员' },
  { id: 's2', name: '小张', phone: '137****2222', status: true, role: '销售员' },
  { id: 's3', name: '小陈', phone: '138****3333', status: false, role: '核销员' },
]

const initialPending = [
  { id: 'p1', name: '小周', phone: '139****4444', applyTime: '03-25 10:00' },
]

export default function StaffPage({ goBack }: { goBack: () => void }) {
  const [staff, setStaff] = useState(initialStaff)
  const [pending, setPending] = useState(initialPending)

  const toggleStatus = (id: string) => {
    setStaff(prev => prev.map(s =>
      s.id === id ? { ...s, status: !s.status } : s
    ))
  }

  const handleAudit = (id: string, approved: boolean) => {
    if (approved) {
      setStaff(prev => [...prev, { id, name: pending.find(p => p.id === id)?.name || '', phone: pending.find(p => p.id === id)?.phone || '', status: true, role: '核销员' }])
    }
    setPending(prev => prev.filter(p => p.id !== id))
  }

  const handleDelete = (id: string) => {
    if (confirm('确定要删除该店员吗?删除后无法恢复。')) {
      setStaff(prev => prev.filter(s => s.id !== id))
    }
  }

  return (
    <div className="page-container">
      <PageHeader title="店员管理" onBack={goBack} />

      <div className="px-4 space-y-5">
        {/* 邀请店员 */}
        <button className="age-card w-full text-center bg-primary/5 border-primary/20 active:bg-primary/10">
          <UserPlus size={32} className="text-primary mx-auto mb-2" />
          <div className="text-xl font-bold text-primary">邀请店员</div>
          <div className="text-base text-muted-foreground mt-1">生成邀请码，分享给店员扫码加入</div>
        </button>

        {/* 待审核 */}
        {pending.length > 0 && (
          <div className="age-card">
            <h3 className="text-lg font-bold mb-3 text-orange-600">待审核 ({pending.length})</h3>
            <div className="space-y-3">
              {pending.map(p => (
                <div key={p.id} className="p-4 bg-orange-50 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-xl font-bold">{p.name}</div>
                      <div className="text-base text-muted-foreground">{p.phone}</div>
                      <div className="text-sm text-muted-foreground mt-1">{p.applyTime} 申请加入</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => handleAudit(p.id, true)} className="age-btn flex-1 bg-green-600 text-white !min-h-[52px]">
                      <Check size={22} className="mr-2" />同意
                    </button>
                    <button onClick={() => handleAudit(p.id, false)} className="age-btn flex-1 bg-secondary text-foreground !min-h-[52px]">
                      <X size={22} className="mr-2" />拒绝
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 店员列表 */}
        <div className="age-card">
          <h3 className="text-lg font-bold mb-3">店员列表 ({staff.length})</h3>
          <div className="space-y-3">
            {staff.map(s => (
              <div key={s.id} className="flex items-center justify-between p-4 bg-secondary/60 rounded-xl">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">{s.name}</span>
                    <span className={`text-sm px-2 py-0.5 rounded ${s.status ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
                      {s.status ? '在职' : '已禁用'}
                    </span>
                  </div>
                  <div className="text-base text-muted-foreground">{s.phone} · {s.role}</div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleStatus(s.id)} aria-label="切换状态">
                    {s.status
                      ? <ToggleRight size={36} className="text-green-600" />
                      : <ToggleLeft size={36} className="text-gray-400" />
                    }
                  </button>
                  <button className="p-2 text-muted-foreground" aria-label="权限配置">
                    <Shield size={24} />
                  </button>
                  <button onClick={() => handleDelete(s.id)} className="p-2 text-red-500" aria-label="删除店员">
                    <Trash2 size={24} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
