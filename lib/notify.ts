import 'server-only'

// Emails Usman when someone registers. Uses Resend (https://resend.com/docs/api-reference/emails/send-email).
// Off until RESEND_API_KEY and ALERT_EMAIL are set in the hosting settings.
// Resend's shared sender only delivers to the Resend account's own address, so ALERT_EMAIL must be that address.

export interface Registration {
  name: string
  email: string
  phone: string
  course: string
  details: Record<string, string>
}

/** Sends the alert. Never throws: the registration is already saved by the time this runs. */
export async function alertRegistration(r: Registration) {
  const key = process.env.RESEND_API_KEY
  const to = process.env.ALERT_EMAIL
  if (!key || !to) return

  const name = r.name.replace(/\s+/g, ' ')
  const text = [
    `${name} registered for ${r.course}.`,
    '',
    `WhatsApp: ${r.phone}`,
    `Message them: https://wa.me/${r.phone.replace(/\D/g, '')}`,
    `Email: ${r.email}`,
    ...Object.entries(r.details).map(([k, v]) => `${k}: ${v}`),
    '',
    'All registrations: https://usmankhizar.com/admin',
  ].join('\n')

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'usmankhizar.com <onboarding@resend.dev>',
        to: [to],
        reply_to: r.email,
        subject: `New student: ${name} (${r.course})`,
        text,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error('[notify] alert not sent: Resend responded', res.status)
  } catch (err) {
    console.error('[notify] alert not sent:', err instanceof Error ? err.message : err)
  }
}
