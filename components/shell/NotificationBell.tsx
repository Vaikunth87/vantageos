'use client'

import { useState } from 'react'
import { Bell } from 'lucide-react'
import { cn } from '@/lib/cn'

const MOCK_NOTIFICATIONS = [
  { id: '1', severity: 'critical', message: 'PWR-Lift1: Low voltage (18V)', time: '2m ago' },
  { id: '2', severity: 'high',     message: 'AP-F4-01: Access Point offline (47m)', time: '47m ago' },
  { id: '3', severity: 'medium',   message: 'CO2 Floor 3: 734 ppm — approaching limit', time: '1h ago' },
]

const severityColor = {
  critical: 'text-[var(--status-fault)]',
  high:     'text-[var(--status-warn)]',
  medium:   'text-[var(--accent)]',
}

export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const count = MOCK_NOTIFICATIONS.length

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="relative p-2 rounded-md hover:bg-[var(--bg-raised)] transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-[var(--text-secondary)]" />
        {count > 0 && (
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[9px] font-bold rounded-full bg-[var(--status-fault)] text-white">
            {count}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full right-0 mt-1 z-20 w-80 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)]">
              <p className="text-sm font-semibold">Notifications</p>
              <button className="text-xs text-[var(--accent)] hover:underline">Mark all read</button>
            </div>
            {MOCK_NOTIFICATIONS.map(n => (
              <div key={n.id} className="flex gap-3 px-4 py-3 hover:bg-[var(--bg-raised)] border-b border-[var(--border)] last:border-0 cursor-pointer">
                <div className={cn('mt-0.5 w-2 h-2 rounded-full shrink-0 fill-current bg-current', severityColor[n.severity as keyof typeof severityColor])} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--text-primary)] leading-tight">{n.message}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
            <div className="px-4 py-2 text-center">
              <button className="text-xs text-[var(--accent)] hover:underline">View all alerts →</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
