'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  LayoutDashboard, Camera, Box, Cpu, BarChart3,
  Bell, Wrench, ShieldCheck, TrendingUp, Settings,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/cn'

const NAV_ITEMS = [
  { href: '/overview',    icon: LayoutDashboard, label: 'Overview' },
  { href: '/cameras',     icon: Camera,          label: 'Cameras' },
  { href: '/3d-view',     icon: Box,             label: '3D View' },
  { href: '/devices',     icon: Cpu,             label: 'Devices' },
  { href: '/analytics',   icon: BarChart3,       label: 'Analytics' },
  { href: '/alerts',      icon: Bell,            label: 'Alerts' },
  { href: '/maintenance', icon: Wrench,          label: 'Maintenance' },
  { href: '/compliance',  icon: ShieldCheck,     label: 'Compliance' },
  { href: '/savings',     icon: TrendingUp,      label: 'Savings' },
  { href: '/settings',    icon: Settings,        label: 'Settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(false)

  return (
    <aside
      className={cn(
        'flex flex-col h-full transition-all duration-200 ease-in-out select-none shrink-0',
        'border-r border-[var(--border)] bg-[var(--bg-surface)]',
        expanded ? 'w-[220px]' : 'w-[56px]'
      )}
    >
      {/* Logo / toggle */}
      <div
        className="flex items-center h-[56px] px-3 cursor-pointer border-b border-[var(--border)] gap-3"
        onClick={() => setExpanded(e => !e)}
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent)] shrink-0">
          <span className="text-[var(--bg-base)] font-bold text-sm">V</span>
        </span>
        {expanded && (
          <span className="text-[var(--text-primary)] font-semibold text-sm tracking-wide whitespace-nowrap">
            VantageOS
          </span>
        )}
        {expanded && (
          <ChevronRight className="ml-auto text-[var(--text-secondary)] w-4 h-4" />
        )}
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 p-2 flex-1 overflow-y-auto">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              title={!expanded ? label : undefined}
              className={cn(
                'flex items-center gap-3 px-2 py-2 rounded-md transition-colors duration-100',
                'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)]',
                active && 'bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/15 hover:text-[var(--accent)]'
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {expanded && <span className="text-sm font-medium whitespace-nowrap">{label}</span>}
              {active && !expanded && (
                <span className="absolute left-[52px] w-1 h-4 bg-[var(--accent)] rounded-r-full" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom user hint */}
      {expanded && (
        <div className="p-2 border-t border-[var(--border)]">
          <div className="text-[10px] text-[var(--text-secondary)] px-2 py-1">
            KG 360 · Chennai
          </div>
        </div>
      )}
    </aside>
  )
}
