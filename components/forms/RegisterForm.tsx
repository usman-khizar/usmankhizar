'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { PREFILL_KEY, registrationMessage, toInternational, whatsappLink, whatsappNumber } from '@/lib/registration'
import { trackLead } from '@/lib/track'
import { tracks } from '@/lib/tracks'

/** Course registration. After it saves, WhatsApp opens with their details written for Usman. */
export default function RegisterForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')
  const [done, setDone] = useState<{ name: string; course: string; link: string } | null>(null)

  // Choose the course they clicked, and fill in what they typed in the popup or the waitlist form.
  useEffect(() => {
    const course = new URLSearchParams(window.location.search).get('course')
    const select = formRef.current?.elements.namedItem('skill')
    if (select instanceof HTMLSelectElement && tracks.some((t) => t.slug === course)) select.value = course!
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
    if (!done) return
    doneRef.current?.focus()
    // A short wait, so they see it was saved before WhatsApp takes over. The button stays if it doesn't open.
    const timer = window.setTimeout(() => window.location.assign(done.link), 1500)
    return () => window.clearTimeout(timer)
  }, [done])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const phone = toInternational(form.phone)
    if (!phone) {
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
    const name = form.name.trim()
    const course = tracks.find((t) => t.slug === form.skill)?.name ?? 'the training'
    setDone({ name, course, link: whatsappLink(registrationMessage({ name, course, phone, email: form.email.trim() })) })
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="reg-done">
        <h2>You&apos;re registered, {done.name.split(/\s+/)[0]}.</h2>
        <p>Course: <strong>{done.course}</strong></p>
        <p><strong>One last step:</strong> WhatsApp is opening with your details filled in. Press send, and I&apos;ll reply there.</p>
        <a className="reg-wa" href={done.link}>
          Open WhatsApp
        </a>
        <p className="reg-small">Didn&apos;t open? Tap the button, or text me on <a href={`tel:+${whatsappNumber.href}`}>{whatsappNumber.label}</a>.</p>
      </div>
    )
  }

  return (
    <form ref={formRef} className="enq reg-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="reg-skill">Your course</label>
        <select id="reg-skill" name="skill" required defaultValue="">
          <option value="" disabled>Choose a course</option>
          {tracks.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="reg-name">Your name</label>
        <input id="reg-name" name="name" required maxLength={120} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="reg-phone">WhatsApp number</label>
        <input id="reg-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="03XX XXXXXXX" />
      </div>
      <div>
        <label htmlFor="reg-email">Email</label>
        <input id="reg-email" name="email" type="email" required autoComplete="email" />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      <button type="submit" className="btn-primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Saving…' : 'Register on WhatsApp'}
      </button>
      {status === 'error' && (
        <p role="alert" className="enq-error">
          {error} Need help? <a href={whatsappLink('Hi Usman, I want to register for your training but the form did not work.')} target="_blank" rel="noopener noreferrer">WhatsApp me on {whatsappNumber.label}</a>.
        </p>
      )}
      <p className="reg-small">Saves your details, then opens WhatsApp so you can send them to me. <Link href="/privacy">Privacy policy</Link></p>
    </form>
  )
}
