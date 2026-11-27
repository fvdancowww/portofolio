'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Award, MapPin } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const SpatialCanvas5D = dynamic(() => import('./SpatialCanvas5D'), { ssr: false })

const HeroSection = () => {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Editorial Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Best Institute Graduate Spotlight Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-400/25 shimmer-badge text-xs text-zinc-200">
              <Award className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
              <span className="font-medium">
                {t(
                  'Best Graduate at the Institute Level · GPA 3.84/4.00',
                  'Lulusan Terbaik Tingkat Institusi · IPK 3.84/4.00'
                )}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Muhammad{' '}
                <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                  Anugrah
                </span>
              </h1>
              <p className="text-sm sm:text-base font-mono text-indigo-300/90 tracking-wide">
                {t(
                  'AI Engineer · Full-Stack Developer · Database Architect',
                  'AI Engineer · Full-Stack Developer · Arsitek Basis Data'
                )}
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t(
                <>
                  Computer Science graduate from{' '}
                  <span className="text-zinc-200 font-medium">Institut Teknologi BJ Habibie</span>{' '}
                  building production AI models, full-stack platforms, and normalized data systems.
                </>,
                <>
                  Lulusan Ilmu Komputer dari{' '}
                  <span className="text-zinc-200 font-medium">Institut Teknologi BJ Habibie</span>{' '}
                  yang membangun sistem AI, aplikasi full-stack, dan arsitektur basis data terstruktur.
                </>
              )}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <motion.a
                href="https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.16)]"
              >
                <Download className="w-4 h-4" />
                <span>{t('Download CV', 'Unduh CV')}</span>
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-white text-sm font-medium hover:bg-white/[0.08] transition-colors inline-flex items-center gap-2"
              >
                <span>{t('View Projects', 'Lihat Proyek')}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>

            {/* Minimal Meta & Social Row */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                Parepare, Indonesia
              </span>
              <span className="text-zinc-700">|</span>
              <div className="flex items-center gap-2">
                {[
                  { icon: Github, href: 'https://github.com/nugecakep', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/muhmmdanugrah', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:muhmmdanugrahh@gmail.com', label: 'Email' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/25 transition-colors"
                  >
                    <s.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 5D Interactive Spatial Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-radial from-indigo-500/15 via-transparent to-transparent blur-3xl pointer-events-none" />
            <SpatialCanvas5D className="w-full h-full cursor-grab active:cursor-grabbing" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
