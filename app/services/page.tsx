import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteFrame } from '@/components/site-frame'
import { menus, servicePages } from '@/lib/site-content'
import { LocalizedText } from '@/components/localized-text'

export const metadata: Metadata = { title: 'Catering Services in Pune & PCMC', description: 'Explore wedding, corporate and birthday catering planning with Purexo Catering Services in Pune and Pimpri-Chinchwad.', alternates: { canonical: '/services' } }
export default function ServicesPage() {
  return <SiteFrame><main className="wrap py-10 md:py-16"><p className="eyebrow"><LocalizedText text="Ways to gather" /></p><h1 className="display mt-3 max-w-4xl text-5xl text-[#4e374f] md:text-7xl"><LocalizedText text="Catering for the moments people remember." /></h1><p className="mt-5 max-w-2xl text-[#6c5f58]"><LocalizedText text="Explore a few ways to plan a menu and service for the gathering you have in mind. Coverage and menu details are draft content pending confirmation." /></p><div className="mt-10 grid gap-8 md:grid-cols-3">{servicePages.map((service) => { const menu = menus.find((m) => m.id === service.menuId)!; return <article key={service.slug}><Link className="group no-underline" href={`/services/${service.slug}`}><div className="relative h-72 overflow-hidden"><Image src={menu.image} alt={menu.imageAlt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></div><h2 className="display mt-4 text-3xl text-[#4e374f]"><LocalizedText text={service.title} /> ↗</h2></Link><p className="mt-3 text-sm leading-relaxed text-[#6c5f58]"><LocalizedText text={service.answer} /></p></article>})}</div></main></SiteFrame>
}
