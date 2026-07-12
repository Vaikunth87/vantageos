'use client'

import { useState } from 'react'
import { ChevronDown, Circle } from 'lucide-react'
import { cn } from '@/lib/cn'

const SITES = [
  { id: 'kg360',   name: 'KG 360',           location: 'Chennai',   status: 'live' as const },
  { id: 'rmt',     name: 'RMZ Millenia',      location: 'Chennai',   status: 'pending' as const },
  { id: 'dln',     name: 'DLF Cybercity',     location: 'Gurugram',  status: 'pending' as const },
  { id: 'bkc',     name: 'BKC Complex',       location: 'Mumbai',    status: 'pending' as const },
]

export function SiteSelector() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(SITES[0])

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={cn(
          'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm',
          'bg-[var(--bg-raised)] border border-[var(--border)]',
          'hover:border-[var(--accent)]/50 transition-colors'
        )}
      >
        <Circle
          className={cn(
            'w-2 h-2 fill-current',
            selected.status === 'live' ? 'text-[var(--status-online)]' : 'text-[var(--text-secondary)]'
          )}
        />
        <span className="text-[var(--text-primary)] font-medium">{selected.name}</span>
        <span className="text-[var(--text-secondary)]">· {selected.location}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 mt-1 z-20 w-64 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] shadow-xl overflow-hidden">
            <div className="px-3 py-2 border-b border-[var(--border)]">
              <p className="text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">CBRE Sites</p>
            </div>
            {SITES.map(site => (
              <button
                key={site.id}
                onClick={() => { setSelected(site); setOpen(false) }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-[var(--bg-raised)] transition-colors',
                  selected.id === site.id && 'bg-[var(--accent)]/5'
                )}
              >
                <Circle
                  className={cn(
                    'w-2 h-2 shrink-0 fill-current',
                    site.status === 'live' ? 'text-[var(--status-online)]' : 'text-[var(--text-secondary)]'
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className={cn('text-sm font-medium', selected.id === site.id && 'text-[var(--accent)]')}>
                    {site.name}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{site.location}</p>
                </div>
                {site.status === 'live' ? (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--status-online)]/20 text-[var(--status-online)] font-medium">LIVE</span>
                ) : (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--border)] text-[var(--text-secondary)] font-medium">PENDING</span>
                )}
              </button>
            ))}
            <div className="px-3 py-2 border-t border-[var(--border)]">
              <button className="text-xs text-[var(--accent)] hover:underline">+ Connect new site</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
