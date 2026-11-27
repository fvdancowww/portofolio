'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight, Languages } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const Navigation = () => {
  const { lang, setLang, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { href: '#about', label: t('Overview', 'Ringkasan') },
    { href: '#skills', label: t('Skills', 'Keahlian') },
    { href: '#experience', label: t('Experience', 'Pengalaman') },
    { href: '#projects', label: t('Projects', 'Proyek') },
    { href: '#certifications', label: t('Credentials', 'Sertifikasi') },
    { href: '#contact', label: t('Contact', 'Kontak') },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Hairline scroll progress */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="h-[2px] w-full bg-gradient-to-r from-indigo-400 via-white to-sky-400"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3">
        <nav
          className={`flex items-center justify-between h-14 px-4 rounded-2xl transition-all duration-300 backdrop-blur-xl border ${
            scrolled
              ? 'bg-[#09090d]/85 border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
              : 'bg-white/[0.02] border-white/[0.06]'
          }`}
        >
          {/* Brand mark */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-white text-black font-mono font-bold text-xs flex items-center justify-center group-hover:scale-105 transition-transform">
              MA
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">
              Muhammad Anugrah
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Language Switcher + Resume CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <div
              className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.04] border border-white/10"
              role="group"
              aria-label="Language switcher"
            >
              <Languages className="w-3.5 h-3.5 text-zinc-400 ml-2 mr-1" />
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('id')}
                className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                  lang === 'id' ? 'bg-white text-black font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                ID
              </button>
            </div>

            <a
              href="https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-semibold text-black bg-white rounded-lg hover:bg-zinc-200 transition-colors inline-flex items-center gap-1"
            >
              <span>{t('Resume', 'CV / Resume')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <div className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.04] border border-white/10">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  lang === 'en' ? 'bg-white text-black font-semibold' : 'text-zinc-400'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('id')}
                className={`px-2 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  lang === 'id' ? 'bg-white text-black font-semibold' : 'text-zinc-400'
                }`}
              >
                ID
              </button>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden mt-2 p-3 rounded-2xl bg-[#0b0b10]/95 backdrop-blur-2xl border border-white/10 space-y-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-2 w-full flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-black bg-white rounded-xl"
              >
                <span>{t('Resume / CV', 'Unduh CV / Resume')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navigation
