'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { business, faqs, menus, servicePages } from '@/lib/site-content'
import { useLanguage } from '@/components/language-provider'
import { FeaturedCarousel } from '@/components/featured-carousel'
import type { GalleryItem } from '@/lib/gallery-content'

export function HomePage({ slides }: { slides: GalleryItem[] }) {
  const { t } = useLanguage()
  return <main>
    <FeaturedCarousel slides={slides} />

    <section className="border-y border-[#d8cbb5] bg-[#f4ecdc] py-12 md:py-16">
      <div className="wrap grid gap-6 md:grid-cols-12 md:items-center">
        <p className="eyebrow md:col-span-3">{t('A little about Purexo')}</p>
        <p className="display text-2xl leading-snug text-[#4e374f] md:col-span-9 md:text-3xl">{t(`${business.name} is planning-led catering for weddings, corporate events and family celebrations across Pune and Pimpri-Chinchwad (PCMC), Maharashtra.`)}</p>
      </div>
    </section>

    <section className="wrap py-16 md:py-24" id="services">
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">{t('Gather around')}</p><h2 className="display mt-3 text-4xl text-[#4e374f] md:text-6xl">{t('What are you planning?')}</h2></div><Link href="/services" className="editorial-link text-sm font-semibold">{t('Explore all services ↗')}</Link></div>
      <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-start">
        {servicePages.map((service, index) => <Link key={service.slug} href={`/services/${service.slug}`} className={`group no-underline ${index === 0 ? 'md:col-span-5' : index === 1 ? 'md:col-span-4 md:mt-16' : 'md:col-span-3 md:mt-4'}`}>
          <div className={`relative overflow-hidden ${index === 2 ? 'h-64 md:h-72' : 'h-72 md:h-[390px]'}`}><Image src={menus.find((m) => m.id === service.menuId)!.image} alt={t(menus.find((m) => m.id === service.menuId)!.imageAlt)} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>
          <p className="eyebrow mt-5">0{index + 1} <span className="brass-rule ml-2" /></p><h3 className="display mt-2 text-3xl text-[#4e374f]">{t(service.title)}</h3><p className="mt-2 text-sm leading-relaxed text-[#6c5f58]">{t(service.insight)}</p><span className="mt-4 inline-block text-sm font-bold">{t('Plan this event')} <span aria-hidden="true">↗</span></span>
        </Link>)}
      </div>
    </section>

    <section className="bg-[#4e374f] py-16 text-[#fbf6ec] md:py-24" id="menus">
      <div className="wrap grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5"><p className="eyebrow !text-[#d5b979]">{t('A place to begin')}</p><h2 className="display mt-4 text-4xl md:text-6xl">{t('Start with a menu.')}</h2><p className="mt-5 max-w-md text-[#eee3d3]">{t('A few sample combinations to get ideas moving. Swap a dish, make it your own, then carry your choices into a quote request.')}</p><Link href="/menus" className="btn-secondary mt-7 border-[#d5b979] !text-[#fbf6ec]">{t('Build your menu')} <ArrowUpRight size={16} /></Link></div>
        <div className="relative min-h-[370px] md:col-span-7 md:min-h-[480px]"><Image src="/images/puran-poli-thali.png" alt="Puran poli and brass serving bowl as inspiration for the sample wedding menu" fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover" /><div className="absolute bottom-0 right-0 w-[min(80%,380px)] bg-[#fbf6ec] p-6 text-[#261d1b] md:p-8"><p className="eyebrow">{t('Sample menu · subject to confirmation')}</p><h3 className="display mt-3 text-3xl text-[#4e374f]">{t('Maharashtrian wedding lunch')}</h3><p className="mt-4 text-sm leading-relaxed">{t('Kothimbir vadi · batata bhaji · masale bhaat · mattha · puran poli with katachi amti')}</p><Link href="/menus?menu=wedding" className="editorial-link mt-5 inline-block text-sm font-bold">{t('Take this menu to the planner ↗')}</Link></div></div>
      </div>
    </section>

    <section className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-24" id="approach">
      <div className="md:col-span-4"><p className="eyebrow">{t('Thoughtful options')}</p><h2 className="display mt-3 text-4xl text-[#4e374f] md:text-5xl">{t('A little more ease for the host.')}</h2><p className="mt-5 text-sm leading-relaxed text-[#6c5f58]">{t('Every event runs differently. Talk through the kind of food and service that fits your guests and venue.')}</p></div>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 md:col-span-8">
        {[
          ['Outdoor catering', 'Explore a menu and serving plan suited to an open-air venue and its facilities.'],
          ['Buffets', 'Arrange a self-serve flow that gives guests options and keeps the room moving.'],
          ['Vegetarian selections', 'Build a menu with vegetarian dishes alongside the choices that suit your gathering.'],
          ['Lighter menus', 'Consider smaller plates and fresh accompaniments for daytime events or shorter gatherings.'],
          ['Event planning support', 'Talk through guest flow, serving space and timing as part of the menu conversation.'],
        ] .map(([title, desc]) => <article key={title} className="border-t border-[#f83600] pt-4"><h3 className="display text-2xl text-[#4e374f]">{t(title)}</h3><p className="mt-2 text-sm leading-relaxed text-[#6c5f58]">{t(desc)}</p></article>)}
      </div>
    </section>

    <section className="bg-[#e9dfcd] py-16 md:py-20">
      <div className="wrap"><p className="eyebrow">{t('The simple version')}</p><h2 className="display mt-3 text-4xl text-[#4e374f] md:text-5xl">{t('From first call to first serving.')}</h2><div className="mt-10 grid gap-8 md:grid-cols-3">
        {[
          ['Share the details', 'Tell us what you are planning, when, where and roughly how many guests.'],
          ['Shape the menu', 'Use a sample as a starting point, then discuss dishes and a quote that suit your event.'],
          ['Coordinate the day', 'Agree the setup and service details around your venue, timings and guest flow.'],
        ] .map(([title, desc], i) => <article key={title} className="border-t border-[#f83600] pt-4"><span className="eyebrow">0{i + 1}</span><h3 className="display mt-3 text-3xl text-[#4e374f]">{t(title)}</h3><p className="mt-3 text-sm leading-relaxed text-[#6c5f58]">{t(desc)}</p></article>)}
      </div></div>
    </section>

    <section className="wrap py-16 md:py-24" id="gallery"><div className="flex items-end justify-between gap-4"><div><p className="eyebrow">{t('A taste of the table')}</p><h2 className="display mt-3 text-4xl text-[#4e374f] md:text-6xl">{t('Made to be shared.')}</h2></div><Link className="editorial-link text-sm font-semibold" href="/gallery">{t('View gallery ↗')}</Link></div><div className="mt-9 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {menus.map((menu) => <figure key={menu.id} className="m-0"><div className="relative aspect-[4/3] overflow-hidden"><Image src={menu.image} alt={t(menu.imageAlt)} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div><figcaption className="mt-3 text-sm"><span className="font-semibold">{t(menu.title)}</span><span className="ml-2 text-[#6c5f58]">{t('Sample image')}</span></figcaption></figure>)}
    </div></section>

    <section className="bg-[#f4ecdc] py-16 md:py-20" id="faq"><div className="wrap grid gap-8 md:grid-cols-12"><div className="md:col-span-4"><p className="eyebrow">{t('Good to know')}</p><h2 className="display mt-3 text-4xl text-[#4e374f]">{t('A few first questions.')}</h2></div><div className="space-y-2 md:col-span-8">{faqs.map(([q, a]) => <details key={q} className="border-b border-[#d8cbb5] py-4"><summary className="cursor-pointer font-semibold">{t(q)}</summary><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6c5f58]">{t(a)}</p></details>)}</div></div></section>

    <section className="wrap grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20"><div className="md:col-span-7"><p className="eyebrow">{t('Your celebration starts here')}</p><h2 className="display mt-3 text-4xl text-[#4e374f] md:text-6xl">{t('Tell us what you have in mind.')}</h2><p className="mt-4 max-w-xl text-[#6c5f58]">{t('Start with an occasion, a date or a rough guest count. You can bring your menu choices along, too.')}</p></div><div className="md:col-span-5 md:text-right"><Link className="btn-primary" href="/get-a-quote">{t('Plan a quote')} <ArrowUpRight size={16} /></Link></div></section>
  </main>
}
