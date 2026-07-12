'use client'

import { ShieldCheck, TrendingUp, FileText, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

const STANDARDS = [
  { name: 'ISO 27001', label: 'Information Security', score: 87, target: 100, gap: 'Unauthorised access evidence incomplete', color: '#00C8C8' },
  { name: 'ISO 45001', label: 'Occupational Health & Safety', score: 94, target: 100, gap: 'Lift safety SOP review pending', color: '#3FB950' },
  { name: 'ISO 41001', label: 'Facility Management', score: 78, target: 100, gap: '3 vendor KPIs not tracked', color: '#D29922' },
  { name: 'ISO 22301', label: 'Business Continuity', score: 82, target: 100, gap: 'BCP test scheduled next quarter', color: '#6E7681' },
]

const LEED_CATEGORIES = [
  { name: 'Energy & Atmosphere', score: 20, max: 35 },
  { name: 'Indoor Environment',  score: 14, max: 15 },
  { name: 'Sustainable Sites',   score: 10, max: 10 },
  { name: 'Water Efficiency',    score: 8,  max: 10 },
  { name: 'Materials',           score: 6,  max: 10 },
  { name: 'Innovation',          score: 4,  max: 6 },
]

const LEED_TOTAL = LEED_CATEGORIES.reduce((s, c) => s + c.score, 0)
const LEED_MAX = LEED_CATEGORIES.reduce((s, c) => s + c.max, 0)

export default function CompliancePage() {
  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Compliance</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · ISO standards + LEED scoring</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded-lg border border-[var(--border)] text-sm hover:bg-[var(--bg-raised)] transition-colors">
            Export Evidence Pack
          </button>
          <button className="px-3 py-2 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-sm font-semibold hover:bg-[var(--accent-dim)] transition-colors">
            Generate ISO Report
          </button>
        </div>
      </div>

      {/* ISO Standard Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STANDARDS.map(std => (
          <div key={std.name} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--accent)]/30 transition-colors cursor-pointer">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4" style={{ color: std.color }} />
              <span className="text-xs font-semibold text-[var(--text-primary)]">{std.name}</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-3">{std.label}</p>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color: std.color }} className="font-bold text-lg">{std.score}%</span>
                <span className="text-[var(--text-secondary)]">target {std.target}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-raised)]">
                <div className="h-full rounded-full transition-all" style={{ width: `${std.score}%`, background: std.color }} />
              </div>
            </div>
            {std.score < 90 && (
              <div className="flex items-start gap-1.5 mt-2">
                <AlertCircle className="w-3 h-3 text-[var(--status-warn)] shrink-0 mt-0.5" />
                <p className="text-[10px] text-[var(--text-secondary)] leading-snug">{std.gap}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* LEED Panel */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold">LEED Score</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              <span className="text-[var(--status-warn)] font-bold text-xl">{LEED_TOTAL}</span>
              <span className="text-[var(--text-secondary)]"> / {LEED_MAX} points · </span>
              <span className="text-[var(--status-warn)] font-semibold">Silver (50+ pts)</span>
              <span className="text-[var(--text-secondary)]"> · Gap to Gold: {60 - LEED_TOTAL} pts</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[var(--text-secondary)]">Current Rating</p>
            <p className="text-sm font-bold text-[var(--status-warn)]">Silver</p>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {LEED_CATEGORIES.map(cat => (
            <div key={cat.name} className="p-3 rounded-lg bg-[var(--bg-raised)]">
              <p className="text-xs text-[var(--text-secondary)] mb-2">{cat.name}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-base)]">
                  <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${(cat.score / cat.max) * 100}%` }} />
                </div>
                <span className="text-xs font-bold text-[var(--accent)] shrink-0">{cat.score}/{cat.max}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evidence Register preview */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <h2 className="text-sm font-semibold">Recent Evidence</h2>
          <button className="text-xs text-[var(--accent)] hover:underline">View all →</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Reference', 'Date', 'Standard', 'Clause', 'Incident', 'Status'].map(h => (
                <th key={h} className="px-4 py-2 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {[
              { ref: 'EVD-0044', date: '2h ago', std: 'ISO 45001', clause: '§8.2', incident: 'Lift 1 voltage anomaly', status: 'open' },
              { ref: 'EVD-0043', date: '7h ago', std: 'ISO 27001', clause: '§A.11.1.2', incident: 'CAM-08 offline', status: 'open' },
              { ref: 'EVD-0041', date: '1d ago', std: 'ISO 27001', clause: '§A.9.1.1', incident: '2 denied badge attempts', status: 'resolved' },
            ].map(row => (
              <tr key={row.ref} className="hover:bg-[var(--bg-raised)] cursor-pointer">
                <td className="px-4 py-3 font-mono text-xs text-[var(--accent)]">{row.ref}</td>
                <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">{row.date}</td>
                <td className="px-4 py-3 text-xs font-medium">{row.std}</td>
                <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">{row.clause}</td>
                <td className="px-4 py-3 text-xs">{row.incident}</td>
                <td className="px-4 py-3">
                  <span className={cn('text-[10px] px-1.5 py-0.5 rounded font-medium',
                    row.status === 'open' ? 'bg-[var(--status-fault)]/20 text-[var(--status-fault)]' : 'bg-[var(--status-online)]/20 text-[var(--status-online)]'
                  )}>{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
