'use client'

import { BarChart3, Settings, Home, BarChart4, LogOut, Bell } from 'lucide-react'
import Link from 'next/link'

const navItems = [
  { icon: Home, label: 'Overview', href: '/dashboard' },
  { icon: BarChart4, label: 'Analytics', href: '/analytics' },
  { icon: Bell, label: 'Alerts', href: '/alerts-cameras' },
  { icon: BarChart3, label: 'Reports', href: '/reports' },
  { icon: Settings, label: 'Settings', href: '#' },
]

export const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-20 bg-slate-950/80 border-r border-slate-800/50 flex flex-col items-center py-8 gap-8 backdrop-blur-sm z-40">
      <Link href="/" className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-white text-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all">
        AC
      </Link>
      
      <nav className="flex flex-col gap-6 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all group relative"
            title={item.label}
          >
            <item.icon size={24} />
            <div className="absolute left-16 bg-slate-900 text-cyan-400 px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity">
              {item.label}
            </div>
          </Link>
        ))}
      </nav>

      <button className="w-12 h-12 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all group relative">
        <LogOut size={24} />
        <div className="absolute left-16 bg-slate-900 text-red-400 px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity">
          Logout
        </div>
      </button>
    </div>
  )
}
