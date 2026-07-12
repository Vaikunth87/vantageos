'use client'

import { useState } from 'react'
import { Bell, AlertTriangle, AlertCircle, Info, CheckCircle, Wrench } from 'lucide-react'
import { cn } from '@/lib/cn'

interface Alert {
  id: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  source: string
  asset: string
  message: string
  time: string
  source_type: 'auto' | 'manual'
  acknowledged: boolean
  ticketId?: string
}

const MOCK_ALERTS: Alert[] = [
  { id: 'a1', severity: 'critical', source: 'IoT',     asset: 'PWR-Lift1',      message: 'Low voltage 18V on Lift 1 power monitor — below 20V threshold', time: '2m ago', source_type: 'auto', acknowledged: false, ticketId: 'INC-2026-0044' },
  { id: 'a2', severity: 'high',     source: 'Network',  asset: 'AP-F4-01',       message: 'Access Point Floor 4 South offline — 47 minutes, no clients connected', time: '47m ago', source_type: 'auto', acknowledged: false },
  { id: 'a3', severity: 'medium',   source: 'IoT',     asset: 'CO2-F3-01',      message: 'CO₂ 734 ppm on Floor 3 — approaching 800 ppm warning threshold', time: '1h ago', source_type: 'auto', acknowledged: true },
  { id: 'a4', severity: 'high',     source: 'CCTV',    asset: 'CAM-08',         message: 'Camera offline 7+ hours: CAM-08 Stairwell B Floor 3', time: '7h ago', source_type: 'auto', acknowledged: false, ticketId: 'INC-2026-0043' },
  { id: 'a5', severity: 'medium',   source: 'Access',  asset: 'CR-SERVER',      message: '2 denied badge access attempts on Server Room reader', time: '3h ago', source_type: 'auto', acknowledged: true },
  { id: 'a6', severity: 'low',      source: 'Vigil',   asset: 'CAM-02 Lift Lobby', message: 'Loitering detected: person stationary >8 minutes in lift lobby', time: '4h ago', source_type: 'auto', acknowledged: true },
]

const severityConfig = {
  critical: { icon: AlertCircle, dot: 'bg-[var(--status-fault)]', badge: 'bg-[var(--status-fault)]/10 text-[var(--status-fault)]', label: 'CRITICAL' },
  high:     { icon: AlertTriangle, dot: 'bg-[var(--status-warn)]', badge: 'bg-[var(--status-warn)]/10 text-[var(--status-warn)]', label: 'HIGH' },
  medium:   { icon: Info, dot: 'bg-[var(--accent)]', badge: 'bg-[var(--accent)]/10 text-[var(--accent)]', label: 'MEDIUM' },
  low:      { icon: Bell, dot: 'bg-[var(--text-secondary)]', badge: 'bg-[var(--bg-raised)] text-[var(--text-secondary)]', label: 'LOW' },
}

const COUNTS = {
  critical: MOCK_ALERTS.filter(a => a.severity === 'critical').length,
  high: MOCK_ALERTS.filter(a => a.severity === 'high').length,
  medium: MOCK_ALERTS.filter(a => a.severity === 'medium').length,
}

export default function AlertsPage() {
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all' ? MOCK_ALERTS : MOCK_ALERTS.filter(a => a.severity === filter)

  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Alerts</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · All systems</p>
        </div>
        <button className="px-3 py-2 rounded-lg border border-[var(--border)] text-sm hover:bg-[var(--bg-raised)] transition-colors">
          Configure Routing →
        </button>
      </div>

      {/* Severity summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { key: 'critical', label: 'Critical', count: COUNTS.critical, color: 'text-[var(--status-fault)]' },
          { key: 'high',     label: 'High',     count: COUNTS.high,     color: 'text-[var(--status-warn)]' },
          { key: 'medium',   label: 'Medium',   count: COUNTS.medium,   color: 'text-[var(--accent)]' },
        ].map(s => (
          <button
            key={s.key}
            onClick={() => setFilter(filter === s.key ? 'all' : s.key)}
            className={cn(
              'p-4 rounded-xl border bg-[var(--bg-surface)] text-left transition-all',
              filter === s.key ? 'border-[var(--accent)]/60' : 'border-[var(--border)] hover:border-[var(--border)]/80'
            )}
          >
            <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-1">{s.label}</p>
            <p className={cn('text-2xl font-bold', s.color)}>{s.count}</p>
          </button>
        ))}
      </div>

      {/* Alert feed */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <div className="flex items-center gap-3">
            <p className="text-sm font-semibold">Alert Feed</p>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[var(--status-online)] animate-pulse" />
              <span className="text-xs text-[var(--text-secondary)]">Live</span>
            </div>
          </div>
          <div className="flex gap-2">
            {['all','critical','high','medium','low'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn('text-xs px-2.5 py-1 rounded-md capitalize transition-colors',
                  filter === f ? 'bg-[var(--accent)] text-[var(--bg-base)] font-semibold' : 'bg-[var(--bg-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {filtered.map(alert => {
            const cfg = severityConfig[alert.severity]
            return (
              <div key={alert.id} className={cn('flex items-start gap-4 px-4 py-4 hover:bg-[var(--bg-raised)] transition-colors', alert.acknowledged && 'opacity-60')}>
                <div className={cn('mt-1 w-2.5 h-2.5 rounded-full shrink-0', cfg.dot)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={cn('text-[10px] px-2 py-0.5 rounded font-bold', cfg.badge)}>{cfg.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-raised)] text-[var(--text-secondary)]">{alert.source}</span>
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{alert.asset}</span>
                    {alert.source_type === 'auto' && <span className="text-[9px] px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--text-secondary)]">AUTO</span>}
                    {alert.acknowledged && <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--status-online)]/10 text-[var(--status-online)]">ACK</span>}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{alert.message}</p>
                  {alert.ticketId && (
                    <p className="text-xs text-[var(--accent)] mt-1">↗ {alert.ticketId}</p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-[var(--text-secondary)] shrink-0">{alert.time}</span>
                  {!alert.acknowledged && (
                    <div className="flex gap-1.5">
                      <button className="text-[10px] px-2 py-0.5 rounded border border-[var(--border)] hover:bg-[var(--bg-raised)] transition-colors">Ack</button>
                      {!alert.ticketId && (
                        <button className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors flex items-center gap-1">
                          <Wrench className="w-2.5 h-2.5" /> Ticket
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
