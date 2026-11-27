'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Lang = 'en' | 'id'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: <T>(en: T, id: T) => T
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-lang')
      if (saved === 'id' || saved === 'en') {
        setLangState(saved)
        document.documentElement.lang = saved
      }
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem('portfolio-lang', next)
    } catch {
      // Ignore storage access errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next
    }
  }

  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en')

  const t = <T,>(en: T, id: T): T => (lang === 'en' ? en : id)

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
