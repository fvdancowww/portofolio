'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Brain, ShieldCheck, Briefcase } from 'lucide-react'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const SkillsSection = () => {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'all' | 'programming' | 'database' | 'ai' | 'security' | 'professional'>('all')

  const skillGroups = [
    {
      id: 'programming',
      icon: Code2,
      title: t('Programming', 'Pemrograman'),
      spanTwo: true,
      items: [
        'Python',
        'PHP',
        'SQL',
        'Java',
        'JavaScript',
        'Laravel',
        'Tailwind',
        'Angular',
        'Vue.js',
        'Node.js',
        'Golang',
        'Flutter',
        'Dart',
        'CodeIgniter',
        'REST API fundamentals',
        'C++',
        'C',
        'Swift',
        'Nuxt.js',
        'Next.js',
        'React.js',
        'CI/CD',
        'Docker',
        'Object-Oriented Programming',
        'Git',
      ],
    },
    {
      id: 'database',
      icon: Database,
      title: t('Database Engineer', 'Database Engineer'),
      items: [
        'MySQL',
        t('Relational schema design', 'Desain skema relasional'),
        'ERD',
        t('Normalization', 'Normalisasi'),
        'Indexing',
        t('Query optimization', 'Optimasi kueri'),
        t('Migrations', 'Migrasi basis data'),
        t('Data integrity', 'Integritas data'),
        t('Backup and recovery', 'Backup & pemulihan data'),
      ],
    },
    {
      id: 'ai',
      icon: Brain,
      title: t('AI Engineer', 'AI Engineer'),
      items: [
        'Machine Learning',
        'Deep Learning',
        'Computer Vision',
        'OCR',
        'RAG',
        'LLM NLP',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'BERTopic',
        'TF-IDF',
        t('Classification', 'Klasifikasi'),
        t('Clustering', 'Klastering'),
        t('Model evaluation', 'Evaluasi model'),
      ],
    },
    {
      id: 'security',
      icon: ShieldCheck,
      title: t('Security & Infrastructure', 'Keamanan & Infrastruktur'),
      items: [
        t('Web application security', 'Keamanan aplikasi web'),
        t('Penetration testing fundamentals', 'Dasar penetration testing'),
        t('Network defense', 'Pertahanan jaringan'),
        t('Linux and system administration fundamentals', 'Dasar Linux & administrasi sistem'),
      ],
    },
    {
      id: 'professional',
      icon: Briefcase,
      title: t('Professional', 'Kompetensi Profesional'),
      items: [
        t('Technical documentation', 'Dokumentasi teknis'),
        t('Stakeholder coordination', 'Koordinasi pemangku kepentingan'),
        'Mentoring',
        t('Problem-solving', 'Pemecahan masalah'),
        t('Teamwork', 'Kerja sama tim'),
        t('Project planning', 'Perencanaan proyek'),
      ],
    },
  ]

  const visibleGroups =
    activeTab === 'all' ? skillGroups : skillGroups.filter((g) => g.id === activeTab)

  return (
    <section id="skills" className="py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              {t('02 / Technical Skills', '02 / Keahlian Teknis')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {t('Complete Tech Stack', 'Keahlian & Teknologi')}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: t('All', 'Semua') },
              { id: 'programming', label: t('Programming', 'Pemrograman') },
              { id: 'database', label: 'Database' },
              { id: 'ai', label: 'AI' },
              { id: 'security', label: t('Security', 'Keamanan') },
              { id: 'professional', label: t('Professional', 'Profesional') },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (idx % 2) * 0.05 }}
              className={group.spanTwo && activeTab === 'all' ? 'md:col-span-2' : ''}
            >
              <SpatialCard className="p-5 h-full flex flex-col gap-4" tiltStrength={3}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white">
                      <group.icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">{group.title}</h3>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {group.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.07] text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpatialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
