'use client'

import { useEffect, useState } from 'react'

interface StatCardProps {
  label: string
  value: number | string
  suffix?: string
  icon?: React.ReactNode
  delay?: number
}

export const StatCard = ({ label, value, suffix = '', icon, delay = 0 }: StatCardProps) => {
  const [displayValue, setDisplayValue] = useState<number | string>(typeof value === 'number' ? 0 : value)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (typeof value !== 'number') {
      setDisplayValue(value)
      setIsUpdating(true)
      const timer = window.setTimeout(() => setIsUpdating(false), 300)
      return () => window.clearTimeout(timer)
    }

    let frame = 0
    const startValue = typeof displayValue === 'number' ? displayValue : 0
    const duration = 700

    const timer = window.setTimeout(() => {
      const startTime = Date.now()
      setIsUpdating(true)

      const animate = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        const nextValue = Math.round(startValue + (value - startValue) * progress)
        setDisplayValue(nextValue)

        if (progress < 1) {
          frame = requestAnimationFrame(animate)
        } else {
          setIsUpdating(false)
        }
      }

      animate()
    }, delay)

    return () => {
      window.clearTimeout(timer)
      window.cancelAnimationFrame(frame)
    }
  }, [value, delay])

  const numericDisplay = typeof displayValue === 'number' ? displayValue : null
  const progress =
    typeof value === 'number' && value > 0 && numericDisplay !== null
      ? Math.max(0, Math.min((numericDisplay / value) * 100, 100))
      : 0

  return (
    <div
      className={`dashboard-card p-6 flex flex-col gap-3 transition-all duration-300 ${
        isUpdating ? 'border-cyan-400/40 shadow-[0_0_30px_rgba(34,211,238,0.14)]' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="stat-label">{label}</p>
        {icon && <div className="text-cyan-400/60">{icon}</div>}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="counter-text">
          {typeof displayValue === 'number' ? displayValue.toLocaleString() : displayValue}
        </span>
        {suffix && <span className="text-sm text-cyan-400/70">{suffix}</span>}
      </div>
      <div className="w-full h-1 bg-slate-900/50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
