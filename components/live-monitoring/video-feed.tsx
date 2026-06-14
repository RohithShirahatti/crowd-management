'use client'

import { Maximize2, RefreshCw } from 'lucide-react'

interface VideoFeedProps {
  streamUrl: string
  refreshToken: number
  onRefresh: () => void
  onFullscreen: () => void
}

export function VideoFeed({ streamUrl, refreshToken, onRefresh, onFullscreen }: VideoFeedProps) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-[0_0_40px_rgba(34,211,238,0.18)] video-frame-border">
      {/* Animated scan line effect */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div
          className="scan-line absolute left-0 right-0 h-px bg-gradient-to-b from-cyan-400/70 to-transparent"
          style={{ opacity: 0.35 }}
        />
      </div>

      {/* Grid overlay for tech aesthetic */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none z-10"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(0deg, rgba(34,211,238,0.35) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header */}
      <div className="relative z-30 flex flex-col gap-4 border-b border-cyan-400/15 bg-slate-950/75 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Monitoring</p>
          <h2 className="mt-1 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
            Live AI Detection
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition-all hover:border-cyan-300/50 hover:bg-cyan-400/15"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button
            type="button"
            onClick={onFullscreen}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition-all hover:border-cyan-400/40 hover:text-white"
          >
            <Maximize2 className="h-4 w-4" />
            Fullscreen
          </button>
        </div>
      </div>

      {/* Stream */}
      <div className="relative z-20 aspect-video w-full overflow-hidden bg-black/40">
        <img
          key={refreshToken}
          src={streamUrl}
          alt="Live AI Detection stream"
          className="h-full w-full object-contain"
          referrerPolicy="no-referrer"
        />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-cyan-400/20" />
      </div>

      {/* Status bar */}
      <div className="relative z-20 flex items-center justify-between gap-4 border-t border-cyan-400/15 bg-slate-950/80 px-4 py-3 text-sm sm:px-6">
        <div className="flex items-center gap-2 text-green-400">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-medium">STREAMING</span>
        </div>
        <p className="text-slate-400 break-all sm:break-normal">{streamUrl}</p>
      </div>

      {/* Corner accent lights */}
      <div className="absolute top-4 left-4 z-30 h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
      <div className="absolute top-4 right-4 z-30 h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
      <div className="absolute bottom-4 left-4 z-30 h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
      <div className="absolute bottom-4 right-4 z-30 h-2 w-2 rounded-full bg-cyan-400/70 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
    </div>
  )
}
