'use client'

import { useEffect, useRef, useState } from 'react'
import { Gauge, Activity, BarChart3, Map } from 'lucide-react'
import { InfoCard } from '@/components/live-monitoring/info-card'
import { VideoFeed } from '@/components/live-monitoring/video-feed'
import { AlertBanner } from '@/components/live-monitoring/alert-banner'
import { useRealtimeAnalytics } from '@/components/realtime-analytics/use-realtime-analytics'

export default function LiveMonitoring() {
  const [isHeatmapEnabled, setIsHeatmapEnabled] = useState(false)
  const [refreshToken, setRefreshToken] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const streamHost = 'http://localhost:5000/video'
  const streamRef = useRef<HTMLDivElement | null>(null)
  const { data: metrics, isLoading, error, lastUpdatedLabel, updateTick } = useRealtimeAnalytics()

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  const handleRefresh = () => {
    setRefreshToken((token) => token + 1)
  }

  const handleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }

    if (streamRef.current) {
      await streamRef.current.requestFullscreen()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 px-4 py-6 sm:px-6">
      {/* Header with title */}
      <div className="mb-6 space-y-2">
        <h1 className="text-4xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
            Live Monitoring
          </span>
        </h1>
        <p className="text-slate-400">
          Real-time crowd analysis and detection
          {isLoading ? ' · Syncing live metrics' : error ? ' · Offline fallback' : ` · ${lastUpdatedLabel}`}
        </p>
      </div>

      {/* Alert banner */}
      <AlertBanner />

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Large video feed - spans 2 columns on desktop */}
        <div className="lg:col-span-2">
          <div ref={streamRef} className="relative overflow-hidden rounded-2xl">
            <VideoFeed
              streamUrl={`${streamHost}?t=${refreshToken}`}
              refreshToken={refreshToken}
              onRefresh={handleRefresh}
              onFullscreen={handleFullscreen}
            />
          </div>
        </div>

        {/* Right sidebar with info cards */}
        <div className="space-y-4">
          <InfoCard
            label="Current Crowd Count"
            value={metrics?.crowdCount ?? 0}
            icon={<Activity className="w-5 h-5" />}
            pulseKey={updateTick}
          />
          <InfoCard
            label="Crowd Density Level"
            value={metrics?.densityLevel ?? 'Unknown'}
            icon={<Gauge className="w-5 h-5" />}
            pulseKey={updateTick}
          />
          <InfoCard
            label="Detection Accuracy"
            value={metrics?.detectionAccuracy ?? 0}
            icon={<BarChart3 className="w-5 h-5" />}
            pulseKey={updateTick}
          />
          <InfoCard
            label="System Status"
            value={metrics?.systemStatus ?? 'Loading'}
            icon={<Map className="w-5 h-5" />}
            pulseKey={updateTick}
          />
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setIsHeatmapEnabled(!isHeatmapEnabled)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            isHeatmapEnabled
              ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300'
              : 'bg-slate-800/50 border border-slate-700 text-slate-300 hover:border-slate-600'
          }`}
          >
          <Map className="w-4 h-4" />
          {isHeatmapEnabled ? 'Heatmap: On' : 'Heatmap: Off'}
        </button>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-slate-800/50 border border-slate-700 text-slate-300 hover:border-cyan-400/40 transition-all duration-300"
        >
          Refresh Stream
        </button>
        <button
          onClick={handleFullscreen}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-slate-800/50 border border-slate-700 text-slate-300 hover:border-slate-600 transition-all duration-300"
        >
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </div>

      {/* Additional metrics grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="overlay-card">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-2">
            Avg. Crowd Speed
          </p>
          <p className="text-2xl font-bold text-blue-400">
            1.2 m/s
          </p>
        </div>
        <div className="overlay-card">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-2">
            Max Density Zone
          </p>
          <p className="text-2xl font-bold text-yellow-400">
            Zone A
          </p>
        </div>
        <div className="overlay-card">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-2">
            Alert Status
          </p>
          <p className="text-2xl font-bold text-red-400">
            {metrics?.systemStatus ?? 'Loading'}
          </p>
        </div>
        <div className="overlay-card">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-2">
            System Health
          </p>
          <p className="text-2xl font-bold text-green-400">
            {metrics?.systemStatus?.toLowerCase() === 'online' ? '100%' : '0%'}
          </p>
        </div>
      </div>

      {/* Status indicator */}
      <div className="mt-8 flex items-center justify-center gap-3 text-sm text-slate-400">
        <div className="flex gap-2 items-center">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span>{metrics?.systemStatus ?? 'System Online'}</span>
        </div>
        <span className="text-slate-600">•</span>
        <span>{lastUpdatedLabel}</span>
      </div>
    </div>
  )
}
