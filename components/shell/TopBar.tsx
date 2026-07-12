import { auth } from '@/auth'
import { SiteSelector } from './SiteSelector'
import { NotificationBell } from './NotificationBell'

const ROLE_LABELS: Record<string, string> = {
  fm_admin:   'FM Admin',
  fm_ops:     'FM Ops',
  security:   'Security',
  executive:  'Executive',
  compliance: 'Compliance',
}

export async function TopBar() {
  const session = await auth()
  const role = session?.user?.role ?? 'guest'

  return (
    <header className="h-[56px] shrink-0 flex items-center gap-4 px-4 border-b border-[var(--border)] bg-[var(--bg-surface)]">
      <SiteSelector />

      <div className="flex-1" />

      <NotificationBell />

      {/* Role chip */}
      <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-[var(--bg-raised)] border border-[var(--border)]">
        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
        <span className="text-xs font-medium text-[var(--text-secondary)]">{ROLE_LABELS[role] ?? role}</span>
      </div>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
        <span className="text-sm font-semibold text-[var(--accent)]">
          {session?.user?.name?.charAt(0) ?? 'U'}
        </span>
      </div>
    </header>
  )
}
