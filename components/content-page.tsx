'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { business, menus } from '@/lib/site-content'
import { useLanguage } from '@/components/language-provider'

type Section = { title: string; body: string }
export function ContentPage({ eyebrow, title, intro, sections, image, imageAlt, cta = 'Plan your event', href = '/get-a-quote', faq, menuId }: { eyebrow: string; title: string; intro: string; sections: Section[]; image?: string; imageAlt?: string; cta?: string; href?: string; faq?: readonly (readonly [string, string])[]; menuId?: string }) {
  const { t, language } = useLanguage()
  const sample = menus.find((menu) => menu.id === menuId)
  return <main className="wrap min-h-[65vh] py-10 md:py-16">
    <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#6c5f58]"><Link className="underline underline-offset-4" href="/">{t('Home')}</Link><span aria-hidden="true"> / </span><span>{t(eyebrow)}</span></nav>
    <div className="grid gap-8 md:grid-cols-12 md:items-center">
      <div className={image ? 'md:col-span-6' : 'md:col-span-9'}><p className="eyebrow">{t(eyebrow)} · {language === 'mr' ? 'पुणे आणि PCMC' : `${business.serviceArea[0]} & PCMC`}</p><h1 className="display mt-4 text-5xl text-[#4e374f] md:text-7xl">{t(title)}</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#554743]">{t(intro)}</p><Link href={href} className="btn-primary mt-7">{t(cta)} <ArrowUpRight size={16} /></Link></div>
      {image && <div className="relative h-[320px] overflow-hidden md:col-span-6 md:h-[460px]"><Image src={image} alt={imageAlt ? t(imageAlt) : ''} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" /></div>}
    </div>
    {sample && <section className="mt-14 grid gap-8 border-y border-[#d8cbb5] py-8 md:grid-cols-12 md:items-start"><div className="md:col-span-4"><p className="eyebrow">{t('Sample menu · subject to confirmation')}</p><h2 className="display mt-2 text-3xl text-[#4e374f]">{t(sample.title)}</h2><Link className="editorial-link mt-4 inline-block text-sm font-semibold" href={`/menus?menu=${sample.id}`}>{t('Edit this menu ↗')}</Link></div><ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 md:col-span-8">{sample.dishes.map((dish) => <li key={dish.name} className="border-b border-[#d8cbb5] py-2 text-sm"><span className="font-semibold">{t(dish.name)}</span><span className="block text-xs text-[#6c5f58]">{t(dish.course)}</span></li>)}</ul></section>}
    <section className="grid gap-8 py-12 md:grid-cols-12 md:py-16"><div className="md:col-span-4"><p className="eyebrow">{t('Planning notes')}</p><h2 className="display mt-2 text-3xl text-[#4e374f]">{t('The details that make a difference.')}</h2></div><div className="space-y-8 md:col-span-8">{sections.map((section) => <article key={section.title} className="border-t border-[#f83600] pt-4"><h3 className="display text-2xl text-[#4e374f]">{t(section.title)}</h3><p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#554743]">{t(section.body)}</p></article>)}</div></section>
    {faq && <section className="border-t border-[#d8cbb5] py-10"><h2 className="display text-3xl text-[#4e374f]">{t('Questions people ask')}</h2><div className="mt-5 space-y-2">{faq.map(([q, a]) => <details key={q} className="border-b border-[#d8cbb5] py-4"><summary className="cursor-pointer font-semibold">{t(q)}</summary><p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#6c5f58]">{t(a)}</p></details>)}</div></section>}
    <section className="my-8 bg-[#4e374f] px-6 py-10 text-[#fbf6ec] md:px-12"><p className="eyebrow !text-[#d5b979]">{t('Start a conversation')}</p><h2 className="display mt-3 text-3xl md:text-4xl">{t('Tell us what you’re bringing people together for.')}</h2><p className="mt-3 max-w-2xl text-sm text-[#eee3d3]">{t('Explore a sample, adjust the dishes and carry your choices into a quote request.')}</p><Link href={href} className="btn-secondary mt-6 border-[#d5b979] !text-[#fbf6ec]">{t(cta)} <ArrowUpRight size={16} /></Link></section>
  </main>
}
