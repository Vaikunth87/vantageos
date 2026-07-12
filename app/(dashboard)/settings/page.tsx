'use client'

import { useState } from 'react'
import { Globe, Users, Bell, Plug, FileText } from 'lucide-react'
import { cn } from '@/lib/cn'

const TABS = [
  { id: 'sites',    label: 'Sites',          icon: Globe },
  { id: 'users',    label: 'Users & Roles',  icon: Users },
  { id: 'routing',  label: 'Alert Routing',  icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'reports',  label: 'Report Delivery', icon: FileText },
]

const SITES = [
  { id: 'kg360', name: 'KG 360', location: 'Chennai, TN', status: 'live', cameras: 12, vigilUrl: 'http://localhost:8080' },
  { id: 'rmz', name: 'RMZ Millenia', location: 'Chennai, TN', status: 'pending', cameras: 0, vigilUrl: '' },
  { id: 'dln', name: 'DLF Cybercity', location: 'Gurugram, HR', status: 'pending', cameras: 0, vigilUrl: '' },
]

const USERS = [
  { name: 'Rajesh Kumar',  email: 'admin@cbre.com',      role: 'FM Admin',   phone: '+91 98765 43210' },
  { name: 'Priya Nair',    email: 'ops@cbre.com',         role: 'FM Ops',     phone: '+91 98765 43211' },
  { name: 'Arjun Singh',   email: 'security@cbre.com',    role: 'Security',   phone: '+91 98765 43212' },
  { name: 'Sunita Mehta',  email: 'exec@cbre.com',        role: 'Executive',  phone: '+91 98765 43213' },
  { name: 'Deepak Sharma', email: 'compliance@cbre.com',  role: 'Compliance', phone: '+91 98765 43214' },
]

const ALERT_RULES = [
  { type: 'Camera Offline', severity: 'High', email: 'Rajesh, Arjun', whatsapp: 'Arjun', call: '—', escalation: '60m → Rajesh' },
  { type: 'Voltage Anomaly (Critical)', severity: 'Critical', email: 'Rajesh, Priya', whatsapp: 'Rajesh, Priya', call: 'Rajesh', escalation: '30m → Sunita' },
  { type: 'Tailgating Detected', severity: 'High', email: 'Arjun', whatsapp: 'Arjun', call: 'Arjun', escalation: '15m → Rajesh' },
  { type: 'CO₂ High', severity: 'Medium', email: 'Priya', whatsapp: '—', call: '—', escalation: '120m → Rajesh' },
]

const INTEGRATIONS = [
  { name: 'Vigil AI Engine', status: 'connected', detail: 'localhost:8080 · 12 cameras · Last ping 2s ago' },
  { name: 'Resend (Email)', status: 'configured', detail: 'API key set · Free tier' },
  { name: 'WhatsApp (whatsapp-web.js)', status: 'pending', detail: 'Scan QR code to link dedicated number' },
  { name: 'Twilio Voice (Calls)', status: 'pending', detail: 'Enter SID and Auth Token' },
  { name: 'BMS / SCADA', status: 'coming_soon', detail: 'Phase 2' },
  { name: 'Active Directory (SSO)', status: 'coming_soon', detail: 'Phase 2' },
]

const statusDot: Record<string, string> = {
  connected: 'bg-[var(--status-online)]',
  configured: 'bg-[var(--accent)]',
  pending: 'bg-[var(--status-warn)]',
  coming_soon: 'bg-[var(--text-secondary)]',
}

export default function SettingsPage() {
  const [tab, setTab] = useState('sites')

  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">Platform configuration</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar nav */}
        <div className="w-44 shrink-0">
          <nav className="flex flex-col gap-1">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-colors',
                  tab === t.id ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)]'
                )}
              >
                <t.icon className="w-4 h-4 shrink-0" />
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {tab === 'sites' && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-semibold">CBRE Sites</h2>
                <button className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-xs font-semibold">+ Connect Site</button>
              </div>
              {SITES.map(s => (
                <div key={s.id} className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] flex items-center gap-4">
                  <div className={cn('w-2.5 h-2.5 rounded-full shrink-0', s.status === 'live' ? 'bg-[var(--status-online)]' : 'bg-[var(--text-secondary)]')} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{s.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{s.location} · {s.cameras > 0 ? `${s.cameras} cameras` : 'Not connected'}</p>
                    {s.vigilUrl && <p className="text-xs font-mono text-[var(--text-secondary)] mt-1">{s.vigilUrl}</p>}
                  </div>
                  {s.status === 'live' ? (
                    <span className="text-xs px-2 py-1 rounded bg-[var(--status-online)]/10 text-[var(--status-online)] font-medium">LIVE</span>
                  ) : (
                    <button className="text-xs px-2 py-1 rounded border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Connect →</button>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'users' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold">Users & Roles</h2>
                <button className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] text-xs font-semibold">+ Invite User</button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    {['Name', 'Email', 'Role', 'Phone', 'Actions'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {USERS.map(u => (
                    <tr key={u.email} className="hover:bg-[var(--bg-raised)]">
                      <td className="px-3 py-3 font-medium">{u.name}</td>
                      <td className="px-3 py-3 text-[var(--text-secondary)] text-xs">{u.email}</td>
                      <td className="px-3 py-3"><span className="text-xs px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] font-medium">{u.role}</span></td>
                      <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{u.phone}</td>
                      <td className="px-3 py-3"><button className="text-xs text-[var(--accent)] hover:underline">Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'routing' && (
            <div>
              <h2 className="text-base font-semibold mb-4">Alert Routing Rules</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    {['Alert Type', 'Severity', 'Email', 'WhatsApp', 'Call', 'Escalation'].map(h => (
                      <th key={h} className="px-3 py-2.5 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {ALERT_RULES.map(r => (
                    <tr key={r.type} className="hover:bg-[var(--bg-raised)]">
                      <td className="px-3 py-3 font-medium text-xs">{r.type}</td>
                      <td className="px-3 py-3"><span className={cn('text-[10px] px-1.5 py-0.5 rounded font-bold', r.severity === 'Critical' ? 'bg-[var(--status-fault)]/10 text-[var(--status-fault)]' : 'bg-[var(--status-warn)]/10 text-[var(--status-warn)]')}>{r.severity}</span></td>
                      <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{r.email}</td>
                      <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{r.whatsapp}</td>
                      <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{r.call}</td>
                      <td className="px-3 py-3 text-xs text-[var(--text-secondary)]">{r.escalation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'integrations' && (
            <div className="flex flex-col gap-3">
              <h2 className="text-base font-semibold mb-2">Integrations</h2>
              {INTEGRATIONS.map(i => (
                <div key={i.name} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                  <div className={cn('w-2.5 h-2.5 rounded-full shrink-0', statusDot[i.status])} />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{i.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{i.detail}</p>
                  </div>
                  {i.status !== 'coming_soon' && i.status !== 'connected' && (
                    <button className="text-xs px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] font-semibold">Configure</button>
                  )}
                  {i.status === 'connected' && (
                    <button className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Test</button>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'reports' && (
            <div>
              <h2 className="text-base font-semibold mb-4">Report Delivery</h2>
              <div className="flex flex-col gap-3">
                {[
                  { type: 'Daily Ops Report', cadence: '7:00 AM daily', recipients: 'Rajesh, Priya', channels: 'Email' },
                  { type: 'Monthly ISO Report', cadence: '1st of month, 8:00 AM', recipients: 'Rajesh, Sunita, Deepak', channels: 'Email + WhatsApp' },
                  { type: 'Monthly Savings Report', cadence: '1st of month, 8:00 AM', recipients: 'Rajesh, Sunita', channels: 'Email + WhatsApp' },
                ].map(r => (
                  <div key={r.type} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{r.type}</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{r.cadence} · {r.recipients} · {r.channels}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-xs px-2.5 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Preview</button>
                      <button className="text-xs px-2.5 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--bg-base)] font-semibold hover:bg-[var(--accent-dim)] transition-colors">Send Now</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
