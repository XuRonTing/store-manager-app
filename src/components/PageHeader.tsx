import { ChevronLeft } from 'lucide-react'

interface PageHeaderProps {
  title: string
  onBack?: () => void
  rightAction?: React.ReactNode
}

export default function PageHeader({ title, onBack, rightAction }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="flex items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2 min-w-[60px]">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary/60 text-foreground active:bg-secondary transition-all duration-200 active:scale-95"
              aria-label="返回"
            >
              <ChevronLeft size={26} strokeWidth={2.5} />
            </button>
          )}
        </div>
        <h1 className="text-xl font-bold truncate flex-1 text-center tracking-tight">
          {title}
        </h1>
        <div className="min-w-[60px] flex justify-end">
          {rightAction}
        </div>
      </div>
    </header>
  )
}
