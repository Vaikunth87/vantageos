'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts'

const MONTHLY_DATA = [
  { month: 'Jan', baseline: 0, savings: 0 },
  { month: 'Feb', baseline: 0, savings: 42000 },
  { month: 'Mar', baseline: 0, savings: 89000 },
  { month: 'Apr', baseline: 0, savings: 134000 },
  { month: 'May', baseline: 0, savings: 176000 },
  { month: 'Jun', baseline: 0, savings: 214000 },
]

const SYSTEMS = [
  { name: 'CCTV Intelligence',     monthly: 82000, ytd: 476000, detail: '2 guards reduced; 14 incidents auto-detected' },
  { name: 'Maintenance Efficiency', monthly: 48000, ytd: 273000, detail: 'Reactive → predictive; avg repair cost ↓38%' },
  { name: 'Compliance Automation',  monthly: 34000, ytd: 198000, detail: '87 hours/month saved vs manual process' },
  { name: 'Vendor SLA Recovery',    monthly: 28000, ytd: 162000, detail: '₹28K penalties recovered from OTIS this month' },
  { name: 'Energy Optimisation',    monthly: 22000, ytd: 127000, detail: '4,200 kWh saved vs baseline; 2 LEED pts gained' },
]

const TOTAL_MONTHLY = SYSTEMS.reduce((s, c) => s + c.monthly, 0)
const TOTAL_YTD = SYSTEMS.reduce((s, c) => s + c.ytd, 0)

function fmt(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  return `₹${(n / 1000).toFixed(0)}K`
}

export default function SavingsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Savings vs Baseline</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · Month-on-month operational improvement</p>
        </div>
        <button className="px-3 py-2 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-sm font-semibold hover:bg-[var(--accent-dim)] transition-colors">
          Export Board PDF
        </button>
      </div>

      {/* Headline KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
          <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">This Month</p>
          <p className="text-3xl font-bold text-[var(--accent)]">{fmt(TOTAL_MONTHLY)}</p>
          <p className="text-xs text-[var(--status-online)] mt-1">+18% vs May</p>
        </div>
        <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
          <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Year to Date</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">{fmt(TOTAL_YTD)}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Since Jan 2026</p>
        </div>
        <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
          <p className="text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Projected Annual</p>
          <p className="text-3xl font-bold text-[var(--status-online)]">{fmt(TOTAL_MONTHLY * 12)}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">At current rate</p>
        </div>
      </div>

      {/* Cumulative savings chart */}
      <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
        <h2 className="text-sm font-semibold mb-4">Cumulative Savings vs Baseline (2026)</h2>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_DATA} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0099A8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0099A8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#57606A', fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#57606A', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => fmt(v)} />
              <Tooltip
                contentStyle={{ background: '#FFFFFF', border: '1px solid #D0D7DE', borderRadius: 8, color: '#1F2328', fontSize: 12 }}
                formatter={(v) => [fmt(Number(v ?? 0)), 'Savings']}
              />
              <Area type="monotone" dataKey="savings" stroke="#0099A8" strokeWidth={2} fill="url(#savingsGrad)" dot={false} activeDot={{ r: 4 }} name="Cumulative Savings" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* By System breakdown */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="px-5 py-3 border-b border-[var(--border)]">
          <h2 className="text-sm font-semibold">Savings by System</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['System', 'This Month', 'YTD', 'Detail'].map(h => (
                <th key={h} className="px-5 py-2.5 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {SYSTEMS.map(sys => (
              <tr key={sys.name} className="hover:bg-[var(--bg-raised)]">
                <td className="px-5 py-3 font-medium text-sm">{sys.name}</td>
                <td className="px-5 py-3 font-bold text-[var(--accent)]">{fmt(sys.monthly)}</td>
                <td className="px-5 py-3 text-[var(--text-secondary)]">{fmt(sys.ytd)}</td>
                <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">{sys.detail}</td>
              </tr>
            ))}
            <tr className="bg-[var(--bg-raised)] font-semibold">
              <td className="px-5 py-3">Total</td>
              <td className="px-5 py-3 text-[var(--accent)]">{fmt(TOTAL_MONTHLY)}</td>
              <td className="px-5 py-3">{fmt(TOTAL_YTD)}</td>
              <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">Net of VantageOS platform cost</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
