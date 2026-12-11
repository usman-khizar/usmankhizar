import { after, NextRequest, NextResponse } from 'next/server'
import { allowHit, canCaptureLeads, captureHomeLead, email as cleanEmail, text } from '@/lib/crm'
import { ipBucket } from '@/lib/client-ip'
import { isDbConfigured } from '@/lib/db'
import { alertRegistration } from '@/lib/notify'
import { goals, levels, modes, times, toInternational } from '@/lib/registration'
import { tracks } from '@/lib/tracks'

const pick = (list: readonly string[], value: unknown) => (typeof value === 'string' && list.includes(value) ? value : null)

/** Course registrations from /training/register. */
export async function POST(req: NextRequest) {
  let data: Record<string, unknown>
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  // Hidden field: people leave it empty, bots fill it in.
  if (data?.company) return NextResponse.json({ ok: true })

  const name = text(data?.name, 120)
  const email = cleanEmail(data?.email)
  const track = tracks.find((t) => t.slug === data?.skill)
  if (!name || !email || !track) {
    return NextResponse.json({ error: 'Please add your name, email, and a course.' }, { status: 400 })
  }
  const phone = toInternational(text(data?.phone, 40) ?? '')
  if (!phone) {
    return NextResponse.json({ error: 'Check your WhatsApp number. Outside Pakistan, start it with + and your country code.' }, { status: 400 })
  }
  if (!canCaptureLeads()) return NextResponse.json({ error: 'Registration is not available right now.' }, { status: 503 })

  const extra = Object.fromEntries(
    Object.entries({
      Level: pick(levels, data?.level),
      Goal: pick(goals, data?.goal),
      'Best time': pick(times, data?.time),
      Format: pick(modes, data?.mode),
      City: text(data?.city, 80),
    }).filter((e): e is [string, string] => e[1] !== null),
  )

  try {
    if (isDbConfigured() && !(await allowHit(ipBucket(req.headers, 'form'), 20, 10))) {
      return NextResponse.json({ error: 'Too many tries. Please wait a few minutes.' }, { status: 429 })
    }
    const saved = await captureHomeLead({
      email,
      name,
      phone,
      interest: `Training: ${track.name}`,
      form: 'training-registration',
      page: '/training/register',
      // GHL workflows listen for training-registered, so keep the name stable.
      tags: ['training-registered', `training-${track.slug}`],
      extra,
    })
    if (!saved) return NextResponse.json({ error: 'Your registration was not saved.' }, { status: 502 })
    // Sent after the response, so a slow email service never keeps the student waiting.
    after(() => alertRegistration({ name, email, phone, course: track.name, details: extra }))
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[register] not saved:', err instanceof Error ? err.message : err)
    return NextResponse.json({ error: 'Your registration was not saved.' }, { status: 502 })
  }
}
