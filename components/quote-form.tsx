'use client'

import { useEffect, useState } from 'react'
import { menus, type Occasion } from '@/lib/site-content'
import { useLanguage } from '@/components/language-provider'

type FormState = { occasion: string; date: string; flexible: boolean; guests: string; area: string; serviceStyle: string; dietary: string; budget: string; notes: string; name: string; phone: string; email: string; permission: boolean }
const initial: FormState = { occasion: 'Wedding', date: '', flexible: false, guests: '', area: '', serviceStyle: '', dietary: '', budget: '', notes: '', name: '', phone: '+91 ', email: '', permission: false }
function kolkataToday() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) }

export function QuoteForm() {
  const { t } = useLanguage()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>(initial)
  const [menuTitle, setMenuTitle] = useState('')
  const [dishSummary, setDishSummary] = useState<string[]>([])
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [showUnsent, setShowUnsent] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const menu = menus.find((item) => item.id === params.get('menu'))
    if (menu) { setForm((current) => ({ ...current, occasion: menu.occasion })); setMenuTitle(menu.title) }
    try {
      const saved = window.localStorage.getItem('purexo-menu-v1')
      if (saved) {
        const parsed = JSON.parse(saved) as { dishes?: { name: string; course: string }[]; menuId?: string }
        const chosen = menus.find((item) => item.id === parsed.menuId)
        if (chosen && !menu) setMenuTitle(chosen.title)
        if (Array.isArray(parsed.dishes)) setDishSummary(parsed.dishes.filter((dish) => typeof dish.name === 'string').map((dish) => `${dish.course}: ${dish.name}`))
      }
    } catch { /* Ignore invalid optional menu selections. */ }
  }, [])
  function update<K extends keyof FormState>(key: K, value: FormState[K]) { setForm((current) => ({ ...current, [key]: value })) }
  function validateFirst() {
    if (!form.occasion) return 'Choose an occasion.'
    if (!form.flexible && form.date && form.date < kolkataToday()) return 'Choose a date today or later, or select Date flexible.'
    if (!form.flexible && !form.date) return 'Choose an event date or select Date flexible.'
    if (!/^\d+$/.test(form.guests) || Number(form.guests) < 1 || Number(form.guests) > 100000) return 'Enter an approximate guest count between 1 and 100,000.'
    if (form.area.trim().length < 2 || form.area.length > 120) return 'Enter the venue area (2–120 characters).'
    if (form.budget && (!/^\d+$/.test(form.budget) || Number(form.budget) > 1000000)) return 'Enter a valid optional budget per person in rupees.'
    return ''
  }
  function next() { const issue = validateFirst(); setError(issue ? t(issue) : ''); if (!issue) { setStep(2); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }) } }
  function buildDraft() {
    return [
      t('Purexo Catering Services — quote enquiry (not yet sent)'),
      `${t('Occasion')}: ${t(form.occasion)}`,
      `${t('Event date')}: ${form.flexible ? t('Date flexible') : form.date}`,
      `${t('Approximate guest count')}: ${form.guests}`,
      `${t('Venue area')}: ${form.area.trim()}`,
      form.serviceStyle && `${t('Service style')}: ${form.serviceStyle}`,
      form.dietary && `${t('Dietary requests')}: ${form.dietary.trim()}`,
      form.budget && `${t('Budget per person in ₹')}: ₹${form.budget}`,
      menuTitle && `${t('Menu:')} ${t(menuTitle)}`,
      dishSummary.length > 0 && `${t('Dish ideas')}:\n${dishSummary.map((item) => `- ${t(item)}`).join('\n')}`,
      `${t('Your name')}: ${form.name.trim()}`,
      `${t('Phone number')}: ${form.phone.trim()}`,
      form.email && `${t('Email')}: ${form.email.trim()}`,
    ].filter(Boolean).join('\n')
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('')
    if (busy) return
    if (!form.name.trim() || form.name.trim().length > 120) { setError(t('Enter your name (up to 120 characters).')); return }
    if (!/^\+91\s?[6-9]\d{9}$/.test(form.phone.trim())) { setError(t('Enter a valid Indian mobile number beginning with +91.')); return }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError(t('Enter a valid email address or leave it blank.')); return }
    if (!form.permission) { setError(t('Please confirm that Purexo may contact you about this enquiry.')); return }
    setBusy(true)
    try {
      await navigator.clipboard.writeText(buildDraft())
      setCopied(true)
    } catch { setCopied(false) }
    setShowUnsent(true)
    setBusy(false)
  }
  return <div className="wrap max-w-4xl py-10 md:py-16">
    <p className="eyebrow">{t('A few details to get started')}</p><h1 className="display mt-3 text-5xl text-[#4e374f] md:text-7xl">{t('Let’s plan your gathering.')}</h1>
    <div className="mt-8 flex items-center gap-3" aria-label={`${t('Step')} ${step} ${t('of')} 2`}><span className={`h-1 flex-1 ${step === 1 ? 'bg-[#4e374f]' : 'bg-[#f83600]'}`} /><span className={`h-1 flex-1 ${step === 2 ? 'bg-[#4e374f]' : 'bg-[#d8cbb5]'}`} /><span className="ml-2 text-sm font-semibold">{t('Step')} {step} {t('of')} 2</span></div>
    <form onSubmit={submit} className="mt-8" noValidate>
      {step === 1 ? <section className="grid gap-5 sm:grid-cols-2" aria-labelledby="event-details-heading"><h2 id="event-details-heading" className="display text-3xl text-[#4e374f] sm:col-span-2">{t('About the event')}</h2>
        <div><label htmlFor="occasion">{t('Occasion')}</label><select id="occasion" value={form.occasion} onChange={(e) => update('occasion', e.target.value as Occasion)}><option value="Wedding">{t('Wedding')}</option><option value="Corporate event">{t('Corporate event')}</option><option value="Birthday & family celebration">{t('Birthday & family celebration')}</option></select></div>
        <div><label htmlFor="date">{t('Event date')}</label><input id="date" type="date" min={kolkataToday()} disabled={form.flexible} value={form.date} onChange={(e) => update('date', e.target.value)} /></div>
        <label className="flex min-h-11 items-center gap-3 sm:col-span-2"><input type="checkbox" className="h-5 min-h-5 w-5" checked={form.flexible} onChange={(e) => { update('flexible', e.target.checked); if (e.target.checked) update('date', '') }} />{t('Date flexible')}</label>
        <div><label htmlFor="guests">{t('Approximate guest count')}</label><input id="guests" type="number" min="1" max="100000" inputMode="numeric" placeholder={t('For example, 120')} value={form.guests} onChange={(e) => update('guests', e.target.value)} /></div>
        <div><label htmlFor="area">{t('Venue area')}</label><input id="area" maxLength={120} placeholder={t('Pune, PCMC or nearby area')} value={form.area} onChange={(e) => update('area', e.target.value)} /></div>
        <div><label htmlFor="style">{t('Service style')} <span className="font-normal text-[#6c5f58]">{t('(optional)')}</span></label><select id="style" value={form.serviceStyle} onChange={(e) => update('serviceStyle', e.target.value)}><option value="">{t('Not sure yet')}</option><option>{t('Seated meal')}</option><option>{t('Buffet')}</option><option>{t('Outdoor catering')}</option><option>{t('Other / discuss')}</option></select></div>
        <div><label htmlFor="dietary">{t('Dietary requests')} <span className="font-normal text-[#6c5f58]">{t('(optional)')}</span></label><input id="dietary" maxLength={300} value={form.dietary} onChange={(e) => update('dietary', e.target.value)} /></div>
        <div><label htmlFor="budget">{t('Budget per person in ₹')} <span className="font-normal text-[#6c5f58]">{t('(optional)')}</span></label><input id="budget" type="number" inputMode="numeric" min="0" max="1000000" value={form.budget} onChange={(e) => update('budget', e.target.value)} /></div>
        <div><label htmlFor="notes">{t('Anything else?')} <span className="font-normal text-[#6c5f58]">{t('(optional)')}</span></label><textarea id="notes" maxLength={1000} value={form.notes} onChange={(e) => update('notes', e.target.value)} /></div>
        <div className="flex items-end"><button type="button" onClick={next} className="btn-primary w-full">{t('Continue to your details ↗')}</button></div>
      </section> : <section className="grid gap-5 sm:grid-cols-2" aria-labelledby="contact-details-heading"><h2 id="contact-details-heading" className="display text-3xl text-[#4e374f] sm:col-span-2">{t('How can we reach you?')}</h2>
        <div><label htmlFor="name">{t('Your name')}</label><input autoComplete="name" id="name" maxLength={120} required value={form.name} onChange={(e) => update('name', e.target.value)} /></div>
        <div><label htmlFor="phone">{t('Phone number')}</label><input autoComplete="tel" id="phone" inputMode="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} aria-describedby="phone-help" /><p id="phone-help" className="mt-1 text-xs text-[#6c5f58]">{t('India country code +91 is prefilled.')}</p></div>
        <div className="sm:col-span-2"><label htmlFor="email">{t('Email')} <span className="font-normal text-[#6c5f58]">{t('(optional)')}</span></label><input autoComplete="email" id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} /></div>
        <div className="bg-[#f4ecdc] p-5 sm:col-span-2"><p className="eyebrow">{t('Enquiry summary')}</p><p className="mt-3 text-sm"><strong>{t(form.occasion)}</strong> · {form.flexible ? t('Date flexible') : form.date || t('Date not selected')} · {form.guests || '—'} {t('guests')} · {form.area || t('Venue area not added')}</p>{menuTitle && <p className="mt-2 text-sm">{t('Menu:')} {menuTitle}</p>}<ul className="mt-2 max-h-40 overflow-auto text-sm">{dishSummary.map((dish) => <li key={dish}>{dish}</li>)}</ul><button type="button" onClick={() => setStep(1)} className="mt-3 min-h-11 text-sm font-semibold underline underline-offset-4">{t('Edit event details and menu')}</button></div>
        <label className="flex items-start gap-3 sm:col-span-2"><input type="checkbox" className="mt-1 h-5 min-h-5 w-5 shrink-0" checked={form.permission} onChange={(e) => update('permission', e.target.checked)} /><span className="text-sm font-normal">{t('I agree that Purexo may contact me about this enquiry. Read the')} <a className="underline" href="/privacy">{t('privacy notice')}</a>.</span></label>
        <div className="sm:col-span-2"><button disabled={busy} className="btn-primary w-full disabled:opacity-60" type="submit">{busy ? t('Preparing enquiry…') : t('Request my quote')}</button><p className="mt-3 text-xs leading-relaxed text-[#6c5f58]">{t('This preview does not send or store enquiries. Your information is only used to prepare a draft if you choose to copy it.')}</p></div>
      </section>}
      {error && <p role="alert" className="mt-5 border-l-2 border-[#4e374f] bg-[#f4ecdc] p-3 text-sm">{error}</p>}
    </form>
    {showUnsent && <div role="status" className="mt-6 border border-[#f83600] bg-[#f4ecdc] p-5"><h2 className="display text-2xl text-[#4e374f]">{t('Your enquiry has not been sent.')}</h2><p className="mt-2 text-sm leading-relaxed">{t('No verified business inbox or WhatsApp number is configured yet.')} {copied ? t('A draft was copied to your clipboard.') : t('Copy the enquiry below and send it directly once the owner confirms contact details.')} {t('This is not a booking confirmation.')}</p><textarea aria-label={t('Enquiry draft, not sent')} className="mt-4" readOnly value={buildDraft()} /><button type="button" className="btn-secondary mt-3 w-full" onClick={async () => { try { await navigator.clipboard.writeText(buildDraft()); setCopied(true) } catch { setCopied(false) } }}>{copied ? t('Copy again') : t('Copy enquiry')}</button></div>}
  </div>
}
