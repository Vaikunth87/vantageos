'use client'

import { cn } from '@/lib/cn'
import { Clock, AlertTriangle, CheckCircle, Circle } from 'lucide-react'

interface Ticket {
  id: string
  assetName: string
  assetType: string
  severity: string
  status: string
  description: string
  raisedAt: string
  slaDeadline?: string
  vendorId?: string
}

const COLUMNS = [
  { id: 'open',          label: 'Open',           color: 'text-[var(--status-fault)]' },
  { id: 'assigned',      label: 'Assigned',       color: 'text-[var(--status-warn)]' },
  { id: 'in_progress',   label: 'In Progress',    color: 'text-[var(--accent)]' },
  { id: 'pending_parts', label: 'Pending Parts',  color: 'text-[var(--text-secondary)]' },
  { id: 'resolved',      label: 'Resolved',       color: 'text-[var(--status-online)]' },
]

const severityDot: Record<string, string> = {
  critical: 'bg-[var(--status-fault)]',
  high:     'bg-[var(--status-warn)]',
  medium:   'bg-[var(--accent)]',
  low:      'bg-[var(--text-secondary)]',
}

function SLAClock({ deadline }: { deadline?: string }) {
  if (!deadline) return null
  const ms = new Date(deadline).getTime() - Date.now()
  const hours = Math.floor(ms / 3600000)
  const color = ms < 0 ? 'text-[var(--status-fault)]' : ms < 7200000 ? 'text-[var(--status-warn)]' : 'text-[var(--status-online)]'
  return (
    <div className={cn('flex items-center gap-1 text-[10px]', color)}>
      <Clock className="w-3 h-3" />
      {ms < 0 ? `${Math.abs(hours)}h overdue` : `${hours}h remaining`}
    </div>
  )
}

// Demo data
const DEMO_TICKETS: Ticket[] = [
  { id: 'INC-2026-0044', assetName: 'Lift 1', assetType: 'lift', severity: 'critical', status: 'in_progress', description: 'Power monitor 18V — below threshold. OTIS technician on site.', raisedAt: new Date(Date.now() - 7200000).toISOString(), slaDeadline: new Date(Date.now() + 7200000).toISOString() },
  { id: 'INC-2026-0043', assetName: 'CAM-08 Stairwell B', assetType: 'cctv', severity: 'high', status: 'assigned', description: 'Camera offline 7+ hours. Halonix technician dispatched.', raisedAt: new Date(Date.now() - 25200000).toISOString(), slaDeadline: new Date(Date.now() - 18000000).toISOString() },
  { id: 'INC-2026-0041', assetName: 'AP-F4-01', assetType: 'networking', severity: 'medium', status: 'open', description: 'Access point Floor 4 south offline. No client connections.', raisedAt: new Date(Date.now() - 2820000).toISOString() },
  { id: 'INC-2026-0040', assetName: 'CO2-F3-01', assetType: 'iot', severity: 'medium', status: 'open', description: 'CO₂ sensor Floor 3 reading 734 ppm. Rising trend observed.', raisedAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 'INC-2026-0038', assetName: 'HVAC-F2-01', assetType: 'hvac', severity: 'low', status: 'pending_parts', description: 'Fan coil unit noise. Awaiting replacement bearing from Carrier.', raisedAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'INC-2026-0042', assetName: 'Lift 1', assetType: 'lift', severity: 'medium', status: 'resolved', description: 'Door sensor intermittent. Resolved by OTIS team.', raisedAt: new Date(Date.now() - 259200000).toISOString() },
]

function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <div className="p-3 rounded-lg bg-[var(--bg-base)] border border-[var(--border)] cursor-pointer hover:border-[var(--accent)]/30 transition-colors">
      <div className="flex items-start gap-2 mb-2">
        <div className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', severityDot[ticket.severity])} />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{ticket.assetName}</p>
          <p className="text-[10px] text-[var(--text-secondary)]">{ticket.id}</p>
        </div>
      </div>
      <p className="text-[11px] text-[var(--text-secondary)] leading-snug mb-2 line-clamp-2">{ticket.description}</p>
      <SLAClock deadline={ticket.slaDeadline} />
    </div>
  )
}

export function KanbanBoard() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {COLUMNS.map(col => {
        const colTickets = DEMO_TICKETS.filter(t => t.status === col.id)
        return (
          <div key={col.id} className="shrink-0 w-64">
            <div className="flex items-center gap-2 mb-3">
              <h3 className={cn('text-sm font-semibold', col.color)}>{col.label}</h3>
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-[var(--bg-raised)] text-[var(--text-secondary)]">{colTickets.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {colTickets.map(t => <TicketCard key={t.id} ticket={t} />)}
              {colTickets.length === 0 && (
                <div className="p-4 rounded-lg border border-dashed border-[var(--border)] text-center">
                  <p className="text-xs text-[var(--text-secondary)]">No tickets</p>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
