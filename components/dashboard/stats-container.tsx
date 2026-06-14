'use client'

import { StatCard } from './stat-card'
import { Activity, Gauge, Radar, ShieldCheck } from 'lucide-react'
import type { RealtimeAnalyticsData } from '@/lib/realtime-analytics'

interface StatsContainerProps {
  metrics: RealtimeAnalyticsData | null
}

export const StatsContainer = ({ metrics }: StatsContainerProps) => {
  const crowdCount = metrics?.crowdCount ?? 0
  const densityLevel = metrics?.densityLevel ?? 'Unknown'
  const detectionAccuracy = metrics?.detectionAccuracy ?? 0
  const systemStatus = metrics?.systemStatus ?? 'Loading'

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Current Crowd Count"
        value={crowdCount}
        icon={<Radar size={20} />}
        delay={100}
      />
      <StatCard
        label="Crowd Density Level"
        value={densityLevel}
        icon={<Gauge size={20} />}
        delay={200}
      />
      <StatCard
        label="Detection Accuracy"
        value={detectionAccuracy}
        suffix="%"
        icon={<Activity size={20} />}
        delay={300}
      />
      <StatCard
        label="System Status"
        value={systemStatus}
        icon={<ShieldCheck size={20} />}
        delay={400}
      />
    </div>
  )
}
