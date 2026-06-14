'use client'

import { useEffect, useState } from 'react'
import { fetchRealtimeAnalytics, type RealtimeAnalyticsData } from '@/lib/realtime-analytics'

type RealtimeAnalyticsState = {
  data: RealtimeAnalyticsData | null
  isLoading: boolean
  error: string | null
  lastUpdatedLabel: string
  updateTick: number
}

const POLL_INTERVAL_MS = 1000

export function useRealtimeAnalytics(): RealtimeAnalyticsState {
  const [data, setData] = useState<RealtimeAnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState('Waiting for data')
  const [updateTick, setUpdateTick] = useState(0)

  useEffect(() => {
    let isMounted = true
    let timer: ReturnType<typeof setInterval> | null = null
    let controller: AbortController | null = null

    const load = async () => {
      controller?.abort()
      controller = new AbortController()

      try {
        const nextData = await fetchRealtimeAnalytics(controller.signal)
        if (!isMounted) return
        setData(nextData)
        setError(null)
        setUpdateTick((tick) => tick + 1)
        setLastUpdatedLabel(`Updated ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`)
      } catch (err) {
        if (!isMounted || (err instanceof DOMException && err.name === 'AbortError')) return
        setError(err instanceof Error ? err.message : 'Failed to fetch analytics')
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    load()
    timer = setInterval(load, POLL_INTERVAL_MS)

    return () => {
      isMounted = false
      controller?.abort()
      if (timer) clearInterval(timer)
    }
  }, [])

  return { data, isLoading, error, lastUpdatedLabel, updateTick }
}
