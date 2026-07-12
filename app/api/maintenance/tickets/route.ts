import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { tickets, ticketTimeline } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'
import { auth } from '@/auth'

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  // Always scope to the authenticated user's site — never trust client-supplied siteId
  const siteId = session.user.siteId
  const status = req.nextUrl.searchParams.get('status')

  let query = db.select().from(tickets).where(eq(tickets.siteId, siteId)).$dynamic()
  if (status) query = query.where(eq(tickets.status, status as typeof tickets.status.dataType))

  const rows = await query.orderBy(desc(tickets.raisedAt))
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const id = `INC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`

  const [ticket] = await db.insert(tickets).values({
    id,
    siteId: session.user.siteId,  // always from session, never from body
    assetId: body.assetId,
    assetName: body.assetName,
    assetType: body.assetType,
    source: body.source ?? 'manual',
    sourceSystem: body.sourceSystem,
    raisedAt: new Date(),
    raisedBy: session.user.id,
    severity: body.severity ?? 'medium',
    description: body.description,
    status: 'open',
    createdAt: new Date(),
  }).returning()

  await db.insert(ticketTimeline).values({
    id: `tl-${Date.now()}`,
    ticketId: id,
    timestamp: new Date(),
    type: 'manual',
    actor: session.user.name ?? session.user.email ?? 'User',
    content: `Ticket created: ${body.description}`,
  })

  return NextResponse.json(ticket, { status: 201 })
}

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { id, ...rawUpdates } = body

  if (!id) return NextResponse.json({ error: 'Missing ticket id' }, { status: 400 })

  // Verify ticket exists and belongs to the user's site
  const [existing] = await db.select().from(tickets).where(eq(tickets.id, id))
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  if (existing.siteId !== session.user.siteId) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  // Allowlist: only mutable operational fields — never id, siteId, raisedAt, raisedBy, etc.
  const allowed = (({ status, severity, assignedTo, vendorId, actionNotes, eta }) =>
    Object.fromEntries(
      Object.entries({ status, severity, assignedTo, vendorId, actionNotes, eta })
        .filter(([, v]) => v !== undefined)
    )
  )(rawUpdates)

  // Auto-set resolvedAt server-side
  if (allowed.status === 'resolved') {
    Object.assign(allowed, { resolvedAt: new Date() })
  }

  await db.update(tickets).set(allowed).where(eq(tickets.id, id))

  if (rawUpdates.actionNotes) {
    await db.insert(ticketTimeline).values({
      id: `tl-${Date.now()}`,
      ticketId: id,
      timestamp: new Date(),
      type: 'manual',
      actor: session.user.name ?? session.user.email ?? 'User',
      content: rawUpdates.actionNotes,
    })
  }

  const [updated] = await db.select().from(tickets).where(eq(tickets.id, id))
  return NextResponse.json(updated)
}
