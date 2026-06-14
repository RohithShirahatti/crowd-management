'use client'

import { Users, Clock, Zap, AlertTriangle } from 'lucide-react'
import { MetricCard } from '@/components/analytics/metric-card'
import { CrowdChart } from '@/components/analytics/crowd-chart'
import { TrafficChart } from '@/components/analytics/traffic-chart'
import { DensityChart } from '@/components/analytics/density-chart'
import { AIInsights } from '@/components/analytics/ai-insights'

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-glow-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-glow-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-20 bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
                  Analytics Dashboard
                </h1>
                <p className="text-slate-400 mt-1">Real-time crowd monitoring insights and predictions</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-slate-400">Last updated</p>
                <p className="text-white font-medium">Just now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <MetricCard title="Total Visitors" value="12,847" trend={12} icon={<Users className="w-6 h-6" />} />
            <MetricCard title="Peak Crowd Time" value="6:30 PM" unit="Today" icon={<Clock className="w-6 h-6" />} />
            <MetricCard title="Average Density" value="2.4" unit="people/m²" trend={8} icon={<Zap className="w-6 h-6" />} />
            <MetricCard title="Alerts Triggered" value="7" unit="Today" icon={<AlertTriangle className="w-6 h-6" />} />
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <CrowdChart />
            </div>
            <div className="lg:col-span-1">
              <DensityChart />
            </div>
          </div>

          {/* Traffic and Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TrafficChart />
            </div>
            <div className="lg:col-span-1">
              <AIInsights />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
