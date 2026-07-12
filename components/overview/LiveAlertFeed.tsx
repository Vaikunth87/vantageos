'use client'

import { cn } from '@/lib/cn'
import Link from 'next/link'

const ALERTS = [
  { id: 'a1', severity: 'critical', source: 'IoT',    asset: 'PWR-Lift1',   message: 'Low voltage 18V',             time: '2m ago' },
  { id: 'a2', severity: 'high',     source: 'Network', asset: 'AP-F4-01',   message: 'Access Point offline',        time: '47m ago' },
  { id: 'a3', severity: 'medium',   source: 'IoT',    asset: 'CO2-F3-01',   message: 'CO₂ 734 ppm approaching limit', time: '1h ago' },
  { id: 'a4', severity: 'high',     source: 'CCTV',   asset: 'CAM-08',      message: 'Camera offline',              time: '2h ago' },
  { id: 'a5', severity: 'medium',   source: 'Access', asset: 'CR-SERVER',   message: '2 denied badge attempts',     time: '3h ago' },
]

const severityDot = {
  critical: 'bg-[var(--status-fault)]',
  high:     'bg-[var(--status-warn)]',
  medium:   'bg-[var(--accent)]',
  low:      'bg-[var(--text-secondary)]',
}

const sourceIcon: Record<string, string> = {
  IoT:     'IoT',
  Network: 'Net',
  CCTV:    'CAM',
  Access:  'ACC',
}

export function LiveAlertFeed() {
  return (
    <div className="flex flex-col h-full rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
        <p className="text-sm font-semibold">Live Alerts</p>
        <Link href="/alerts" className="text-xs text-[var(--accent)] hover:underline">View all →</Link>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)]">
        {ALERTS.map(alert => (
          <div key={alert.id} className="flex items-start gap-3 px-4 py-3 hover:bg-[var(--bg-raised)] transition-colors cursor-pointer">
            <div className={cn('mt-1.5 w-2 h-2 rounded-full shrink-0', severityDot[alert.severity as keyof typeof severityDot])} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-raised)] text-[var(--text-secondary)] font-mono">
                  {sourceIcon[alert.source] ?? alert.source}
                </span>
                <span className="text-xs font-medium text-[var(--text-primary)] truncate">{alert.asset}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-snug">{alert.message}</p>
            </div>
            <span className="text-[10px] text-[var(--text-secondary)] shrink-0 mt-0.5">{alert.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
