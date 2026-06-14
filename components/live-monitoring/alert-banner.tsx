'use client'

import { AlertTriangle } from 'lucide-react'

export function AlertBanner() {
  return (
    <div className="bg-red-950/60 border-2 border-red-500/50 rounded-lg p-4 mb-4 alert-glow">
      <div className="flex items-center gap-3">
        <div className="pulse-alert">
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-red-400 text-lg">Overcrowding Detected</p>
          <p className="text-red-300/80 text-sm mt-1">
            Crowd density has exceeded safe threshold in Zone A. Immediate action recommended.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
