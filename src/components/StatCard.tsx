interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  icon?: React.ReactNode
  color?: string
  onClick?: () => void
}

export default function StatCard({ label, value, unit, icon, color = 'text-primary', onClick }: StatCardProps) {
  return (
    <button
      onClick={onClick}
      className="age-card flex flex-col items-center gap-2 text-center active:scale-[0.97]"
    >
      {icon && <div className={`mb-1 ${color}`}>{icon}</div>}
      <div className="stat-number text-primary">{value}{unit && <span className="text-base font-normal ml-1">{unit}</span>}</div>
      <div className="text-muted-foreground text-base font-medium">{label}</div>
    </button>
  )
}
