'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Statistics from '@/components/statistics'
import Features from '@/components/features'
import AnimatedBackground from '@/components/animated-background'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Statistics />
        <Features />
      </div>
    </main>
  )
}
