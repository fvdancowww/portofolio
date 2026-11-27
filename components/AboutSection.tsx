'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, FolderGit2, CheckCircle2, Trophy } from 'lucide-react'
import ProfileImage from './ProfileImage'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const AboutSection = () => {
  const { t } = useLanguage()

  const metrics = [
    {
      icon: Trophy,
      value: t('Best Graduate', 'Lulusan Terbaik'),
      label: t('Institute Level (ITH)', 'Tingkat Institusi (ITH)'),
      sub: t('Valedictorian · Top Academic Honor', 'Penghargaan Akademik Tertinggi'),
      highlight: true,
    },
    {
      icon: GraduationCap,
      value: '3.84 / 4.00',
      label: t('Cumulative GPA', 'IPK Kumulatif'),
      sub: t('B.Sc. Computer Science (2022–2026)', 'S1 Ilmu Komputer (2022–2026)'),
    },
    {
      icon: FolderGit2,
      value: '14+',
      label: t('Delivered Projects', 'Proyek Terselesaikan'),
      sub: t('AI, Full-Stack & Mobile Systems', 'AI, Full-Stack & Aplikasi Mobile'),
    },
    {
      icon: CheckCircle2,
      value: '27 · 9',
      label: t('Certs & Honors', 'Sertifikasi & Prestasi'),
      sub: t('Google, IBM, BNSP & National Medals', 'Google, IBM, BNSP & Medali Nasional'),
    },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
            {t('01 / Overview', '01 / Ringkasan')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            {t('Profile at a Glance', 'Profil Singkat')}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <SpatialCard className="p-6 h-full flex flex-col justify-between gap-6">
              <div className="flex items-center gap-5">
                <ProfileImage size={104} className="shrink-0" />
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-200 text-[11px] font-medium">
                    <Award className="w-3 h-3" />
                    <span>{t('Best Institute Graduate', 'Lulusan Terbaik Institusi')}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    Muhammad Anugrah
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {t(
                      'B.Sc. Computer Science · Institut Teknologi BJ Habibie',
                      'S1 Ilmu Komputer · Institut Teknologi BJ Habibie'
                    )}
                  </p>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {t(
                  <>
                    Graduated as <span className="text-white font-medium">Best Graduate at the Institute Level</span>{' '}
                    (GPA 3.84/4.00). Experienced across government systems, Edge AI, full-stack web/mobile engineering, and database architecture.
                  </>,
                  <>
                    Lulus sebagai <span className="text-white font-medium">Lulusan Terbaik Tingkat Institusi</span>{' '}
                    (IPK 3.84/4.00). Berpengalaman pada sistem pemerintahan, Edge AI, pengembangan web/mobile full-stack, dan arsitektur basis data.
                  </>
                )}
              </p>

              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-2 text-[11px] font-mono text-zinc-400">
                <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
                  {t('Ex-President, BEM ITH', 'Mantan Presiden BEM ITH')}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
                  Lead DB Engineer, BAPPEDA
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
                  {t('Lab Teaching Assistant', 'Asisten Lab & Dosen')}
                </span>
              </div>
            </SpatialCard>
          </motion.div>

          {/* 2x2 Key Recruiter Metrics */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {metrics.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <SpatialCard
                  className={`p-6 h-full flex flex-col justify-between ${
                    item.highlight ? 'border-indigo-400/25 bg-indigo-500/[0.04]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-white">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {item.label}
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      {item.value}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{item.sub}</div>
                  </div>
                </SpatialCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
