import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFrame } from '@/components/site-frame'
import { LocalizedText } from '@/components/localized-text'
export const metadata: Metadata = { title: 'Contact Purexo Catering Services', description: 'Start a catering enquiry for a wedding, corporate event or family celebration in Pune or PCMC.', alternates: { canonical: '/contact' } }
export default function ContactPage() { return <SiteFrame><main className="wrap min-h-[65vh] py-12 md:py-20"><p className="eyebrow"><LocalizedText text="Contact" /></p><h1 className="display mt-4 max-w-4xl text-5xl text-[#4e374f] md:text-7xl"><LocalizedText text="Tell us what you’re bringing people together for." /></h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#6c5f58]"><LocalizedText text="Business phone, email and WhatsApp details have not yet been verified, so no contact links are shown. You can prepare your event and menu details in the quote flow; this preview will clearly identify the enquiry as unsent." /></p><Link href="/get-a-quote" className="btn-primary mt-8"><LocalizedText text="Start a quote enquiry ↗" /></Link></main></SiteFrame> }
