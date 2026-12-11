'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { PREFILL_KEY } from '@/lib/registration'
import { trackLead } from '@/lib/track'

/** Popup step one: saves the email, then opens the registration page with it filled in. */
export default function TrainingEmailForm({ onDone }: { onDone: () => void }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const email = form.get('email')
    setLoading(true)
    try {
      sessionStorage.setItem(PREFILL_KEY, JSON.stringify({ email }))
    } catch {
      // They type the email again on the next page.
    }
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company: form.get('company'), list: 'training', page: window.location.pathname }),
      })
      if (res.ok) trackLead('training-popup')
    } catch {
      // The registration page saves the email again, so a failure here should not stop them.
    }
    onDone()
    router.push('/training/register')
  }

  return (
    <form className="lead-email" onSubmit={handleSubmit}>
      <label htmlFor="lead-training-email">Your email</label>
      <input id="lead-training-email" type="email" name="email" required autoComplete="email" placeholder="you@email.com" />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      <button type="submit" className="home-btn" disabled={loading}>{loading ? 'One second…' : 'Save My Seat'}</button>
    </form>
  )
}
