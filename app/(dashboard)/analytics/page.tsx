'use client'

import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts'
import { cn } from '@/lib/cn'

const HOURLY_FOOTFALL = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  entries: i < 6 ? Math.floor(Math.random() * 5) : i < 9 ? Math.floor(20 + Math.random() * 60) : i < 18 ? Math.floor(8 + Math.random() * 25) : Math.floor(Math.random() * 15),
  exits: i < 7 ? 0 : i < 10 ? Math.floor(5 + Math.random() * 20) : i < 19 ? Math.floor(5 + Math.random() * 18) : Math.floor(10 + Math.random() * 30),
}))

const LIFT_HOURLY = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  uses: i >= 8 && i <= 19 ? Math.floor(3 + Math.random() * 15) : Math.floor(Math.random() * 3),
}))

const LIFT_LOGS = Array.from({ length: 12 }, (_, i) => ({
  trip: i + 1,
  time: `${String(9 + Math.floor(i * 40 / 60)).padStart(2, '0')}:${String((i * 40) % 60).padStart(2, '0')}`,
  duration: `${Math.floor(30 + Math.random() * 90)}s`,
  people: Math.floor(1 + Math.random() * 6),
  floor: `G → F${Math.floor(1 + Math.random() * 4)}`,
}))

const FLOOR_USAGE = [
  { floor: 'Ground', utilisation: 78 },
  { floor: 'Floor 1', utilisation: 65 },
  { floor: 'Floor 2', utilisation: 91 },
  { floor: 'Floor 3', utilisation: 54 },
  { floor: 'Floor 4', utilisation: 38 },
]

const TABS = ['Footfall', 'Space Usage', 'Lift & Zones', 'People Flow']

export default function AnalyticsPage() {
  const [tab, setTab] = useState('Footfall')

  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Analytics</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · Today</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 p-1 bg-[var(--bg-surface)] rounded-lg border border-[var(--border)] w-fit">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn('px-4 py-2 rounded-md text-sm transition-colors',
              tab === t ? 'bg-[var(--accent)] text-[var(--bg-base)] font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >{t}</button>
        ))}
      </div>

      {tab === 'Footfall' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Total Today', value: '1,247', sub: '+8% vs yesterday' },
              { label: 'Peak Hour', value: '15:00–16:00', sub: '210 people' },
              { label: 'Avg Dwell', value: '3h 42m', sub: 'per person' },
              { label: 'Now on Site', value: '142', sub: 'Live count' },
            ].map(k => (
              <div key={k.label} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">{k.label}</p>
                <p className="text-xl font-bold text-[var(--accent)]">{k.value}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{k.sub}</p>
              </div>
            ))}
          </div>
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
            <h3 className="text-sm font-semibold mb-4">Entries vs Exits — Hourly</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={HOURLY_FOOTFALL} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fill: '#57606A', fontSize: 10 }} tickLine={false} axisLine={false} interval={3} />
                  <YAxis tick={{ fill: '#57606A', fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #D0D7DE', borderRadius: 8, color: '#1F2328', fontSize: 12 }} />
                  <Bar dataKey="entries" fill="#0099A8" opacity={0.9} radius={[2,2,0,0]} name="Entries" />
                  <Bar dataKey="exits" fill="#3FB950" opacity={0.7} radius={[2,2,0,0]} name="Exits" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'Space Usage' && (
        <div className="flex flex-col gap-4">
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
            <h3 className="text-sm font-semibold mb-4">Floor Utilisation</h3>
            <div className="flex flex-col gap-3">
              {FLOOR_USAGE.map(f => (
                <div key={f.floor} className="flex items-center gap-4">
                  <p className="text-sm w-20 shrink-0">{f.floor}</p>
                  <div className="flex-1 h-4 rounded-full bg-[var(--bg-raised)] overflow-hidden">
                    <div
                      className={cn('h-full rounded-full transition-all', f.utilisation >= 80 ? 'bg-[var(--status-fault)]' : f.utilisation >= 65 ? 'bg-[var(--status-warn)]' : 'bg-[var(--accent)]')}
                      style={{ width: `${f.utilisation}%` }}
                    />
                  </div>
                  <span className={cn('text-sm font-bold w-10 text-right', f.utilisation >= 80 ? 'text-[var(--status-fault)]' : f.utilisation >= 65 ? 'text-[var(--status-warn)]' : 'text-[var(--accent)]')}>
                    {f.utilisation}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'Lift & Zones' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Uses Today', value: '47', sub: 'All 3 lifts' },
              { label: 'Peak Period', value: '09:00–10:00', sub: '12 uses' },
              { label: 'Avg Ride', value: '52s', sub: 'G to highest floor' },
              { label: 'Incidents', value: '1', sub: 'PWR-Lift1 voltage low' },
            ].map(k => (
              <div key={k.label} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">{k.label}</p>
                <p className="text-xl font-bold text-[var(--accent)]">{k.value}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{k.sub}</p>
              </div>
            ))}
          </div>
          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
            <h3 className="text-sm font-semibold mb-4">Lift Usage — Hourly</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={LIFT_HOURLY} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="hour" tick={{ fill: '#57606A', fontSize: 10 }} tickLine={false} axisLine={false} interval={3} />
                  <YAxis tick={{ fill: '#57606A', fontSize: 10 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #D0D7DE', borderRadius: 8, color: '#1F2328', fontSize: 12 }} />
                  <Bar dataKey="uses" fill="#0099A8" radius={[2,2,0,0]} name="Lift Uses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="px-4 py-3 border-b border-[var(--border)]"><h3 className="text-sm font-semibold">Lift Log</h3></div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  {['Trip', 'Time', 'Route', 'People', 'Duration'].map(h => (
                    <th key={h} className="px-4 py-2 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {LIFT_LOGS.map(l => (
                  <tr key={l.trip} className="hover:bg-[var(--bg-raised)]">
                    <td className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">#{l.trip}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{l.time}</td>
                    <td className="px-4 py-2.5 text-xs">{l.floor}</td>
                    <td className="px-4 py-2.5 text-xs text-[var(--accent)] font-bold">{l.people}</td>
                    <td className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">{l.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'People Flow' && (
        <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
          <h3 className="text-sm font-semibold mb-2">People Flow Sankey</h3>
          <p className="text-xs text-[var(--text-secondary)] mb-6">Cross-camera person journey data — requires Vigil global_registry (Phase 2)</p>
          {/* Placeholder Sankey */}
          <div className="h-64 flex items-center justify-center border border-dashed border-[var(--border)] rounded-lg">
            <div className="text-center">
              <p className="text-[var(--text-secondary)] text-sm">Sankey diagram</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">Lobby → Lift → Floors (building from cross-camera tracking)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
