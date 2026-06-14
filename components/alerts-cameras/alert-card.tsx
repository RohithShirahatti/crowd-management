'use client'

import { AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react'

interface AlertCardProps {
  id: string
  time: string
  location: string
  severity: 'high' | 'medium' | 'normal'
  message: string
}

const severityConfig = {
  high: {
    color: 'from-red-600 to-red-800',
    borderColor: 'border-red-500/50',
    bgGradient: 'from-red-950/30 to-red-900/10',
    icon: AlertTriangle,
    label: 'High Density',
    glowColor: 'rgba(239, 68, 68, 0.3)',
  },
  medium: {
    color: 'from-orange-600 to-orange-800',
    borderColor: 'border-orange-500/50',
    bgGradient: 'from-orange-950/30 to-orange-900/10',
    icon: AlertCircle,
    label: 'Medium Density',
    glowColor: 'rgba(234, 179, 8, 0.3)',
  },
  normal: {
    color: 'from-green-600 to-green-800',
    borderColor: 'border-green-500/50',
    bgGradient: 'from-green-950/30 to-green-900/10',
    icon: CheckCircle,
    label: 'Normal',
    glowColor: 'rgba(34, 197, 94, 0.3)',
  },
}

export function AlertCard({ id, time, location, severity, message }: AlertCardProps) {
  const config = severityConfig[severity]
  const Icon = config.icon

  return (
    <div
      className={`relative group overflow-hidden rounded-xl bg-gradient-to-br ${config.bgGradient} border ${config.borderColor} p-5 backdrop-blur-xl hover:shadow-[0_0_40px_${config.glowColor}] transition-all duration-300 cursor-pointer hover:scale-105 hover:border-opacity-100`}
    >
      {/* Animated top border accent */}
      <div className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-current to-transparent transition-all duration-500" style={{ color: config.color.split(' ')[1] }} />

      {/* Background shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

      <div className="relative space-y-3">
        {/* Header with severity icon */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${config.color}`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300">{config.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{time}</p>
            </div>
          </div>
          <div className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${config.color}`}>{id}</div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
          <span className="text-sm font-semibold text-slate-200">{location}</span>
        </div>

        {/* Alert message */}
        <p className="text-xs text-slate-400 leading-relaxed">{message}</p>

        {/* Bottom accent bar */}
        <div className="pt-2 mt-2 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-slate-500">Alert ID: {id}</span>
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.color} animate-pulse shadow-[0_0_8px_${config.glowColor}]`} />
        </div>
      </div>

      {/* Corner accent glow */}
      <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${config.color} opacity-5 rounded-tl-full group-hover:opacity-20 transition-opacity duration-300 blur-2xl`} />
    </div>
  )
}
