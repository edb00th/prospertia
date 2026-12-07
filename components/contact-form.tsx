'use client'

import { FormEvent, useState } from 'react'
import { site } from '@/lib/site-content'

const WEB3FORMS_ACCESS_KEY = 'd91b3a49-a4ea-4ed2-a574-10a823014ef9'

export function ContactForm({ labelledBy, audit = false }: { labelledBy: string; audit?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const emailSubject = audit ? 'Commercial Growth Audit enquiry' : 'Prospertia enquiry'
  const emailHref = `mailto:${site.email}?subject=${encodeURIComponent(emailSubject)}`

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...data }),
      })
      const result = await response.json() as { success?: boolean }
      if (!response.ok || !result.success) throw new Error('Web3Forms submission failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const control = audit ? undefined : 'w-full rounded-xl border border-input bg-card px-4 py-3 text-foreground transition focus:border-primary focus:ring-2 focus:ring-primary/20'
  const label = audit ? undefined : 'flex flex-col gap-2 font-semibold'
  const wideLabel = audit ? 'ph-form-wide' : label
  const emailLink = audit ? undefined : 'font-semibold text-primary underline underline-offset-4'

  return (
    <form onSubmit={submit} aria-labelledby={labelledBy} className={audit ? undefined : 'flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-8'}>
      <label className={label}>Full name<input className={control} name="name" required minLength={2} autoComplete="name" /></label>
      <label className={label}>Work email<input className={control} name="email" type="email" required autoComplete="email" /></label>
      <label className={wideLabel}>Company<input className={control} name="company" required autoComplete="organization" /></label>
      <label className={wideLabel}>
        {audit ? 'What would you like the audit to help with?' : 'What would you like help with?'}
        <textarea className={control} name="message" required rows={4} />
      </label>
      <button type="submit" className={audit ? 'ph-button ph-button-primary' : 'w-fit rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground disabled:opacity-60'} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : audit ? 'Send audit enquiry' : 'Send enquiry'}
        {audit && <span className="ph-arrow" aria-hidden="true" />}
      </button>
      <div className={audit ? 'ph-form-wide ph-enquiry-note' : 'text-sm text-muted-foreground'}>
        Prefer email? <a className={emailLink} href={emailHref}>{site.email}</a>
      </div>
      <p role="status" className={audit ? undefined : 'min-h-6 text-sm text-muted-foreground'}>
        {status === 'sent' && 'Thank you. Your enquiry has been sent.'}
        {status === 'error' && <>We couldn’t send your enquiry. Try again or <a className={emailLink} href={emailHref}>{audit ? 'email us about the audit' : 'email us directly'}</a>.</>}
      </p>
    </form>
  )
}
