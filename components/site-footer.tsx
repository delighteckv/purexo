'use client'

import Link from 'next/link'
import { business } from '@/lib/site-content'
import { useLanguage } from '@/components/language-provider'

export function SiteFooter() {
  const { t, language } = useLanguage()
  return <footer className="bg-[#4e374f] text-[#fbf6ec]">
    <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:gap-6 md:py-20">
      <div className="md:col-span-5">
        <img src="/images/purexo-group-logo-inverted.svg" alt="Purexo Group — Excellence Meets Divine Care" className="h-16 w-auto max-w-[240px] object-contain" />
        <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#f0e7d9]">{t('Thoughtful food and practical planning for weddings, workdays and family celebrations.')}</p>
      </div>
      <div className="grid grid-cols-2 gap-8 md:col-span-4">
        <div><p className="eyebrow !text-[#d5b979]">{t('Explore')}</p><ul className="mt-4 space-y-3 text-sm"><li><Link href="/services">{t('Services')}</Link></li><li><Link href="/menus">{t('Menu planner')}</Link></li><li><Link href="/gallery">{t('Gallery')}</Link></li><li><Link href="/about">{t('About')}</Link></li></ul></div>
        <div><p className="eyebrow !text-[#d5b979]">{t('Plan')}</p><ul className="mt-4 space-y-3 text-sm"><li><Link href="/service-areas">{t('Service areas')}</Link></li><li><Link href="/get-a-quote">{t('Get a quote')}</Link></li><li><Link href="/contact">{t('Contact')}</Link></li><li><Link href="/privacy">{t('Privacy')}</Link></li></ul></div>
      </div>
      <div className="md:col-span-3"><p className="eyebrow !text-[#d5b979]">{t('Proposed service area')}</p><p className="mt-4 text-sm leading-relaxed">{language === 'mr' ? 'पुणे आणि पिंपरी-चिंचवड, महाराष्ट्र' : `${business.serviceArea.slice(0, 2).join(' and ')}, Maharashtra`}</p></div>
    </div>
    <div className="border-t border-[#fbf6ec]/20"><div className="wrap flex flex-col gap-2 py-5 text-xs text-[#ddceb2] sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Purexo Catering Services</span><span>{t('Sample menus and service details are drafts pending confirmation.')}</span></div></div>
  </footer>
}
