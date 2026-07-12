'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

// Simulated 24h footfall for KG 360
const DATA = [
  { time: '00:00', count: 12 },
  { time: '01:00', count: 8 },
  { time: '02:00', count: 5 },
  { time: '03:00', count: 4 },
  { time: '04:00', count: 3 },
  { time: '05:00', count: 7 },
  { time: '06:00', count: 18 },
  { time: '07:00', count: 52 },
  { time: '08:00', count: 118 },
  { time: '09:00', count: 178 },
  { time: '10:00', count: 201 },
  { time: '11:00', count: 195 },
  { time: '12:00', count: 167 },
  { time: '13:00', count: 142 },
  { time: '14:00', count: 188 },
  { time: '15:00', count: 210 },
  { time: '16:00', count: 194 },
  { time: '17:00', count: 156 },
  { time: '18:00', count: 89 },
  { time: '19:00', count: 48 },
  { time: '20:00', count: 31 },
  { time: '21:00', count: 24 },
  { time: '22:00', count: 18 },
  { time: '23:00', count: 14 },
  { time: 'Now',   count: 142 },
]

export function PeopleChart() {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] h-full">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">People on Site — 24h</p>
        <p className="text-xs text-[var(--text-secondary)]">Peak: 210 @ 15:00</p>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="peopleGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0099A8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0099A8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#57606A', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={3}
            />
            <YAxis
              tick={{ fill: '#57606A', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: '#FFFFFF',
                border: '1px solid #D0D7DE',
                borderRadius: 8,
                fontSize: 12,
                color: '#1F2328',
              }}
              labelStyle={{ color: '#57606A' }}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#0099A8"
              strokeWidth={2}
              fill="url(#peopleGrad)"
              dot={false}
              activeDot={{ r: 4, fill: '#0099A8' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
