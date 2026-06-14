'use client'

import { CameraCard } from '@/components/alerts-cameras/camera-card'
import { AlertCard } from '@/components/alerts-cameras/alert-card'
import { Bell, Camera } from 'lucide-react'

const cameras = [
  { id: 'CAM-001', name: 'Main Entrance', resolution: '4K', signalStrength: 5 },
  { id: 'CAM-002', name: 'North Wing', resolution: '1080p', signalStrength: 4 },
  { id: 'CAM-003', name: 'South Hall', resolution: '2K', signalStrength: 5 },
  { id: 'CAM-004', name: 'East Corridor', resolution: '4K', signalStrength: 3 },
  { id: 'CAM-005', name: 'West Zone', resolution: '1080p', signalStrength: 4 },
  { id: 'CAM-006', name: 'Emergency Exit', resolution: '2K', signalStrength: 5 },
]

const alerts = [
  {
    id: 'A001',
    time: '14:35',
    location: 'Zone A - Main Plaza',
    severity: 'high' as const,
    message: 'High crowd density detected. Immediate intervention recommended.',
  },
  {
    id: 'A002',
    time: '14:28',
    location: 'Zone C - North Corridor',
    severity: 'medium' as const,
    message: 'Moderate crowd density. Monitor situation closely.',
  },
  {
    id: 'A003',
    time: '14:15',
    location: 'Zone B - South Hall',
    severity: 'normal' as const,
    message: 'Crowd levels normal. All systems functioning optimally.',
  },
  {
    id: 'A004',
    time: '14:08',
    location: 'Zone D - Emergency Exit',
    severity: 'high' as const,
    message: 'Emergency pathway blocked. Immediate clearance required.',
  },
  {
    id: 'A005',
    time: '13:52',
    location: 'Zone E - Parking Area',
    severity: 'medium' as const,
    message: 'Crowd gathering in parking zone. Traffic management activated.',
  },
  {
    id: 'A006',
    time: '13:45',
    location: 'Zone A - Main Plaza',
    severity: 'normal' as const,
    message: 'All access points clear and functioning normally.',
  },
]

export default function AlertsCamerasPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-foreground relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Alerts & Cameras
            </h1>
          </div>
          <p className="text-slate-400 max-w-2xl">Real-time monitoring of active cameras and critical alerts across all zones</p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {[
            { label: 'Active Cameras', value: '6', color: 'from-cyan-500 to-blue-500' },
            { label: 'Critical Alerts', value: '2', color: 'from-red-500 to-orange-500' },
            { label: 'Zones Monitored', value: '5', color: 'from-purple-500 to-pink-500' },
            { label: 'System Health', value: '99%', color: 'from-green-500 to-emerald-500' },
          ].map((stat, i) => (
            <div key={i} className="group relative bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-700/50 rounded-lg p-4 backdrop-blur-sm hover:border-slate-600/50 transition-all">
              <p className="text-xs text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className={`text-2xl font-bold mt-2 text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Cameras Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Camera className="w-5 h-5 text-cyan-400" />
            <h2 className="text-2xl font-bold text-cyan-400">Active Cameras</h2>
            <div className="ml-auto text-xs text-slate-400">6 Online</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cameras.map((camera) => (
              <CameraCard key={camera.id} {...camera} />
            ))}
          </div>
        </div>

        {/* Alerts Section */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Bell className="w-5 h-5 text-red-400" />
            <h2 className="text-2xl font-bold text-red-400">Recent Alerts</h2>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs text-red-400 font-semibold">LIVE</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alerts.map((alert) => (
              <AlertCard key={alert.id} {...alert} />
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-16 pt-8 border-t border-slate-700/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Last updated: Just now</p>
          <p>Next refresh: in 30 seconds</p>
          <p className="text-cyan-400 font-semibold">System Status: All Green</p>
        </div>
      </div>
    </main>
  )
}
