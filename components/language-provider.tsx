'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translate, type SiteLanguage } from '@/lib/site-translations'

type LanguageContextValue = { language: SiteLanguage; setLanguage: (language: SiteLanguage) => void; t: (text: string) => string }
const LanguageContext = createContext<LanguageContextValue>({ language: 'en', setLanguage: () => {}, t: (text) => text })
const LANGUAGE_KEY = 'purexo-language'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<SiteLanguage>('en')
  useEffect(() => {
    const saved = window.localStorage.getItem(LANGUAGE_KEY)
    if (saved === 'mr') setLanguageState('mr')
  }, [])
  useEffect(() => {
    document.documentElement.lang = language === 'mr' ? 'mr-IN' : 'en-IN'
  }, [language])
  const setLanguage = (next: SiteLanguage) => {
    window.localStorage.setItem(LANGUAGE_KEY, next)
    setLanguageState(next)
  }
  const value = useMemo(() => ({ language, setLanguage, t: (text: string) => translate(text, language) }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
