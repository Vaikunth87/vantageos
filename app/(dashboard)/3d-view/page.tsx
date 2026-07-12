'use client'

import dynamic from 'next/dynamic'
import { Layers, Camera, Cpu, Eye, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/cn'

const BuildingCanvas = dynamic(() => import('@/components/3d/BuildingCanvas'), {
  ssr: false,
  loading: () => <CanvasLoader label="Loading sectional view…" />,
})

const GLBCanvas = dynamic(() => import('@/components/3d/GLBCanvas'), {
  ssr: false,
  loading: () => <CanvasLoader label="Loading KG 360 model…" />,
})

function CanvasLoader({ label }: { label: string }) {
  return (
    <div className="flex-1 flex items-center justify-center bg-[#F0F4F8]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-[var(--text-secondary)]">{label}</p>
      </div>
    </div>
  )
}

type ViewMode = '2d' | '3d-glb' | '3d-sectional'

const VIEW_OPTIONS: { value: ViewMode; label: string; hint: string }[] = [
  { value: '2d',          label: '2D Isometric',  hint: 'Data overlay map' },
  { value: '3d-glb',      label: '3D Model',       hint: 'KG 360 GLB · drag / rotate / zoom' },
  { value: '3d-sectional',label: '3D Sectional',   hint: 'Cross-section · drag / rotate / zoom' },
]

const FLOORS = ['All', 'Ground', 'Floor 1', 'Floor 2', 'Floor 3', 'Floor 4', 'Roof']
const LAYERS = [
  { id: 'cameras',   label: 'Cameras',  icon: Camera, active: true },
  { id: 'iot',       label: 'IoT',      icon: Cpu,    active: true },
  { id: 'heatmap',   label: 'Heatmap',  icon: Eye,    active: false },
  { id: 'alerts',    label: 'Alerts',   icon: Layers, active: true },
]

function ViewDropdown({
  value,
  onChange,
}: {
  value: ViewMode
  onChange: (v: ViewMode) => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = VIEW_OPTIONS.find(o => o.value === value)!

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(p => !p)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs border border-[var(--accent)]/50 bg-[var(--accent)]/5 text-[var(--accent)] font-medium hover:bg-[var(--accent)]/10 transition-colors"
      >
        <span>View: {current.label}</span>
        <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-52 bg-[var(--bg-base)] border border-[var(--border)] rounded-lg shadow-lg z-50 overflow-hidden">
          {VIEW_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false) }}
              className={cn(
                'w-full text-left px-4 py-2.5 flex flex-col gap-0.5 hover:bg-[var(--bg-surface)] transition-colors',
                opt.value === value && 'bg-[var(--accent)]/5 text-[var(--accent)]'
              )}
            >
              <span className={cn('text-xs font-medium', opt.value === value ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]')}>
                {opt.label}
              </span>
              <span className="text-[10px] text-[var(--text-secondary)]">{opt.hint}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ThreeDViewPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('2d')
  const [selectedFloor, setSelectedFloor] = useState('All')
  const [layers, setLayers] = useState(LAYERS)

  const toggleLayer = (id: string) =>
    setLayers(prev => prev.map(l => l.id === id ? { ...l, active: !l.active } : l))

  const is3D = viewMode !== '2d'
  const currentView = VIEW_OPTIONS.find(o => o.value === viewMode)!

  return (
    <div className="flex flex-col gap-0 -m-6 h-[calc(100vh-56px)]">
      {/* Controls bar */}
      <div className="flex items-center gap-4 px-6 py-3 bg-[var(--bg-surface)] border-b border-[var(--border)] shrink-0 flex-wrap">
        {/* Floor selector — only in 3D modes */}
        {is3D && (
          <>
            <div className="flex gap-1">
              {FLOORS.map(f => (
                <button
                  key={f}
                  onClick={() => setSelectedFloor(f)}
                  className={cn('px-3 py-1.5 rounded-md text-xs transition-colors',
                    selectedFloor === f
                      ? 'bg-[var(--accent)] text-[var(--bg-base)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)]'
                  )}
                >{f}</button>
              ))}
            </div>
            <div className="w-px h-5 bg-[var(--border)]" />
          </>
        )}

        {/* Layer toggles — only in 3D modes */}
        {is3D && (
          <>
            <div className="flex gap-2">
              {layers.map(l => (
                <button
                  key={l.id}
                  onClick={() => toggleLayer(l.id)}
                  className={cn('flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs border transition-colors',
                    l.active
                      ? 'border-[var(--accent)]/50 text-[var(--accent)] bg-[var(--accent)]/5'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  <l.icon className="w-3.5 h-3.5" />
                  {l.label}
                </button>
              ))}
            </div>
            <div className="w-px h-5 bg-[var(--border)]" />
          </>
        )}

        {/* 2D label */}
        {!is3D && (
          <span className="text-xs text-[var(--text-secondary)]">
            KG 360 · Chennai · Isometric data integration view
          </span>
        )}

        {/* View mode dropdown — always visible */}
        <div className="ml-auto flex items-center gap-3">
          {is3D && (
            <span className="text-xs text-[var(--text-secondary)] hidden sm:block">
              {currentView.hint}
            </span>
          )}
          <ViewDropdown value={viewMode} onChange={setViewMode} />
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 relative overflow-hidden">
        {viewMode === '2d' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#F0F4F8] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/kg360-isometric.jpeg"
              alt="KG 360 Isometric Data Integration View"
              className="max-w-full max-h-full object-contain"
              style={{ maxHeight: 'calc(100vh - 110px)' }}
            />
          </div>
        )}

        {viewMode === '3d-glb' && (
          <GLBCanvas />
        )}

        {viewMode === '3d-sectional' && (
          <BuildingCanvas
            selectedFloor={selectedFloor}
            showCameras={layers.find(l => l.id === 'cameras')?.active ?? true}
            showHeatmap={layers.find(l => l.id === 'heatmap')?.active ?? false}
            showAlerts={layers.find(l => l.id === 'alerts')?.active ?? true}
          />
        )}
      </div>
    </div>
  )
}
