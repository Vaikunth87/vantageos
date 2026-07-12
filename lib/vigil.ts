// Typed client for Vigil FastAPI backend

const BASE = process.env.VIGIL_URL ?? 'http://localhost:8080'

async function vigilFetch<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
  })
  if (!res.ok) throw new Error(`Vigil ${path} → ${res.status}`)
  return res.json() as Promise<T>
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface VigilCamera {
  id: string
  name: string
  status: 'active' | 'inactive' | 'error'
  fps: number
  resolution: string
  people_count: number
}

export interface VigilAlert {
  id: string
  camera_id: string
  type: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  message: string
  timestamp: string
  clip_url?: string
  thumbnail_url?: string
}

export interface VigilSearchResult {
  camera_id: string
  timestamp: string
  score: number
  description: string
  thumbnail_url: string
  clip_url: string
}

export interface GlobalPerson {
  gpid: string
  first_seen: string
  last_seen: string
  cameras: {
    camera_id: string
    camera_name: string
    first_seen: string
    last_seen: string
    face_crop_url: string
  }[]
}

export interface PersonJourney {
  gpid: string
  events: {
    camera_id: string
    camera_name: string
    timestamp: string
    event_type: 'entry' | 'exit'
    face_crop_url?: string
  }[]
}

export interface ZoneEvent {
  zone_id: string
  zone_name: string
  camera_id: string
  event_type: 'entry' | 'exit'
  timestamp: string
  track_id: string
  person_count: number
  faces?: { track_id: string; face_crop_url: string }[]
}

export interface CrowdDensity {
  camera_id: string
  grid: number[][]  // 10x10 normalised occupancy grid [0..1]
  timestamp: string
}

export interface PeopleCountSeries {
  timestamps: string[]
  counts: number[]
}

// ─── Health ───────────────────────────────────────────────────────────────────

export function getHealth() {
  return vigilFetch<{
    status: string
    cameras_active: number
    cameras_total: number
    uptime_seconds: number
  }>('/health')
}

// ─── Cameras ──────────────────────────────────────────────────────────────────

export function getCameras() {
  return vigilFetch<VigilCamera[]>('/cameras')
}

export function getCamera(id: string) {
  return vigilFetch<VigilCamera>(`/cameras/${id}`)
}

// WebSocket URL for live frames — call from client component
export function cameraWsUrl(cameraId: string) {
  const wsBase = BASE.replace(/^http/, 'ws')
  return `${wsBase}/ws/${cameraId}`
}

// ─── Alerts ───────────────────────────────────────────────────────────────────

export function getAlerts(params?: { camera_id?: string; limit?: number }) {
  const qs = new URLSearchParams()
  if (params?.camera_id) qs.set('camera_id', params.camera_id)
  if (params?.limit) qs.set('limit', String(params.limit))
  return vigilFetch<VigilAlert[]>(`/alerts?${qs}`)
}

// ─── Search ───────────────────────────────────────────────────────────────────

export function semanticSearch(query: string, minScore = 0.45) {
  return vigilFetch<VigilSearchResult[]>(
    `/search?q=${encodeURIComponent(query)}&min_score=${minScore}`
  )
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export function getPeopleCount() {
  return vigilFetch<{ count: number; timestamp: string }>('/analytics/people/count')
}

export function getPeopleCountSeries(hours = 24) {
  return vigilFetch<PeopleCountSeries>(`/analytics/people/series?hours=${hours}`)
}

export function getCrowdDensity(cameraId?: string) {
  const qs = cameraId ? `?camera_id=${cameraId}` : ''
  return vigilFetch<CrowdDensity[]>(`/analytics/crowd_density${qs}`)
}

// ─── Zones (lift tracking) ────────────────────────────────────────────────────

export function getZoneEvents(cameraId: string, params?: { hours?: number }) {
  const qs = new URLSearchParams()
  qs.set('camera_id', cameraId)
  if (params?.hours) qs.set('hours', String(params.hours))
  return vigilFetch<ZoneEvent[]>(`/zones/events?${qs}`)
}

// ─── Cross-camera Person Re-ID ────────────────────────────────────────────────

export function getGlobalPersons() {
  return vigilFetch<GlobalPerson[]>('/persons/global')
}

export function getPersonJourney(gpid: string) {
  return vigilFetch<PersonJourney>(`/persons/global/${gpid}/journey`)
}

// ─── Upload ───────────────────────────────────────────────────────────────────

export function uploadVideo(file: File, cameraId: string) {
  const form = new FormData()
  form.append('file', file)
  form.append('camera_id', cameraId)
  return vigilFetch<{ job_id: string; camera_id: string; status: string }>(
    '/upload',
    { method: 'POST', body: form, headers: {} }
  )
}
