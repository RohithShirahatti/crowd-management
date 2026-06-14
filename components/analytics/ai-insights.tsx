'use client'

import { AlertCircle, TrendingUp, MapPin } from 'lucide-react'

export function AIInsights() {
  return (
    <div className="dashboard-card p-6">
      <h3 className="text-lg font-semibold text-white mb-6">AI Insights</h3>

      <div className="space-y-4">
        {/* Predicted Crowd Increase */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-4 border border-blue-400/30">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Predicted Crowd Increase</p>
              <p className="text-xs text-slate-400 mt-1">Expected +35% visitors in next 2 hours (peak time approaching)</p>
            </div>
          </div>
        </div>

        {/* Safe Zones */}
        <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-lg p-4 border border-emerald-400/30">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Safe Zones</p>
              <p className="text-xs text-slate-400 mt-1">Zones A, C, E have good capacity. Recommendation: direct flow to these areas</p>
            </div>
          </div>
        </div>

        {/* Risk Zones */}
        <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-lg p-4 border border-red-400/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Risk Zones</p>
              <p className="text-xs text-slate-400 mt-1">Zones B and D approaching capacity. Risk of overcrowding in 15 minutes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
