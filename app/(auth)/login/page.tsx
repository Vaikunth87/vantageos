'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const DEMO_ACCOUNTS = [
  { label: 'FM Admin',   email: 'admin@cbre.com',      password: 'admin123' },
  { label: 'FM Ops',     email: 'ops@cbre.com',         password: 'ops123' },
  { label: 'Security',   email: 'security@cbre.com',    password: 'sec123' },
  { label: 'Executive',  email: 'exec@cbre.com',        password: 'exec123' },
  { label: 'Compliance', email: 'compliance@cbre.com',  password: 'comp123' },
]

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@cbre.com')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await signIn('credentials', { email, password, redirect: false })
    if (res?.ok) {
      router.push('/overview')
    } else {
      setError('Invalid email or password')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-full flex items-center justify-center bg-[var(--bg-base)] p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8 gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--accent)]">
            <span className="text-[var(--bg-base)] font-bold text-lg">V</span>
          </div>
          <span className="text-2xl font-semibold text-[var(--text-primary)]">VantageOS</span>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6">
          <h1 className="text-lg font-semibold mb-1">Sign in</h1>
          <p className="text-sm text-[var(--text-secondary)] mb-6">CBRE Facility Intelligence Platform</p>

          {/* Quick-fill demo accounts */}
          <div className="mb-5">
            <p className="text-xs text-[var(--text-secondary)] mb-2 uppercase tracking-widest">Demo accounts</p>
            <div className="flex flex-wrap gap-2">
              {DEMO_ACCOUNTS.map(a => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => { setEmail(a.email); setPassword(a.password) }}
                  className="text-xs px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]/50 transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-md bg-[var(--bg-raised)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]/60 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-md bg-[var(--bg-raised)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]/60 transition-colors"
              />
            </div>

            {error && <p className="text-sm text-[var(--status-fault)]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 rounded-md bg-[var(--accent)] text-[var(--bg-base)] font-semibold text-sm hover:bg-[var(--accent-dim)] transition-colors disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[var(--text-secondary)] mt-4">
          KG 360 · Chennai · CBRE India
        </p>
      </div>
    </div>
  )
}
