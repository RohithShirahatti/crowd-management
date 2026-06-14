'use client'

export const LiveFeed = () => {
  return (
    <div className="dashboard-card-active p-8 h-96 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-blue-400/5 to-purple-400/10 animate-pulse" />
      
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full border-2 border-cyan-400/30 flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
          <div className="w-20 h-20 rounded-full border-2 border-transparent border-t-cyan-400 border-r-blue-400" />
        </div>
        <div className="text-center">
          <p className="text-xl font-semibold text-cyan-400">Live Feed Active</p>
          <p className="text-sm text-slate-400 mt-2">Camera Stream Processing</p>
        </div>
        <div className="flex gap-2 mt-4">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}
