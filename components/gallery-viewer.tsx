'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/components/language-provider'
import type { GalleryItem, GalleryCategory } from '@/lib/gallery-content'

export function GalleryViewer({ items: galleryItems }: { items: GalleryItem[] }) {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const categories: Array<'All' | GalleryCategory> = ['All', 'Wedding', 'Corporate event', 'Birthday & family celebration', 'Food & service']
  const items = galleryItems.filter((item) => filter === 'All' || item.category === filter)
  function move(direction: number) { if (openIndex !== null) setOpenIndex((openIndex + direction + items.length) % items.length) }
  useEffect(() => {
    if (openIndex === null) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpenIndex(null); if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openIndex, items.length])
  return <>
    <div className="mt-8 flex flex-wrap gap-2" aria-label={t('Filter gallery by occasion')}>{categories.map((category) => <button key={category} type="button" onClick={() => { setFilter(category); setOpenIndex(null) }} aria-pressed={filter === category} className={`min-h-11 border px-4 text-sm ${filter === category ? 'border-[#4e374f] bg-[#4e374f] text-[#fbf6ec]' : 'border-[#f83600] text-[#4e374f]'}`}>{t(category)}</button>)}</div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">{items.map((item, index) => <figure key={item.id}><button type="button" onClick={() => setOpenIndex(index)} className="group block w-full text-left"><span className="relative block aspect-[4/3] overflow-hidden"><Image src={item.image} alt={t(item.imageAlt)} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /></span><span className="mt-3 block font-semibold">{t(item.title)}</span><span className="block text-xs text-[#6c5f58]">{t('Sample imagery · not a record of past events')}</span></button></figure>)}</div>
    {openIndex !== null && items[openIndex] && <div role="dialog" aria-modal="true" aria-label={`${t('Image:')} ${t(items[openIndex].title)}`} className="fixed inset-0 z-50 flex items-center justify-center bg-[#261d1b]/95 p-4" onClick={() => setOpenIndex(null)}><div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}><div className="flex justify-end gap-3 pb-3"><button type="button" onClick={() => move(-1)} aria-label={t('Previous image')} className="min-h-11 min-w-11 border border-[#fbf6ec] text-[#fbf6ec]">←</button><button ref={closeRef} type="button" onClick={() => setOpenIndex(null)} aria-label={t('Close image viewer')} className="min-h-11 min-w-11 border border-[#fbf6ec] text-[#fbf6ec]">×</button><button type="button" onClick={() => move(1)} aria-label={t('Next image')} className="min-h-11 min-w-11 border border-[#fbf6ec] text-[#fbf6ec]">→</button></div><div className="relative aspect-[4/3] max-h-[75vh]"><Image src={items[openIndex].image} alt={t(items[openIndex].imageAlt)} fill sizes="90vw" className="object-contain" /></div><p className="mt-3 text-center text-sm text-[#fbf6ec]">{t(items[openIndex].title)} · {t('Sample imagery · not a record of past events')}</p></div></div>}
  </>
}
