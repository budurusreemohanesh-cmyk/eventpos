// src/components/shared/StatCard.tsx

interface StatCardProps {
  label: string
  value: string
  icon: string
  delta?: string
  deltaColor?: string
}

export const StatCard = ({
  label,
  value,
  icon,
  delta,
  deltaColor = 'text-success',
}: StatCardProps) => (
  <div className="card p-6">
    <div className="flex justify-between items-start mb-3">
      <span className="text-[11px] uppercase tracking-widest font-semibold text-primary-200 dark:text-slate-500">
        {label}
      </span>
      <span className="text-xl">{icon}</span>
    </div>
    <div className="font-display text-[26px] font-bold leading-none mb-1">{value}</div>
    {delta && (
      <div className={`text-xs font-medium mt-1 ${deltaColor}`}>{delta}</div>
    )}
  </div>
)
