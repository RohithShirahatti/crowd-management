'use client'

import { TrendingUp } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  unit?: string
  trend?: number
  icon?: React.ReactNode
}

export function MetricCard({ title, value, unit, trend, icon }: MetricCardProps) {
  return (
    <div className="dashboard-card h-32 flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <p className="stat-label mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="counter-text text-3xl">{value}</span>
            {unit && <span className="text-slate-400 text-sm">{unit}</span>}
          </div>
        </div>
        {icon && <div className="text-cyan-400/70">{icon}</div>}
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1 text-emerald-400 text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>+{trend}% this week</span>
        </div>
      )}
    </div>
  )
}
