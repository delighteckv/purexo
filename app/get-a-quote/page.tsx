import type { Metadata } from 'next'
import { QuoteForm } from '@/components/quote-form'
import { SiteFrame } from '@/components/site-frame'
export const metadata: Metadata = { title: 'Request a Catering Quote in Pune', description: 'Share your occasion, date, guest count, venue area and menu ideas to prepare a catering quote enquiry.', alternates: { canonical: '/get-a-quote' } }
export default function QuotePage() { return <SiteFrame><main><QuoteForm /></main></SiteFrame> }
