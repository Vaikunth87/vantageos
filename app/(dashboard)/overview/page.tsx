import { KPIStrip } from '@/components/overview/KPIStrip'
import { LiveAlertFeed } from '@/components/overview/LiveAlertFeed'
import { SystemHealthStrip } from '@/components/overview/SystemHealthStrip'
import { PeopleChart } from '@/components/overview/PeopleChart'

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-6 max-w-screen-2xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">KG 360 Overview</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">Chennai · Live</p>
      </div>

      <KPIStrip />
      <SystemHealthStrip />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PeopleChart />
        </div>
        <div>
          <LiveAlertFeed />
        </div>
      </div>
    </div>
  )
}
