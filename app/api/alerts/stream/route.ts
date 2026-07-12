// Server-Sent Events endpoint: proxies Vigil WebSocket alerts to browser EventSource
import { NextRequest } from 'next/server'
import { auth } from '@/auth'

const VIGIL_URL = process.env.VIGIL_URL ?? 'http://localhost:8080'

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session) return new Response('Unauthorized', { status: 401 })

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      // Send heartbeat every 30s to keep connection alive
      const heartbeat = setInterval(() => {
        controller.enqueue(encoder.encode(': heartbeat\n\n'))
      }, 30000)

      // Connect to Vigil WebSocket for alerts
      const wsUrl = VIGIL_URL.replace(/^http/, 'ws') + '/ws/alerts'

      try {
        const ws = new (await import('ws')).default(wsUrl)

        req.signal.addEventListener('abort', () => {
          ws.close()
          clearInterval(heartbeat)
          controller.close()
        })

        ws.on('message', (data: Buffer) => {
          const event = `data: ${data.toString()}\n\n`
          controller.enqueue(encoder.encode(event))
        })

        ws.on('error', () => {
          // Vigil not running — send mock alerts for demo
          clearInterval(heartbeat)
          const mockAlerts = getMockAlerts()
          let i = 0
          const mock = setInterval(() => {
            if (i >= mockAlerts.length) { clearInterval(mock); return }
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(mockAlerts[i++])}\n\n`))
          }, 5000)
          req.signal.addEventListener('abort', () => clearInterval(mock))
        })

        ws.on('close', () => {
          clearInterval(heartbeat)
          controller.close()
        })
      } catch {
        clearInterval(heartbeat)
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}

function getMockAlerts() {
  return [
    { id: 'mock-1', type: 'voltage_anomaly', severity: 'critical', asset: 'PWR-Lift1', message: 'Low voltage 18V on Lift 1 power monitor', timestamp: new Date().toISOString() },
    { id: 'mock-2', type: 'camera_offline', severity: 'high', asset: 'CAM-08', message: 'Camera offline: CAM-08 Stairwell B', timestamp: new Date().toISOString() },
    { id: 'mock-3', type: 'co2_high', severity: 'medium', asset: 'CO2-F3-01', message: 'CO₂ at 734 ppm — approaching 800 ppm warning', timestamp: new Date().toISOString() },
  ]
}
