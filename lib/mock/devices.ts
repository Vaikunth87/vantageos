// Mock IoT, networking, and access control device data
// Updated every 30s with realistic drift in the browser via useMockDevices()

export type DeviceStatus = 'online' | 'offline' | 'warning' | 'fault'
export type DeviceCategory = 'iot' | 'networking' | 'access_control'

export interface IoTDevice {
  id: string
  name: string
  type: 'temperature' | 'humidity' | 'co2' | 'power' | 'water' | 'lux'
  floor: string
  zone: string
  value: number
  unit: string
  threshold: { warn: number; critical: number }
  status: DeviceStatus
  lastUpdated: string
}

export interface NetworkDevice {
  id: string
  name: string
  type: 'switch' | 'ap' | 'firewall' | 'ups'
  floor: string
  ipAddress: string
  uptimePct: number
  latencyMs: number | null
  status: DeviceStatus
  lastSeen: string
}

export interface AccessDevice {
  id: string
  name: string
  floor: string
  zone: string
  type: 'card_reader' | 'turnstile'
  status: DeviceStatus
  recentEvents: AccessEvent[]
}

export interface AccessEvent {
  id: string
  deviceId: string
  timestamp: string
  personName: string | null
  badgeId: string
  result: 'granted' | 'denied'
  reason?: string
}

// ─── Helpers (must be defined before exported constants) ─────────────────────

function now() { return new Date().toISOString() }

function minusMinutes(m: number) {
  return new Date(Date.now() - m * 60 * 1000).toISOString()
}

const NAMES = ['Rajesh Kumar', 'Priya Nair', 'Arjun Singh', 'Deepak Sharma', 'Meena Iyer', 'Suresh Patel', null]

function mockAccessEvents(deviceId: string, deniedCount = 0): AccessEvent[] {
  const events: AccessEvent[] = []
  for (let i = 0; i < 8; i++) {
    const isDenied = i < deniedCount
    events.push({
      id: `${deviceId}-evt-${i}`,
      deviceId,
      timestamp: minusMinutes(i * 7 + Math.random() * 5),
      personName: isDenied ? null : NAMES[i % NAMES.length],
      badgeId: `CBRE-${String(1000 + i * 37).padStart(4, '0')}`,
      result: isDenied ? 'denied' : 'granted',
      reason: isDenied ? 'Invalid badge / access revoked' : undefined,
    })
  }
  return events
}

// ─── Static base config (values drift in useMockDevices) ─────────────────────

export const IOT_DEVICES: IoTDevice[] = [
  { id: 'TEMP-F1-01', name: 'Lobby Temp/Humidity', type: 'temperature', floor: 'G', zone: 'Lobby', value: 23.4, unit: '°C', threshold: { warn: 27, critical: 32 }, status: 'online', lastUpdated: now() },
  { id: 'TEMP-F2-01', name: 'Floor 2 Temp',        type: 'temperature', floor: '2', zone: 'Open Office', value: 24.1, unit: '°C', threshold: { warn: 27, critical: 32 }, status: 'online', lastUpdated: now() },
  { id: 'TEMP-F3-01', name: 'Floor 3 Temp',        type: 'temperature', floor: '3', zone: 'Conference', value: 22.8, unit: '°C', threshold: { warn: 27, critical: 32 }, status: 'online', lastUpdated: now() },
  { id: 'CO2-F2-01',  name: 'Floor 2 CO₂',         type: 'co2',         floor: '2', zone: 'Open Office', value: 612, unit: 'ppm', threshold: { warn: 800, critical: 1200 }, status: 'online', lastUpdated: now() },
  { id: 'CO2-F3-01',  name: 'Floor 3 CO₂',         type: 'co2',         floor: '3', zone: 'Meeting Rooms', value: 734, unit: 'ppm', threshold: { warn: 800, critical: 1200 }, status: 'warning', lastUpdated: now() },
  // PWR-Lift1 intentionally low to demo alert → ticket flow
  { id: 'PWR-Lift1',  name: 'Lift 1 Power Monitor', type: 'power', floor: 'G', zone: 'Lift Lobby', value: 18, unit: 'V', threshold: { warn: 20, critical: 18 }, status: 'fault', lastUpdated: now() },
  { id: 'PWR-Lift2',  name: 'Lift 2 Power Monitor', type: 'power', floor: 'G', zone: 'Lift Lobby', value: 24.1, unit: 'V', threshold: { warn: 20, critical: 18 }, status: 'online', lastUpdated: now() },
  { id: 'LUX-F1-01',  name: 'Lobby Lighting',       type: 'lux',   floor: 'G', zone: 'Lobby', value: 420, unit: 'lux', threshold: { warn: 200, critical: 100 }, status: 'online', lastUpdated: now() },
  { id: 'WAT-ROOF',   name: 'Rooftop Water Flow',   type: 'water', floor: 'R', zone: 'Mechanical', value: 2.1, unit: 'L/min', threshold: { warn: 5, critical: 10 }, status: 'online', lastUpdated: now() },
]

export const NETWORK_DEVICES: NetworkDevice[] = [
  { id: 'SW-CORE-01',  name: 'Core Switch',      type: 'switch',   floor: 'B1', ipAddress: '10.0.0.1',  uptimePct: 99.97, latencyMs: 1,    status: 'online', lastSeen: now() },
  { id: 'SW-F1-01',    name: 'Floor 1 Switch',   type: 'switch',   floor: 'G',  ipAddress: '10.0.1.1',  uptimePct: 99.91, latencyMs: 2,    status: 'online', lastSeen: now() },
  { id: 'SW-F2-01',    name: 'Floor 2 Switch',   type: 'switch',   floor: '2',  ipAddress: '10.0.2.1',  uptimePct: 99.88, latencyMs: 3,    status: 'online', lastSeen: now() },
  { id: 'AP-F1-01',    name: 'AP Lobby',          type: 'ap',       floor: 'G',  ipAddress: '10.0.1.10', uptimePct: 98.20, latencyMs: 8,    status: 'online', lastSeen: now() },
  { id: 'AP-F2-01',    name: 'AP Floor 2 North',  type: 'ap',       floor: '2',  ipAddress: '10.0.2.10', uptimePct: 99.10, latencyMs: 12,   status: 'online', lastSeen: now() },
  // AP-F4-01 intentionally offline for demo
  { id: 'AP-F4-01',    name: 'AP Floor 4 South',  type: 'ap',       floor: '4',  ipAddress: '10.0.4.11', uptimePct: 71.30, latencyMs: null, status: 'offline', lastSeen: minusMinutes(47) },
  { id: 'FW-01',       name: 'Perimeter Firewall', type: 'firewall', floor: 'B1', ipAddress: '10.0.0.2',  uptimePct: 100,   latencyMs: 0,    status: 'online', lastSeen: now() },
  { id: 'UPS-MAIN',    name: 'Main UPS',           type: 'ups',      floor: 'B1', ipAddress: '10.0.0.5',  uptimePct: 100,   latencyMs: 1,    status: 'online', lastSeen: now() },
]

export const ACCESS_DEVICES: AccessDevice[] = [
  { id: 'CR-MAIN-01', name: 'Main Entrance Reader',   floor: 'G', zone: 'Main Lobby',    type: 'card_reader', status: 'online', recentEvents: mockAccessEvents('CR-MAIN-01') },
  { id: 'CR-LIFT-01', name: 'Lift Lobby Reader',      floor: 'G', zone: 'Lift Lobby',    type: 'card_reader', status: 'online', recentEvents: mockAccessEvents('CR-LIFT-01') },
  { id: 'CR-F2-01',   name: 'Floor 2 Entrance',       floor: '2', zone: 'Floor 2',       type: 'card_reader', status: 'online', recentEvents: mockAccessEvents('CR-F2-01', 1) },
  { id: 'CR-SERVER',  name: 'Server Room Access',     floor: 'B1', zone: 'Server Room',   type: 'card_reader', status: 'online', recentEvents: mockAccessEvents('CR-SERVER', 2) },
  { id: 'TRN-MAIN',   name: 'Main Turnstile',         floor: 'G', zone: 'Security Gate', type: 'turnstile',  status: 'online', recentEvents: mockAccessEvents('TRN-MAIN') },
]

// ─── Live drift (use in client components) ────────────────────────────────────

export function driftIoT(devices: IoTDevice[]): IoTDevice[] {
  return devices.map(d => {
    if (d.id === 'PWR-Lift1') return d // keep fault for demo
    const drift = (Math.random() - 0.5) * 0.4
    const value = parseFloat((d.value + drift).toFixed(1))
    const status: DeviceStatus =
      value >= d.threshold.critical ? 'fault' :
      value >= d.threshold.warn ? 'warning' : 'online'
    return { ...d, value, status, lastUpdated: new Date().toISOString() }
  })
}
