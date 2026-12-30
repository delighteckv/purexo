'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { menus, type Dish } from '@/lib/site-content'
import { useLanguage } from '@/components/language-provider'
import type { MenuCatalogItem } from '@/lib/menu-content'

const courseNames = ['Welcome & starters', 'Mains', 'Breads & rice', 'Accompaniments', 'Dessert & sweets']
const STORE_KEY = 'purexo-menu-v1'

export function MenuPlanner({ menuItems }: { menuItems: MenuCatalogItem[] }) {
  const { t } = useLanguage()
  const [menuId, setMenuId] = useState(menus[0].id)
  const [diet, setDiet] = useState<'veg' | 'nonveg'>('veg')
  const [dishes, setDishes] = useState<Dish[]>(menus[0].dishes)
  const [custom, setCustom] = useState<Record<string, string>>({})
  const [ready, setReady] = useState(false)
  const activeMenu = useMemo(() => menus.find((menu) => menu.id === menuId) ?? menus[0], [menuId])
  const heroItem = diet === 'nonveg' ? menuItems.find((item) => item.diet === 'nonveg') : undefined
  const menuHeading = diet === 'nonveg' ? t('Non-vegetarian dishes') : t(activeMenu.title)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as { menuId?: string; diet?: 'veg' | 'nonveg'; dishes?: Dish[] }
        if (menus.some((item) => item.id === parsed.menuId) && Array.isArray(parsed.dishes)) {
          const savedDiet = parsed.diet === 'nonveg' ? 'nonveg' : 'veg'
          setMenuId(parsed.menuId!)
          setDiet(savedDiet)
          setDishes(savedDiet === 'veg' ? parsed.dishes.filter((item) => typeof item.name === 'string' && typeof item.course === 'string') : [])
        }
      }
      const requested = new URLSearchParams(window.location.search).get('menu')
      if (requested && menus.some((item) => item.id === requested)) {
        const selected = menus.find((item) => item.id === requested)!
        setMenuId(selected.id)
        setDiet('veg')
        setDishes(selected.dishes)
      }
    } catch { /* Invalid optional local menu data is ignored. */ }
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORE_KEY, JSON.stringify({ menuId, diet, dishes }))
  }, [menuId, diet, dishes, ready])

  function chooseMenu(id: string) {
    const selected = menus.find((menu) => menu.id === id) ?? menus[0]
    setMenuId(id)
    setDishes(diet === 'veg' ? selected.dishes : [])
  }
  function removeDish(index: number) { setDishes((current) => current.filter((_, i) => i !== index)) }
  function addDish(course: string, name: string) {
    const cleanedName = name.trim()
    if (!cleanedName || (diet === 'veg' && /\b(chicken|egg|mutton|fish|prawn|seafood|lamb|meat)\b/i.test(cleanedName)) || dishes.some((dish) => dish.name.toLowerCase() === cleanedName.toLowerCase())) return
    setDishes((current) => [...current, { name: cleanedName, course }])
    setCustom((current) => ({ ...current, [course]: '' }))
  }
  function selectDiet(nextDiet: 'veg' | 'nonveg') {
    setDiet(nextDiet)
    setDishes(nextDiet === 'veg' ? activeMenu.dishes : [])
  }
  function reset() { setMenuId(menus[0].id); setDiet('veg'); setDishes(menus[0].dishes); setCustom({}); window.localStorage.removeItem(STORE_KEY) }

  return <div className="wrap py-8 md:py-14">
    <div className="grid gap-8 md:grid-cols-12 md:items-end"><div className="md:col-span-7"><p className="eyebrow">{t('A menu that feels like yours')}</p><h1 className="display mt-3 text-5xl text-[#4e374f] md:text-7xl">{t('Build your menu.')}</h1><p className="mt-5 max-w-xl text-[#6c5f58]">{t('Choose an occasion to begin, then add or remove dishes. These examples are a starting point, not a fixed package.')}</p></div><div className="md:col-span-5"><label>{t('Choose your menu type first')}</label><div className="grid grid-cols-2 gap-2" role="group" aria-label={t('Choose your menu type')}><button type="button" aria-pressed={diet === 'veg'} onClick={() => selectDiet('veg')} className={`min-h-12 border px-4 text-sm font-semibold transition-colors ${diet === 'veg' ? 'border-[#305342] bg-[#305342] text-[#fbf6ec]' : 'border-[#d8cbb5] bg-transparent text-[#261d1b] hover:bg-[#f4ecdc]'}`}>{t('Vegetarian')}</button><button type="button" aria-pressed={diet === 'nonveg'} onClick={() => selectDiet('nonveg')} className={`min-h-12 border px-4 text-sm font-semibold transition-colors ${diet === 'nonveg' ? 'border-[#4e374f] bg-[#4e374f] text-[#fbf6ec]' : 'border-[#d8cbb5] bg-transparent text-[#261d1b] hover:bg-[#f4ecdc]'}`}>{t('Non-vegetarian')}</button></div><label htmlFor="menu-sample" className="mt-5">{t('Start with a sample')}</label><select id="menu-sample" value={menuId} onChange={(event) => chooseMenu(event.target.value)}>{menus.map((menu) => <option value={menu.id} key={menu.id}>{t(menu.title)}</option>)}</select></div></div>
    <div className="mt-9 grid gap-8 md:grid-cols-12">
      <section className="md:col-span-7" aria-label={t('Sample menu dishes')}>
        <div className="relative mb-7 h-64 md:h-80"><Image src={heroItem?.image ?? activeMenu.image} alt={t(heroItem?.imageAlt ?? activeMenu.imageAlt)} fill sizes="(max-width:768px) 100vw, 58vw" className="object-cover" /></div>
        <p className="eyebrow">{t('Sample menu · subject to confirmation')}</p><h2 className="display mt-2 text-3xl text-[#4e374f]">{menuHeading}</h2>
        {courseNames.map((course) => <div key={course} className="mt-7 border-t border-[#d8cbb5] pt-4"><h3 className="display text-2xl text-[#4e374f]">{t(course)}</h3><ul className="mt-3 space-y-2">{dishes.map((dish, index) => dish.course === course ? <li key={`${dish.name}-${index}`} className="flex items-center justify-between gap-4 border-b border-[#d8cbb5]/70 py-2 text-sm"><span className="flex min-w-0 items-center gap-3"><Image src={menuItems.find((item) => item.title === dish.name)?.image ?? activeMenu.image} alt={t(menuItems.find((item) => item.title === dish.name)?.imageAlt ?? activeMenu.imageAlt)} width={64} height={48} className="size-12 shrink-0 object-cover" /><span>{t(dish.name)}</span></span><button type="button" onClick={() => removeDish(index)} aria-label={`${t('Remove')} ${t(dish.name)}`} className="min-h-11 min-w-11 text-lg text-[#4e374f] hover:text-[#305342]">×</button></li> : null)}</ul>
          <div className="mt-4 grid grid-cols-2 gap-3">{menuItems.filter((item) => item.diet === diet && item.course === course && !dishes.some((dish) => dish.name === item.title)).map((item) => <button type="button" key={item.id} onClick={() => addDish(course, item.title)} className="overflow-hidden border border-[#d8cbb5] bg-[#fbf6ec] text-left transition-colors hover:border-[#f83600] focus-visible:outline-offset-2"><Image src={item.image} alt={t(item.imageAlt)} width={480} height={300} className="h-24 w-full object-cover sm:h-32" /><span className="flex min-h-11 items-center justify-between gap-2 px-3 py-2 text-xs font-semibold sm:text-sm"><span>{t(item.title)}</span><span aria-hidden="true">+</span></span></button>)}</div>
          <form onSubmit={(event) => { event.preventDefault(); addDish(course, custom[course] ?? '') }} className="mt-2 flex gap-2"><label htmlFor={`custom-${course}`} className="sr-only">{t('Add another dish to')} {t(course)}</label><input id={`custom-${course}`} value={custom[course] ?? ''} onChange={(event) => setCustom((current) => ({ ...current, [course]: event.target.value }))} placeholder={t('Add another dish')} className="max-w-sm" /><button className="btn-secondary min-h-12 px-4 text-sm">{t('Add')}</button></form>
        </div>)}
      </section>
      <aside className="h-fit bg-[#f4ecdc] p-5 md:sticky md:top-24 md:col-span-5 md:p-8" aria-live="polite"><p className="eyebrow">{t('Your menu at a glance')}</p><h2 className="display mt-2 text-3xl text-[#4e374f]">{menuHeading}</h2><p className="mt-2 text-xs text-[#6c5f58]">{t('Sample menu · subject to confirmation')}</p><ul className="mt-5 space-y-3">{dishes.length ? dishes.map((dish, index) => <li key={`${dish.name}-${index}`} className="flex justify-between gap-4 border-b border-[#d8cbb5] pb-2 text-sm"><span>{t(dish.name)}</span><span className="text-xs text-[#6c5f58]">{t(dish.course)}</span></li>) : <li className="text-sm text-[#6c5f58]">{t('No dishes yet. Add a dish to begin.')}</li>}</ul><div className="mt-7 flex flex-col gap-3"><Link href={`/get-a-quote?occasion=${encodeURIComponent(activeMenu.occasion)}&menu=${encodeURIComponent(menuId)}`} className="btn-primary">{t('Get a quote for this menu ↗')}</Link><a href="https://wa.me/919765195195?text=Hello%20Purexo%2C%20I%27d%20like%20to%20ask%20about%20catering." target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex min-h-12 items-center justify-center gap-2"><MessageCircle aria-hidden="true" size={18} />WhatsApp</a><button type="button" onClick={reset} className="btn-secondary">{t('Reset menu')}</button><button type="button" onClick={() => window.print()} className="min-h-11 text-sm underline underline-offset-4">{t('Print this menu')}</button></div><p className="mt-4 text-xs leading-relaxed text-[#6c5f58]">{t('Dish selections are saved only in this browser to help you keep planning. No availability or pricing is implied.')}</p></aside>
    </div>
  </div>
}
