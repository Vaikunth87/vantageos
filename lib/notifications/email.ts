import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export interface EmailPayload {
  to: string[]
  subject: string
  html: string
  from?: string
}

export async function sendEmail({ to, subject, html, from }: EmailPayload) {
  if (!process.env.RESEND_API_KEY) {
    console.log('[Email MOCK]', { to, subject })
    return { id: 'mock-email-id' }
  }

  const { data, error } = await resend.emails.send({
    from: from ?? 'VantageOS <noreply@vantageos.app>',
    to,
    subject,
    html,
  })

  if (error) throw new Error(error.message)
  return data
}

export function buildAlertEmail(alert: {
  type: string
  severity: string
  asset: string
  message: string
  siteId: string
  ticketId?: string
}) {
  const severityColor = {
    critical: '#F85149',
    high: '#D29922',
    medium: '#00C8C8',
    low: '#8B949E',
  }[alert.severity] ?? '#8B949E'

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="font-family: Arial, sans-serif; background: #0D1117; color: #E6EDF3; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #161B22; border-radius: 12px; padding: 24px; border: 1px solid #30363D;">
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 20px;">
      <div style="width: 10px; height: 10px; border-radius: 50%; background: ${severityColor};"></div>
      <h2 style="margin: 0; color: ${severityColor}; text-transform: uppercase; font-size: 12px; letter-spacing: 2px;">${alert.severity} Alert</h2>
    </div>
    <h1 style="margin: 0 0 8px 0; font-size: 20px; color: #E6EDF3;">${alert.asset}</h1>
    <p style="margin: 0 0 20px 0; color: #8B949E;">${alert.message}</p>
    <div style="background: #0D1117; border-radius: 8px; padding: 12px; margin-bottom: 20px;">
      <p style="margin: 0; font-size: 12px; color: #8B949E;">Site: KG 360 · Chennai</p>
      <p style="margin: 4px 0 0 0; font-size: 12px; color: #8B949E;">Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
      ${alert.ticketId ? `<p style="margin: 4px 0 0 0; font-size: 12px; color: #8B949E;">Ticket: ${alert.ticketId}</p>` : ''}
    </div>
    <a href="${process.env.NEXT_PUBLIC_APP_URL}/alerts" style="display: inline-block; padding: 10px 20px; background: #00C8C8; color: #0D1117; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">View in VantageOS →</a>
    <p style="margin: 20px 0 0 0; font-size: 11px; color: #444D56;">VantageOS · CBRE Facility Intelligence · KG 360, Chennai</p>
  </div>
</body>
</html>`
}
