// Shared by the registration form (browser) and the server, so no secrets here.

/** Usman's WhatsApp. `href` needs the international number; `label` is how people in Pakistan write it. */
export const whatsappNumber = { href: '923001800230', label: '0300 1800230' }

/** Where the popup and the waitlist form hand an email to the registration page, so it never goes in the URL. */
export const PREFILL_KEY = 'training-prefill'

/**
 * Turns what people type into +countrynumber. Local Pakistani mobiles (03XX XXXXXXX) get +92.
 * Returns null if it can't be a full number.
 */
export function toInternational(value: string): string | null {
  const raw = value.trim()
  const digits = raw.replace(/\D/g, '')
  let full: string
  if (raw.startsWith('+')) full = digits
  else if (digits.startsWith('00')) full = digits.slice(2)
  else if (/^03\d{9}$/.test(digits)) full = `92${digits.slice(1)}`
  else if (/^3\d{9}$/.test(digits)) full = `92${digits}`
  else if (/^92\d{10}$/.test(digits)) full = digits
  else return null
  // People often keep the 0 after the country code: +92 0300...
  full = full.replace(/^920(3\d{9})$/, '92$1')
  return /^[1-9]\d{7,14}$/.test(full) ? `+${full}` : null
}

/** The WhatsApp message the student sends, with everything they typed in the form. */
export function registrationMessage(r: { name: string; course: string; phone: string; email: string }) {
  return [`Hi Usman, I want to join: ${r.course}`, '', `Name: ${r.name}`, `WhatsApp: ${r.phone}`, `Email: ${r.email}`].join('\n')
}

/** Registration page with the course already chosen. */
export const registerHref = (slug: string) => `/training/register?course=${slug}`

export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber.href}?text=${encodeURIComponent(message)}`
}
