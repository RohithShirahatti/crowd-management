'use client'

import { Brain, TrendingUp, Shield, Zap } from 'lucide-react'

const insights = [
  {
    title: 'Crowd Density',
    value: 'Moderate',
    icon: Brain,
    color: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'Risk Level',
    value: 'Low',
    icon: Shield,
    color: 'from-green-400 to-emerald-500',
  },
  {
    title: 'Trend',
    value: 'Increasing',
    icon: TrendingUp,
    color: 'from-orange-400 to-red-500',
  },
  {
    title: 'Performance',
    value: '98.5%',
    icon: Zap,
    color: 'from-purple-400 to-pink-500',
  },
]

export const AIInsights = () => {
  return (
    <div className="flex flex-col gap-4 max-h-96 overflow-y-auto">
      {insights.map((insight) => {
        const Icon = insight.icon
        return (
          <div key={insight.title} className="dashboard-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${insight.color} text-white`}>
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{insight.title}</p>
                  <p className="text-lg font-semibold text-white">{insight.value}</p>
                </div>
              </div>
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
