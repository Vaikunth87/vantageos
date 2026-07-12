'use client'

import { cn } from '@/lib/cn'

const SYSTEMS = [
  { name: 'CCTV',           status: 'warn',   detail: '11/12 online' },
  { name: 'IoT Sensors',    status: 'fault',  detail: '1 fault (Lift 1 PWR)' },
  { name: 'Networking',     status: 'warn',   detail: '1 AP offline' },
  { name: 'Access Control', status: 'online', detail: 'All online' },
  { name: 'Lifts',          status: 'warn',   detail: 'Power anomaly Lift 1' },
  { name: 'HVAC',           status: 'online', detail: 'All online' },
]

const statusStyle = {
  online: 'bg-[var(--status-online)]',
  warn:   'bg-[var(--status-warn)]',
  fault:  'bg-[var(--status-fault)]',
}

const labelStyle = {
  online: 'text-[var(--status-online)]',
  warn:   'text-[var(--status-warn)]',
  fault:  'text-[var(--status-fault)]',
}

export function SystemHealthStrip() {
  return (
    <div className="flex flex-col gap-2 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
      <p className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-widest mb-1">System Health</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {SYSTEMS.map(sys => (
          <div key={sys.name} className="flex items-center gap-2">
            <div className={cn('w-2 h-2 rounded-full shrink-0', statusStyle[sys.status as keyof typeof statusStyle])} />
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] truncate">{sys.name}</p>
              <p className={cn('text-[10px] truncate', labelStyle[sys.status as keyof typeof labelStyle])}>{sys.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
