'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { goals, levels, modes, PREFILL_KEY, registrationMessage, times, toInternational, whatsappLink, whatsappNumber } from '@/lib/registration'
import { trackLead } from '@/lib/track'
import { tracks } from '@/lib/tracks'

function Choice({ name, label, options }: { name: string; label: string; options: readonly string[] }) {
  return (
    <div>
      <label htmlFor={`reg-${name}`}>{label}</label>
      <select id={`reg-${name}`} name={name} required defaultValue="">
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

/** Course registration. After it saves, the student sends Usman a ready-written WhatsApp message. */
export default function RegisterForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')
  const [done, setDone] = useState<{ name: string; course: string } | null>(null)

  // Fill in what they already typed in the popup or the waitlist form.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(PREFILL_KEY) ?? 'null')
      for (const field of ['email', 'skill']) {
        const el = formRef.current?.elements.namedItem(field)
        if (typeof saved?.[field] === 'string' && (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) && !el.value) el.value = saved[field]
      }
    } catch {
      // Storage is blocked or empty: they type it again.
    }
  }, [])

  useEffect(() => {
    if (done) doneRef.current?.focus()
  }, [done])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    if (!toInternational(form.phone)) {
      setError('Check your WhatsApp number. Outside Pakistan, start it with + and your country code.')
      setStatus('error')
      return
    }
    setStatus('loading')
    setError('')
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        setError(typeof body?.error === 'string' ? body.error : '')
        throw new Error()
      }
    } catch {
      setError((current) => current || 'Your registration was not saved.')
      setStatus('error')
      return
    }
    try {
      sessionStorage.removeItem(PREFILL_KEY)
    } catch {
      // Nothing to clear.
    }
    trackLead('training-registration')
    setDone({ name: form.name.trim(), course: tracks.find((t) => t.slug === form.skill)?.name ?? 'the training' })
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="reg-done">
        <h2>You&apos;re registered, {done.name.split(/\s+/)[0]}.</h2>
        <p>Course: <strong>{done.course}</strong></p>
        <p><strong>One last step:</strong> message me on WhatsApp so I have your number and can send your class details.</p>
        <a className="reg-wa" href={whatsappLink(registrationMessage(done.name, done.course))} target="_blank" rel="noopener noreferrer">
          Send Me a WhatsApp
        </a>
        <p className="reg-small">The message is already written. Just press send. Or text me on <a href={`tel:+${whatsappNumber.href}`}>{whatsappNumber.label}</a>.</p>
      </div>
    )
  }

  return (
    <form ref={formRef} className="enq reg-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="reg-skill">Which skill do you want to learn?</label>
        <select id="reg-skill" name="skill" required defaultValue="">
          <option value="" disabled>Choose a course</option>
          {tracks.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
        </select>
      </div>
      <div className="enq-row">
        <div>
          <label htmlFor="reg-name">Full name</label>
          <input id="reg-name" name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="reg-phone">WhatsApp number</label>
          <input id="reg-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="03XX XXXXXXX" />
        </div>
      </div>
      <div className="enq-row">
        <div>
          <label htmlFor="reg-email">Email</label>
          <input id="reg-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <label htmlFor="reg-city">City <span>(optional)</span></label>
          <input id="reg-city" name="city" maxLength={80} autoComplete="address-level2" />
        </div>
      </div>
      <div className="enq-row">
        <Choice name="level" label="Your level today" options={levels} />
        <Choice name="goal" label="Your main goal" options={goals} />
      </div>
      <div className="enq-row">
        <Choice name="time" label="Best time for class" options={times} />
        <Choice name="mode" label="How do you want to learn?" options={modes} />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      <button type="submit" className="btn-primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Saving…' : 'Register Free'}
      </button>
      {status === 'error' && (
        <p role="alert" className="enq-error">
          {error} Need help? <a href={whatsappLink('Hi Usman, I want to register for your training but the form did not work.')} target="_blank" rel="noopener noreferrer">WhatsApp me on {whatsappNumber.label}</a>.
        </p>
      )}
      <p className="reg-small">I&apos;ll use your details to contact you about the training. <Link href="/privacy">Privacy policy</Link></p>
    </form>
  )
}
