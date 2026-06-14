'use client'

import { useEffect, useState } from 'react'

interface StatCard {
  value: string
  label: string
  icon: string
}

const stats: StatCard[] = [
  { value: '98%', label: 'Accuracy', icon: '🎯' },
  { value: '12', label: 'Cameras Active', icon: '📹' },
  { value: '48', label: 'Alerts Generated', icon: '🚨' },
  { value: '1200+', label: 'People Tracked', icon: '👥' },
]

export default function Statistics() {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0))

  useEffect(() => {
    const targets = [98, 12, 48, 1200]
    const intervals = targets.map((target, idx) => {
      let current = 0
      return setInterval(() => {
        current += Math.ceil(target / 20)
        if (current >= target) {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[idx] = target
            return newCounts
          })
          clearInterval(intervals[idx])
        } else {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[idx] = current
            return newCounts
          })
        }
      }, 50)
    })

    return () => {
      intervals.forEach((interval) => clearInterval(interval))
    }
  }, [])

  return (
    <section id="analytics" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group glass-hover p-6 rounded-2xl border border-white/10 overflow-hidden relative"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

              {/* Content */}
              <div className="space-y-4">
                <div className="text-4xl">{stat.icon}</div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold gradient-text">
                    {stat.label === 'Accuracy' ? counts[0] : stat.label === 'Cameras Active' ? counts[1] : stat.label === 'Alerts Generated' ? counts[2] : counts[3]}
                    {stat.label === 'Accuracy' || stat.label === '1200+' ? (stat.label === 'Accuracy' ? '%' : '+') : ''}
                  </div>
                  <p className="text-sm text-gray-400 mt-2">{stat.label}</p>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-indigo-500/20 rounded-full blur-2xl group-hover:bg-indigo-500/30 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
