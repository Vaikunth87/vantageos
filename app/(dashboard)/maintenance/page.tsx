import { KanbanBoard } from '@/components/maintenance/KanbanBoard'

export default function MaintenancePage() {
  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Maintenance</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · Incident tracking + SLA enforcement</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-sm font-semibold hover:bg-[var(--accent-dim)] transition-colors">
          + Raise Ticket
        </button>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Open',       value: '4',  color: 'text-[var(--status-fault)]' },
          { label: 'In Progress', value: '1', color: 'text-[var(--accent)]' },
          { label: 'SLA Breached', value: '1', color: 'text-[var(--status-warn)]' },
          { label: 'Resolved MTD', value: '8', color: 'text-[var(--status-online)]' },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Kanban */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
        <KanbanBoard />
      </div>
    </div>
  )
}
