'use client'

import { Users, Camera, Bell, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/cn'

const KPIs = [
  {
    label: 'People on Site',
    value: '142',
    subtext: '+12 from 1h ago',
    icon: Users,
    color: 'text-[var(--accent)]',
    bg: 'bg-[var(--accent)]/10',
    href: '/analytics',
  },
  {
    label: 'Cameras Online',
    value: '11/12',
    subtext: 'CAM-08 offline',
    icon: Camera,
    color: 'text-[var(--status-warn)]',
    bg: 'bg-[var(--status-warn)]/10',
    href: '/cameras',
  },
  {
    label: 'Active Alerts',
    value: '3',
    subtext: '1 critical, 2 high',
    icon: Bell,
    color: 'text-[var(--status-fault)]',
    bg: 'bg-[var(--status-fault)]/10',
    href: '/alerts',
  },
  {
    label: 'ISO Compliance',
    value: '87%',
    subtext: 'ISO 41001 gap',
    icon: ShieldCheck,
    color: 'text-[var(--status-online)]',
    bg: 'bg-[var(--status-online)]/10',
    href: '/compliance',
  },
]

export function KPIStrip() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {KPIs.map(kpi => (
        <Link
          key={kpi.label}
          href={kpi.href}
          className="group flex flex-col gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--accent)]/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-widest">
              {kpi.label}
            </span>
            <div className={cn('p-1.5 rounded-md', kpi.bg)}>
              <kpi.icon className={cn('w-4 h-4', kpi.color)} />
            </div>
          </div>
          <div>
            <p className={cn('text-3xl font-bold', kpi.color)}>{kpi.value}</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{kpi.subtext}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
