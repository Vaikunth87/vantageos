'use client'

import { useState } from 'react'
import { Camera, Search, Users } from 'lucide-react'
import { cn } from '@/lib/cn'

const CAMERAS = [
  { id: 'cam-01', name: 'CAM-01 Main Lobby',       floor: 'G',  status: 'online', people: 12 },
  { id: 'cam-02', name: 'CAM-02 Lift Lobby',        floor: 'G',  status: 'online', people: 4 },
  { id: 'cam-03', name: 'CAM-03 Lift Interior',     floor: 'G',  status: 'online', people: 2 },
  { id: 'cam-04', name: 'CAM-04 Parking Entry',     floor: 'B1', status: 'online', people: 0 },
  { id: 'cam-05', name: 'CAM-05 Lobby Exit',        floor: 'G',  status: 'online', people: 3 },
  { id: 'cam-06', name: 'CAM-06 Floor 2 Corridor',  floor: '2',  status: 'online', people: 8 },
  { id: 'cam-07', name: 'CAM-07 Conference Zone',   floor: '2',  status: 'online', people: 15 },
  { id: 'cam-08', name: 'CAM-08 Stairwell B',       floor: '3',  status: 'offline', people: 0 },
  { id: 'cam-09', name: 'CAM-09 Floor 3 Open',      floor: '3',  status: 'online', people: 24 },
  { id: 'cam-10', name: 'CAM-10 Cafeteria',         floor: '3',  status: 'online', people: 41 },
  { id: 'cam-11', name: 'CAM-11 Server Room',       floor: 'B1', status: 'online', people: 1 },
  { id: 'cam-12', name: 'CAM-12 Roof Access',       floor: 'R',  status: 'online', people: 0 },
]

const TABS = ['Grid View', 'Semantic Search', 'Person Journey']

export default function CamerasPage() {
  const [tab, setTab] = useState('Grid View')
  const [query, setQuery] = useState('')

  const online = CAMERAS.filter(c => c.status === 'online').length

  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">Cameras — KG 360</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{online}/{CAMERAS.length} online</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[var(--bg-surface)] rounded-lg border border-[var(--border)] w-fit">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={cn('px-4 py-2 rounded-md text-sm transition-colors',
              tab === t ? 'bg-[var(--accent)] text-[var(--bg-base)] font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}>{t}</button>
        ))}
      </div>

      {tab === 'Grid View' && (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {CAMERAS.map(cam => (
            <div
              key={cam.id}
              className={cn('rounded-xl border overflow-hidden cursor-pointer group transition-all hover:border-[var(--accent)]/50',
                cam.status === 'offline' ? 'border-[var(--status-fault)]/40 opacity-60' : 'border-[var(--border)]'
              )}
            >
              {/* Video feed placeholder */}
              <div className="aspect-video bg-[var(--bg-raised)] relative flex items-center justify-center">
                {cam.status === 'offline' ? (
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-[var(--status-fault)] mx-auto mb-2" />
                    <p className="text-xs text-[var(--status-fault)] font-medium">OFFLINE</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-[var(--text-secondary)] mx-auto mb-1" />
                    <p className="text-[10px] text-[var(--text-secondary)]">Connect Vigil to stream</p>
                  </div>
                )}
                {/* People count badge */}
                {cam.people > 0 && (
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm">
                    <Users className="w-3 h-3 text-[var(--accent)]" />
                    <span className="text-[10px] text-white font-bold">{cam.people}</span>
                  </div>
                )}
                {/* Status dot */}
                <div className="absolute top-2 left-2">
                  <div className={cn('w-2 h-2 rounded-full', cam.status === 'online' ? 'bg-[var(--status-online)]' : 'bg-[var(--status-fault)]')} />
                </div>
              </div>
              {/* Camera info */}
              <div className="p-3 bg-[var(--bg-surface)]">
                <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{cam.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] text-[var(--text-secondary)]">Floor {cam.floor}</p>
                  <p className={cn('text-[10px] font-medium', cam.status === 'online' ? 'text-[var(--status-online)]' : 'text-[var(--status-fault)]')}>
                    {cam.status.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Semantic Search' && (
        <div className="flex flex-col gap-4">
          <div className="flex gap-3">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder='Search footage: "person in blue shirt", "delivery at lobby", "someone near lift"…'
              className="flex-1 px-4 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]/60 transition-colors placeholder:text-[var(--text-secondary)]"
            />
            <button className="px-6 py-3 rounded-xl bg-[var(--accent)] text-[var(--bg-base)] font-semibold text-sm hover:bg-[var(--accent-dim)] transition-colors flex items-center gap-2">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
          <div className="p-8 rounded-xl border border-dashed border-[var(--border)] text-center">
            <Search className="w-10 h-10 text-[var(--text-secondary)] mx-auto mb-3" />
            <p className="text-[var(--text-secondary)] text-sm">Enter a natural language query to search KG 360 footage</p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Powered by Vigil Qwen3-VL-8B semantic search · Upload KG 360 videos to enable</p>
          </div>
        </div>
      )}

      {tab === 'Person Journey' && (
        <div className="p-8 rounded-xl border border-dashed border-[var(--border)] text-center">
          <Users className="w-10 h-10 text-[var(--text-secondary)] mx-auto mb-3" />
          <p className="text-[var(--text-secondary)] text-sm font-semibold">Cross-Camera Person Tracking</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">Requires Vigil global_registry.py (Phase 2) + KG 360 video upload</p>
          <p className="text-xs text-[var(--text-secondary)] mt-1">ArcFace embeddings → GPID → journey across all cameras</p>
        </div>
      )}
    </div>
  )
}
