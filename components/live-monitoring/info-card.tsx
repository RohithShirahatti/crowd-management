'use client'

import { useEffect, useState } from 'react'

interface InfoCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  pulseKey?: number
}

export function InfoCard({ label, value, icon, pulseKey = 0 }: InfoCardProps) {
  const [displayValue, setDisplayValue] = useState<number | string>(typeof value === 'number' ? 0 : value)
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (typeof value !== 'number') {
      setDisplayValue(value)
      setIsUpdating(true)
      const timer = window.setTimeout(() => setIsUpdating(false), 250)
      return () => window.clearTimeout(timer)
    }

    let frame = 0
    const startValue = typeof displayValue === 'number' ? displayValue : 0
    const duration = 600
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

    return () => cancelAnimationFrame(frame)
  }, [value, pulseKey])

  return (
    <div
      className={`overlay-card transition-all duration-300 ${
        isUpdating ? 'border-cyan-400/40 shadow-[0_0_24px_rgba(34,211,238,0.12)]' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mb-1">
            {label}
          </p>
          <p className="text-2xl font-bold text-cyan-400">
            {typeof displayValue === 'number' ? displayValue.toLocaleString() : displayValue}
          </p>
        </div>
        {icon && (
          <div className="text-cyan-400/60">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}
