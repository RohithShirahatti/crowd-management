'use client'

import { Sidebar } from './sidebar'
import { StatsContainer } from './stats-container'
import { LiveFeed } from './live-feed'
import { AIInsights } from './ai-insights'
import { Bell, Search } from 'lucide-react'
import { useRealtimeAnalytics } from '@/components/realtime-analytics/use-realtime-analytics'

export const DashboardLayout = () => {
  const { data: metrics, isLoading, error, lastUpdatedLabel } = useRealtimeAnalytics()

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      
      <main className="flex-1 ml-20">
        {/* Header */}
        <header className="bg-slate-950/50 border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-30">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Crowd Monitor</h1>
              <p className="text-sm text-slate-400">
                Real-time crowd analysis dashboard
                {isLoading ? ' · Syncing live metrics' : error ? ' · Offline fallback' : ` · ${lastUpdatedLabel}`}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-2">
                <Search size={18} className="text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                />
              </div>
              <button className="relative w-10 h-10 rounded-lg bg-slate-900/50 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors">
                <Bell size={20} />
                <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats Grid */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-white mb-4">Performance Metrics</h2>
            <StatsContainer metrics={metrics} />
          </section>

          {/* Main Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Live Feed - Takes 2 columns on lg */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-white mb-4">Live Camera Feed</h2>
              <LiveFeed />
            </div>

            {/* AI Insights - Takes 1 column */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">AI Insights</h2>
              <AIInsights />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
