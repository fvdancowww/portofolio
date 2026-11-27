'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const defaultFolderUrl =
  'https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing'

const certifications = [
  { name: 'IBM Cybersecurity Analyst Professional Certificate', issuer: 'IBM', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1ZcigJBDwUBny6sbMkUkL3sl4npRWaZrX/view?usp=sharing' },
  { name: 'Google IT Support Professional Certificate', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/15RtIf1910ndcpgMwJUshtNCaRjzXNPPZ/view?usp=sharing' },
  { name: 'Certified Fundamentals in Cybersecurity', issuer: 'Fortinet', category: 'security', period: '2024 – 2027', url: 'https://drive.google.com/file/d/1153HxPQfrN3P9m9hIkZW1Lyd-YNSD08j/view?usp=sharing' },
  { name: 'Network Defense Essentials (NDE)', issuer: 'EC-Council', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1KA6iLRHZwHMUZLVFGb0evJKvPAwfQ-E3/view?usp=sharing' },
  { name: 'Data Analysis Fundamentals', issuer: 'Google', category: 'database', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1pCwqRjdg4LcX2hDI44Z_-ttW4a8m3nlY/view?usp=sharing' },
  { name: 'Building Machine Learning Systems', issuer: 'Dicoding', category: 'ai', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Installation of Smart Building Integration Systems', issuer: 'BNSP', category: 'professional', period: '2025 – 2028', url: defaultFolderUrl },
  { name: 'Operator Komputer Madya', issuer: 'BNSP', category: 'professional', period: '2024 – 2027', url: defaultFolderUrl },
  { name: 'Back-End Applications with Google Cloud', issuer: 'Dicoding & Google Cloud', category: 'fullstack', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn Deep Learning Fundamentals', issuer: 'Dicoding', category: 'ai', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn Machine Learning for Beginners', issuer: 'Dicoding', category: 'ai', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn AI Basics', issuer: 'Dicoding', category: 'ai', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn Back-End for Beginners with Python', issuer: 'Dicoding', category: 'fullstack', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn the Basics of UX Design', issuer: 'Dicoding', category: 'fullstack', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Prompt Engineering for Software Developers', issuer: 'Dicoding', category: 'fullstack', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Getting Started with Programming with Python', issuer: 'Dicoding', category: 'fullstack', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn Google Cloud Basics', issuer: 'Dicoding', category: 'database', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Learn Basic Data Science', issuer: 'Dicoding', category: 'database', period: '2024 – 2029', url: defaultFolderUrl },
  { name: 'Cybersecurity Attack and Defense Fundamentals', issuer: 'Coursera', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1FyexyYvX6ESUHcimuXQ6CwCjVWM_Ki-k/view?usp=sharing' },
  { name: 'IT Security: Defense Against Digital Dark Arts', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/103dLFAOF2z642cytMnMOmreesQu4Angw/view?usp=sharing' },
  { name: 'Operating Systems and You: Power User', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1Cj7I_A23f0hni5O2rPArn2x7oZnrZsDy/view?usp=sharing' },
  { name: 'The Bits and Bytes of Computer Networking', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1J2KoBg7kHL4lEj87MXIKAgPmDhkQtU3h/view?usp=sharing' },
  { name: 'Technical Support Fundamentals', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1K4JI4WXVA6QgH34dq9pwBSI0L8wD-Hek/view?usp=sharing' },
  { name: 'System Administration & IT Infrastructure', issuer: 'Google', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1tytQ7xZERa_DBbFynh4TdxMFGzAuyd7Z/view?usp=sharing' },
  { name: 'Professional Web Penetration Testing (PWPT) 2024', issuer: 'Raflesia IT', category: 'security', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1w8zodJmYsoY3cQr2TvYAFnZNL-RGsP73/view?usp=sharing' },
  { name: 'Professional Web Penetration Testing (PWPT) 2025', issuer: 'Raflesia IT', category: 'security', period: '2025 – Lifetime', url: defaultFolderUrl },
  { name: 'Microsoft Word GCF Certification', issuer: 'GCF Global', category: 'professional', period: '2024 – Lifetime', url: 'https://drive.google.com/file/d/1NQbctyQds1Pz89AA7VsewHyFOFblBjKA/view?usp=sharing' },
]

const CertificationsSection = () => {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'database' | 'security' | 'professional'>('all')
  const [showAll, setShowAll] = useState(false)

  const filtered =
    activeCategory === 'all'
      ? certifications
      : certifications.filter((c) => c.category === activeCategory)

  const visibleCerts = activeCategory === 'all' && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section id="certifications" className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              {t('05 / Credentials', '05 / Kredensial')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {t(`Licenses & Certifications (${certifications.length})`, `Lisensi & Sertifikasi (${certifications.length})`)}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: t(`All (${certifications.length})`, `Semua (${certifications.length})`) },
              { id: 'ai', label: `AI (${certifications.filter((c) => c.category === 'ai').length})` },
              { id: 'fullstack', label: `Fullstack (${certifications.filter((c) => c.category === 'fullstack').length})` },
              { id: 'database', label: `Data (${certifications.filter((c) => c.category === 'database').length})` },
              { id: 'security', label: t(`Security (${certifications.filter((c) => c.category === 'security').length})`, `Keamanan (${certifications.filter((c) => c.category === 'security').length})`) },
              { id: 'professional', label: `BNSP (${certifications.filter((c) => c.category === 'professional').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as typeof activeCategory)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {visibleCerts.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '60px' }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
            >
              <SpatialCard className="p-4 h-full flex flex-col justify-between gap-3" tiltStrength={3}>
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-1.5">
                    <span className="text-indigo-300/80">{cert.issuer}</span>
                    <span>{cert.period}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-medium text-white leading-snug">
                    {cert.name}
                  </h3>
                </div>

                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  <span>{t('Verify credential', 'Verifikasi kredensial')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </SpatialCard>
            </motion.div>
          ))}
        </div>

        {activeCategory === 'all' && (
          <div className="mt-7 text-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>{t('Show Less', 'Tampilkan Lebih Sedikit')}</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>{t(`View All ${certifications.length} Certifications`, `Lihat Semua ${certifications.length} Sertifikasi`)}</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default CertificationsSection
