'use client'

import { useState, useEffect } from 'react'
import { Cpu, Wifi, Key, AlertCircle, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import { cn } from '@/lib/cn'
import { IOT_DEVICES, NETWORK_DEVICES, ACCESS_DEVICES, driftIoT, type IoTDevice, type NetworkDevice } from '@/lib/mock/devices'

const statusIcon = {
  online:  <CheckCircle className="w-3.5 h-3.5 text-[var(--status-online)]" />,
  warning: <AlertTriangle className="w-3.5 h-3.5 text-[var(--status-warn)]" />,
  fault:   <XCircle className="w-3.5 h-3.5 text-[var(--status-fault)]" />,
  offline: <XCircle className="w-3.5 h-3.5 text-[var(--status-fault)]" />,
}

const valueColor = (d: IoTDevice) =>
  d.status === 'fault' ? 'text-[var(--status-fault)]' :
  d.status === 'warning' ? 'text-[var(--status-warn)]' :
  'text-[var(--accent)]'

function IoTTab({ devices }: { devices: IoTDevice[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {devices.map(d => (
        <div key={d.id} className={cn('p-4 rounded-xl border bg-[var(--bg-surface)] transition-colors',
          d.status === 'fault' ? 'border-[var(--status-fault)]/40' :
          d.status === 'warning' ? 'border-[var(--status-warn)]/40' : 'border-[var(--border)]'
        )}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {statusIcon[d.status as keyof typeof statusIcon]}
              <span className="text-xs font-mono text-[var(--text-secondary)]">{d.id}</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-raised)] text-[var(--text-secondary)]">{d.zone}</span>
          </div>
          <p className="text-sm font-semibold mb-1">{d.name}</p>
          <p className="text-xs text-[var(--text-secondary)] mb-3">Floor {d.floor}</p>
          <div className="flex items-baseline gap-1.5">
            <span className={cn('text-2xl font-bold', valueColor(d))}>{d.value}</span>
            <span className="text-sm text-[var(--text-secondary)]">{d.unit}</span>
          </div>
          <div className="mt-2 h-1 rounded-full bg-[var(--bg-raised)]">
            <div
              className={cn('h-full rounded-full', d.status === 'fault' ? 'bg-[var(--status-fault)]' : d.status === 'warning' ? 'bg-[var(--status-warn)]' : 'bg-[var(--status-online)]')}
              style={{ width: `${Math.min(100, (d.value / d.threshold.critical) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[9px] text-[var(--text-secondary)] mt-1">
            <span>Warn: {d.threshold.warn}{d.unit}</span>
            <span>Critical: {d.threshold.critical}{d.unit}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function NetworkTab({ devices }: { devices: NetworkDevice[] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-[var(--border)]">
          {['Status', 'ID', 'Name', 'Type', 'IP', 'Uptime', 'Latency', 'Floor'].map(h => (
            <th key={h} className="px-4 py-2.5 text-left text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[var(--border)]">
        {devices.map(d => (
          <tr key={d.id} className={cn('hover:bg-[var(--bg-raised)]', d.status === 'offline' && 'bg-[var(--status-fault)]/5')}>
            <td className="px-4 py-3">{statusIcon[d.status as keyof typeof statusIcon]}</td>
            <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">{d.id}</td>
            <td className="px-4 py-3 font-medium">{d.name}</td>
            <td className="px-4 py-3 capitalize text-xs text-[var(--text-secondary)]">{d.type}</td>
            <td className="px-4 py-3 font-mono text-xs text-[var(--text-secondary)]">{d.ipAddress}</td>
            <td className="px-4 py-3">
              <span className={cn('text-xs font-bold', d.uptimePct >= 99 ? 'text-[var(--status-online)]' : d.uptimePct >= 95 ? 'text-[var(--status-warn)]' : 'text-[var(--status-fault)]')}>
                {d.uptimePct.toFixed(1)}%
              </span>
            </td>
            <td className="px-4 py-3 text-xs">{d.latencyMs !== null ? `${d.latencyMs}ms` : '—'}</td>
            <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">{d.floor}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

const TABS = [
  { id: 'iot',     label: 'IoT & Sensors', icon: Cpu },
  { id: 'network', label: 'Networking',    icon: Wifi },
  { id: 'access',  label: 'Access Control', icon: Key },
]

export default function DevicesPage() {
  const [tab, setTab] = useState('iot')
  const [iotDevices, setIotDevices] = useState(IOT_DEVICES)

  useEffect(() => {
    const interval = setInterval(() => setIotDevices(prev => driftIoT(prev)), 30000)
    return () => clearInterval(interval)
  }, [])

  const faults = iotDevices.filter(d => d.status === 'fault' || d.status === 'offline').length +
    NETWORK_DEVICES.filter(d => d.status === 'offline').length

  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Devices</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">KG 360 · IoT sensors, networking, access control</p>
        </div>
        {faults > 0 && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--status-fault)]/10 border border-[var(--status-fault)]/30">
            <XCircle className="w-4 h-4 text-[var(--status-fault)]" />
            <span className="text-sm text-[var(--status-fault)] font-medium">{faults} fault{faults > 1 ? 's' : ''} detected</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[var(--bg-surface)] rounded-lg border border-[var(--border)] w-fit">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors',
              tab === t.id ? 'bg-[var(--accent)] text-[var(--bg-base)] font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="p-4">
          {tab === 'iot' && <IoTTab devices={iotDevices} />}
          {tab === 'network' && <NetworkTab devices={NETWORK_DEVICES} />}
          {tab === 'access' && (
            <div className="space-y-4">
              {ACCESS_DEVICES.map(d => (
                <div key={d.id} className="p-4 rounded-lg border border-[var(--border)]">
                  <div className="flex items-center gap-3 mb-3">
                    {statusIcon[d.status as keyof typeof statusIcon]}
                    <div>
                      <p className="text-sm font-semibold">{d.name}</p>
                      <p className="text-xs text-[var(--text-secondary)]">Floor {d.floor} · {d.zone} · {d.type}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    {d.recentEvents.slice(0, 4).map(evt => (
                      <div key={evt.id} className="flex items-center gap-3 text-xs">
                        <span className={cn('px-1.5 py-0.5 rounded font-bold text-[9px]',
                          evt.result === 'granted' ? 'bg-[var(--status-online)]/10 text-[var(--status-online)]' : 'bg-[var(--status-fault)]/10 text-[var(--status-fault)]'
                        )}>
                          {evt.result.toUpperCase()}
                        </span>
                        <span className="text-[var(--text-secondary)]">{new Date(evt.timestamp).toLocaleTimeString()}</span>
                        <span>{evt.personName ?? 'Unknown'}</span>
                        <span className="font-mono text-[var(--text-secondary)]">{evt.badgeId}</span>
                        {evt.reason && <span className="text-[var(--status-fault)]">{evt.reason}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
