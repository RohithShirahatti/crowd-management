'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full w-fit">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-xs font-medium text-gray-300">Live Monitoring Active</span>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4">
                <span className="gradient-text">AI Crowd</span>
                <br />
                <span className="gradient-text">Monitoring</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                Real-Time Crowd Analysis and Safety Intelligence
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard" className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300 glow text-center">
                View Dashboard
              </Link>
              <Link href="/analytics" className="px-8 py-4 glass text-white rounded-lg font-semibold border border-white/20 hover:border-white/40 transition-all duration-300 text-center">
                View Analytics
              </Link>
            </div>
          </div>

          {/* Right Visual - Tech visualization */}
          <div className="relative h-96 hidden md:flex items-center justify-center">
            {/* Animated circles with glow */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Outer rotating ring */}
              <div className="absolute w-64 h-64 rounded-full border border-indigo-500/30 animate-spin" style={{ animationDuration: '20s' }}></div>
              
              {/* Middle ring */}
              <div className="absolute w-48 h-48 rounded-full border border-purple-500/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>

              {/* Center glow orb */}
              <div className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 glow-lg blur-2xl animate-glow-pulse"></div>

              {/* Floating nodes */}
              <div className="absolute w-32 h-32">
                {Array.from({ length: 8 }).map((_, i) => {
                  const angle = (i * 45 * Math.PI) / 180
                  const x = 80 * Math.cos(angle)
                  const y = 80 * Math.sin(angle)
                  return (
                    <div
                      key={i}
                      className="absolute w-3 h-3 rounded-full bg-blue-400 glow"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        animation: 'float 4s ease-in-out infinite',
                        animationDelay: `${i * 0.2}s`,
                      }}
                    ></div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
