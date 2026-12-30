'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const links = [['Services', '/services'], ['Menus', '/menus'], ['Gallery', '/gallery'], ['About', '/about'], ['Contact', '/contact']]

export function SiteHeader() {
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <>
    <header className="sticky top-0 z-40 border-b border-[#d8cbb5]/70 bg-[#fbf6ec]/95 backdrop-blur-sm">
      <div className="wrap flex min-h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label={language === 'mr' ? 'Purexo केटरिंग सेवांचे मुख्यपृष्ठ' : 'Purexo Group home'} className="shrink-0 leading-none no-underline">
          <img src="/images/purexo-group-logo.svg" alt="Purexo Group — Excellence Meets Divine Care" className="h-11 w-auto max-w-[152px] object-contain sm:max-w-[190px]" />
        </Link>
        <nav aria-label={language === 'mr' ? 'मुख्य नेव्हिगेशन' : 'Main navigation'} className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => <Link className="text-sm font-medium no-underline hover:text-[#f83600]" href={href} key={href}>{t(label)}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <label htmlFor="site-language" className="sr-only">Language / भाषा</label>
          <select id="site-language" value={language} onChange={(event) => setLanguage(event.target.value as 'en' | 'mr')} className="min-h-11 w-auto border-[#f83600] bg-transparent px-2 text-sm" aria-label="Language / भाषा">
            <option value="en">EN</option><option value="mr">मराठी</option>
          </select>
          <Link href="/get-a-quote" className="btn-primary min-h-11 px-4 text-sm">{t('Get a quote')} <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <nav aria-label={language === 'mr' ? 'मोबाइल नेव्हिगेशन' : 'Mobile navigation'} className="wrap flex gap-5 overflow-x-auto pb-3 text-xs lg:hidden">
        {links.map(([label, href]) => <Link className="shrink-0 no-underline" href={href} key={href}>{t(label)}</Link>)}
      </nav>
    </header>
    {scrolled && pathname === '/' && <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-[#d8cbb5] bg-[#fbf6ec]/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-lg backdrop-blur-sm md:hidden"><span className="text-sm font-semibold">{language === 'mr' ? 'सोहळ्याचे नियोजन सुरू आहे?' : 'Planning a gathering?'}</span><Link className="btn-primary min-h-11" href="/get-a-quote">{t('Get a quote')} <span aria-hidden="true">↗</span></Link></div>}
    {pathname !== '/menus' && <a href="https://wa.me/919765195195?text=Hello%20Purexo%2C%20I%27d%20like%20to%20ask%20about%20catering." target="_blank" rel="noopener noreferrer" aria-label={language === 'mr' ? 'व्हॉट्सअॅपवर Purexo शी संपर्क करा' : 'Chat with Purexo on WhatsApp'} className={`fixed right-4 z-30 inline-flex min-h-12 items-center gap-2 border border-[#305342] bg-[#305342] px-4 text-sm font-semibold text-[#fbf6ec] shadow-lg transition-colors hover:bg-[#4e374f] md:right-6 ${scrolled && pathname === '/' ? 'bottom-24' : 'bottom-6'}`}><MessageCircle aria-hidden="true" size={18} />WhatsApp</a>}
  </>
}
