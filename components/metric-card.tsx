interface MetricCardProps {
  label: string
  value: string
  change: string
  isPositive: boolean
  description: string
}

export function MetricCard({
  label,
  value,
  change,
  isPositive,
  description,
}: MetricCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-4 sm:p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-xl sm:text-2xl font-bold text-foreground">{value}</p>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 pt-2">
          <span className={`text-xs sm:text-sm font-medium ${isPositive ? 'text-accent' : 'text-destructive'}`}>
            {change}
          </span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      </div>
    </div>
  )
}
