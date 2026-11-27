'use client'

import { ArrowUp } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="font-mono">
          © {year} Muhammad Anugrah ·{' '}
          {t('Best Graduate at the Institute Level, ITH', 'Lulusan Terbaik Tingkat Institusi, ITH')}
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
        >
          <span>{t('Back to top', 'Kembali ke atas')}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  )
}

export default Footer
