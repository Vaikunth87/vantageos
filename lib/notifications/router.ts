// Alert routing engine — reads rules from DB, dispatches per channel
import { db } from '@/db'
import { alertRoutingRules, users } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { sendEmail, buildAlertEmail } from './email'

export interface AlertPayload {
  type: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  asset: string
  message: string
  siteId: string
  ticketId?: string
}

export async function routeAlert(alert: AlertPayload) {
  // Find matching routing rules
  const rules = await db
    .select()
    .from(alertRoutingRules)
    .where(eq(alertRoutingRules.siteId, alert.siteId))

  const matchingRules = rules.filter(
    r => r.alertType === alert.type && r.severity === alert.severity
  )

  if (!matchingRules.length) return

  const allUsers = await db.select().from(users)
  const userMap = Object.fromEntries(allUsers.map(u => [u.id, u]))

  for (const rule of matchingRules) {
    const emailIds: string[] = JSON.parse(rule.emailRecipients ?? '[]')
    const waIds: string[] = JSON.parse(rule.waRecipients ?? '[]')
    const callIds: string[] = JSON.parse(rule.callRecipients ?? '[]')

    // Email
    const emailTargets = emailIds.map(id => userMap[id]?.email).filter(Boolean)
    if (emailTargets.length) {
      await sendEmail({
        to: emailTargets as string[],
        subject: `[${alert.severity.toUpperCase()}] ${alert.asset} — VantageOS Alert`,
        html: buildAlertEmail(alert),
      })
    }

    // WhatsApp (log for now, wire in whatsapp.ts)
    if (waIds.length) {
      const waTargets = waIds.map(id => userMap[id]?.whatsapp).filter(Boolean)
      console.log('[WhatsApp]', waTargets, alert.message)
    }

    // Call (critical only, within hours)
    const now = new Date()
    const hour = now.getHours()
    const withinHours = hour >= (rule.callHoursStart ?? 7) && hour < (rule.callHoursEnd ?? 22)

    if (callIds.length && alert.severity === 'critical' && withinHours) {
      const callTargets = callIds.map(id => userMap[id]?.phone).filter(Boolean)
      console.log('[Call]', callTargets, alert.message)
    }
  }
}
