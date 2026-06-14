'use client'

import { AlertTriangle, Wifi, Zap, Signal } from 'lucide-react'

interface CameraCardProps {
  id: string
  name: string
  resolution: string
  signalStrength: number
}

export function CameraCard({ id, name, resolution, signalStrength }: CameraCardProps) {
  return (
    <div className="relative group overflow-hidden rounded-lg bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-cyan-500/20 p-6 backdrop-blur-xl hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Status indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.6)]" />
        <span className="text-xs font-semibold text-green-400">LIVE</span>
      </div>

      <div className="relative space-y-4">
        {/* Camera name with glow */}
        <div>
          <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">{name}</h3>
          <p className="text-xs text-slate-400 mt-1">ID: {id}</p>
        </div>

        {/* Resolution and specs */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Resolution</span>
            <span className="text-sm font-semibold text-cyan-300">{resolution}</span>
          </div>
          
          {/* Signal strength visual */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 uppercase tracking-wider">Signal</span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-1 h-3 rounded-sm transition-all ${
                    i < signalStrength
                      ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                      : 'bg-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Signal strength percentage */}
        <div className="pt-2 border-t border-slate-700/50">
          <div className="flex items-center justify-between">
            <Signal className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-semibold text-cyan-300">{signalStrength * 20}% Signal</span>
          </div>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  )
}
