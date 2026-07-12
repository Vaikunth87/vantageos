// Proxy all Vigil API requests to the Vigil backend
// Allows client components to call /api/vigil/* without CORS issues

import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

const VIGIL_URL = process.env.VIGIL_URL ?? 'http://localhost:8080'

export async function GET(req: NextRequest, { params }: { params: Promise<{ proxy: string[] }> }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { proxy } = await params
  const path = '/' + proxy.join('/')
  const search = req.nextUrl.search

  try {
    const res = await fetch(`${VIGIL_URL}${path}${search}`, {
      headers: { 'Content-Type': 'application/json' },
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: 'Vigil unreachable', mock: true }, { status: 503 })
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ proxy: string[] }> }) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { proxy } = await params
  const path = '/' + proxy.join('/')
  const body = await req.text()

  try {
    const res = await fetch(`${VIGIL_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': req.headers.get('content-type') ?? 'application/json' },
      body,
    })
    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch {
    return NextResponse.json({ error: 'Vigil unreachable' }, { status: 503 })
  }
}
