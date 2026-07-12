export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-[var(--bg-base)]">
      {children}
    </div>
  )
}
