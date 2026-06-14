export type RealtimeAnalyticsData = {
  crowdCount: number
  densityLevel: string
  detectionAccuracy: number
  systemStatus: string
  lastUpdated: string
}

type AnalyticsPayload = Record<string, unknown>

const DEFAULT_FLASK_BASE_URL = 'http://localhost:5000'
const ANALYTICS_PATHS = ['/api/analytics', '/analytics', '/metrics', '/status']

const FALLBACK_DATA: RealtimeAnalyticsData = {
  crowdCount: 0,
  densityLevel: 'Unknown',
  detectionAccuracy: 0,
  systemStatus: 'Offline',
  lastUpdated: '',
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/[^0-9.-]/g, ''))
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

function toTitleCase(value: string) {
  return value
    .toLowerCase()
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function normalizeDensity(value: unknown, crowdCount: number): string {
  if (typeof value === 'string' && value.trim()) return toTitleCase(value.trim())
  const numeric = toNumber(value)
  if (numeric !== null) {
    if (numeric < 0.34) return 'Low'
    if (numeric < 0.67) return 'Moderate'
    return 'High'
  }

  if (crowdCount >= 180) return 'High'
  if (crowdCount >= 90) return 'Moderate'
  return 'Low'
}

function normalizeStatus(value: unknown): string {
  if (typeof value === 'string' && value.trim()) return toTitleCase(value.trim())
  if (typeof value === 'boolean') return value ? 'Online' : 'Offline'
  return 'Online'
}

function extractField(payload: AnalyticsPayload, keys: string[]) {
  for (const key of keys) {
    if (key in payload) return payload[key]
  }
  return undefined
}

export function normalizeAnalyticsPayload(payload: unknown): RealtimeAnalyticsData {
  const source = (payload ?? {}) as AnalyticsPayload
  const crowdCount = toNumber(
    extractField(source, [
      'crowdCount',
      'currentCrowdCount',
      'current_crowd_count',
      'peopleCount',
      'people_count',
      'count',
      'crowd',
      'occupancy',
    ]),
  ) ?? FALLBACK_DATA.crowdCount

  const detectionAccuracy =
    toNumber(
      extractField(source, [
        'detectionAccuracy',
        'detection_accuracy',
        'accuracy',
        'accuracyRate',
        'accuracy_rate',
      ]),
    ) ?? FALLBACK_DATA.detectionAccuracy

  const densityLevel = normalizeDensity(
    extractField(source, [
      'densityLevel',
      'density_level',
      'crowdDensityLevel',
      'crowd_density_level',
      'density',
    ]),
    crowdCount,
  )

  const systemStatus = normalizeStatus(
    extractField(source, ['systemStatus', 'system_status', 'status', 'health']),
  )

  const lastUpdatedRaw = extractField(source, ['lastUpdated', 'last_updated', 'updatedAt', 'updated_at'])
  const lastUpdated = typeof lastUpdatedRaw === 'string' ? lastUpdatedRaw : new Date().toISOString()

  return {
    crowdCount,
    densityLevel,
    detectionAccuracy,
    systemStatus,
    lastUpdated,
  }
}

export function getAnalyticsUrls(baseUrl = DEFAULT_FLASK_BASE_URL) {
  const normalizedBase = baseUrl.replace(/\/$/, '')
  return ANALYTICS_PATHS.map((path) => `${normalizedBase}${path}`)
}

export async function fetchRealtimeAnalytics(signal?: AbortSignal): Promise<RealtimeAnalyticsData> {
  const baseUrl = process.env.NEXT_PUBLIC_FLASK_BASE_URL || DEFAULT_FLASK_BASE_URL
  const urls = getAnalyticsUrls(baseUrl)

  let lastError: unknown = null

  for (const url of urls) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        signal,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        lastError = new Error(`Request to ${url} failed with status ${response.status}`)
        continue
      }

      const payload = (await response.json()) as unknown
      return normalizeAnalyticsPayload(payload)
    } catch (error) {
      lastError = error
    }
  }

  if (lastError instanceof Error) {
    throw lastError
  }

  throw new Error('Unable to fetch real-time analytics')
}

