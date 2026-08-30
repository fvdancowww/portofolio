'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, ExternalLink, Shield, Brain, Code2, Database, Briefcase } from 'lucide-react'

const CertificationsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'database' | 'security' | 'professional'>('all')

  const defaultFolderUrl = 'https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing'

  const certifications = [
    // AI ENGINEER
    {
      name: 'Building Machine Learning Systems',
      issuer: 'Dicoding',
      category: 'ai',
      categoryLabel: 'AI Engineer',
      period: '2024 – 2029',
      icon: Brain,
      url: defaultFolderUrl
    },
    {
      name: 'Learn Deep Learning Fundamentals',
      issuer: 'Dicoding',
      category: 'ai',
      categoryLabel: 'AI Engineer',
      period: '2024 – 2029',
      icon: Brain,
      url: defaultFolderUrl
    },
    {
      name: 'Learn Machine Learning for Beginners',
      issuer: 'Dicoding',
      category: 'ai',
      categoryLabel: 'AI Engineer',
      period: '2024 – 2029',
      icon: Brain,
      url: defaultFolderUrl
    },
    {
      name: 'Learn AI Basics',
      issuer: 'Dicoding',
      category: 'ai',
      categoryLabel: 'AI Engineer',
      period: '2024 – 2029',
      icon: Brain,
      url: defaultFolderUrl
    },

    // FULLSTACK DEV
    {
      name: 'Learn to Build Back-End Applications for Beginners with Google Cloud',
      issuer: 'Dicoding & Google Cloud',
      category: 'fullstack',
      categoryLabel: 'Fullstack Dev',
      period: '2024 – 2029',
      icon: Code2,
      url: defaultFolderUrl
    },
    {
      name: 'Learn Back-End for Beginners with Python',
      issuer: 'Dicoding',
      category: 'fullstack',
      categoryLabel: 'Fullstack Dev',
      period: '2024 – 2029',
      icon: Code2,
      url: defaultFolderUrl
    },
    {
      name: 'Learn the Basics of UX Design',
      issuer: 'Dicoding',
      category: 'fullstack',
      categoryLabel: 'Fullstack Dev',
      period: '2024 – 2029',
      icon: Code2,
      url: defaultFolderUrl
    },
    {
      name: 'Prompt Engineering for Software Developers',
      issuer: 'Dicoding',
      category: 'fullstack',
      categoryLabel: 'Fullstack Dev',
      period: '2024 – 2029',
      icon: Code2,
      url: defaultFolderUrl
    },
    {
      name: 'Getting Started with Programming with Python',
      issuer: 'Dicoding',
      category: 'fullstack',
      categoryLabel: 'Fullstack Dev',
      period: '2024 – 2029',
      icon: Code2,
      url: defaultFolderUrl
    },

    // DATABASE ENGINEER
    {
      name: 'Data Analysis Fundamentals',
      issuer: 'Google',
      category: 'database',
      categoryLabel: 'Database Engineer',
      period: '2024 – Lifetime',
      icon: Database,
      url: 'https://drive.google.com/file/d/1pCwqRjdg4LcX2hDI44Z_-ttW4a8m3nlY/view?usp=sharing'
    },
    {
      name: 'Learn Google Cloud Basics',
      issuer: 'Dicoding',
      category: 'database',
      categoryLabel: 'Database Engineer',
      period: '2024 – 2029',
      icon: Database,
      url: defaultFolderUrl
    },
    {
      name: 'Learn Basic Data Science',
      issuer: 'Dicoding',
      category: 'database',
      categoryLabel: 'Database Engineer',
      period: '2024 – 2029',
      icon: Database,
      url: defaultFolderUrl
    },

    // CYBER SECURITY
    {
      name: 'Certified Fundamentals in Cybersecurity',
      issuer: 'Fortinet',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – 2027',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1153HxPQfrN3P9m9hIkZW1Lyd-YNSD08j/view?usp=sharing'
    },
    {
      name: 'Cybersecurity Attack and Defense Fundamentals',
      issuer: 'Coursera',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1FyexyYvX6ESUHcimuXQ6CwCjVWM_Ki-k/view?usp=sharing'
    },
    {
      name: 'Google IT Support Professional Certificate',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/15RtIf1910ndcpgMwJUshtNCaRjzXNPPZ/view?usp=sharing'
    },
    {
      name: 'IBM Cybersecurity Analyst Professional Certificate',
      issuer: 'IBM',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1ZcigJBDwUBny6sbMkUkL3sl4npRWaZrX/view?usp=sharing'
    },
    {
      name: 'IT Security: Defense Against Digital Dark Arts',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/103dLFAOF2z642cytMnMOmreesQu4Angw/view?usp=sharing'
    },
    {
      name: 'Network Defense Essentials (NDE)',
      issuer: 'EC-Council',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1KA6iLRHZwHMUZLVFGb0evJKvPAwfQ-E3/view?usp=sharing'
    },
    {
      name: 'Operating Systems and You: Becoming a Power User',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1Cj7I_A23f0hni5O2rPArn2x7oZnrZsDy/view?usp=sharing'
    },
    {
      name: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1J2KoBg7kHL4lEj87MXIKAgPmDhkQtU3h/view?usp=sharing'
    },
    {
      name: 'Technical Support Fundamentals',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1K4JI4WXVA6QgH34dq9pwBSI0L8wD-Hek/view?usp=sharing'
    },
    {
      name: 'System Administration and IT Infrastructure Services',
      issuer: 'Google',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1tytQ7xZERa_DBbFynh4TdxMFGzAuyd7Z/view?usp=sharing'
    },
    {
      name: 'Professional Web Penetration Testing (PWPT) 2024',
      issuer: 'Raflesia IT',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2024 – Lifetime',
      icon: Shield,
      url: 'https://drive.google.com/file/d/1w8zodJmYsoY3cQr2TvYAFnZNL-RGsP73/view?usp=sharing'
    },
    {
      name: 'Professional Web Penetration Testing (PWPT) 2025',
      issuer: 'Raflesia IT',
      category: 'security',
      categoryLabel: 'Cyber Security',
      period: '2025 – Lifetime',
      icon: Shield,
      url: defaultFolderUrl
    },

    // PROFESSIONAL
    {
      name: 'Microsoft Word GCF Certification',
      issuer: 'GCF Global',
      category: 'professional',
      categoryLabel: 'Professional',
      period: '2024 – Lifetime',
      icon: Briefcase,
      url: 'https://drive.google.com/file/d/1NQbctyQds1Pz89AA7VsewHyFOFblBjKA/view?usp=sharing'
    },
    {
      name: 'Operator Komputer Madya',
      issuer: 'BNSP',
      category: 'professional',
      categoryLabel: 'Professional & BNSP',
      period: '2024 – 2027',
      icon: Award,
      url: defaultFolderUrl
    },
    {
      name: 'Installation of Smart Building Integration Systems',
      issuer: 'BNSP',
      category: 'professional',
      categoryLabel: 'Professional & BNSP',
      period: '2025 – 2028',
      icon: Award,
      url: defaultFolderUrl
    }
  ]

  const filteredCerts = activeCategory === 'all'
    ? certifications
    : certifications.filter(c => c.category === activeCategory)

  return (
    <section id="certifications" className="py-24 bg-[#070707] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 text-xs font-mono mb-4">
            <span>CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Certifications & Licenses ({certifications.length})
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Verified certifications from Google, IBM, Fortinet, EC-Council, Dicoding, and BNSP.
          </p>
        </motion.div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: `All (${certifications.length})` },
            { id: 'ai', label: 'AI Engineer (4)' },
            { id: 'fullstack', label: 'Fullstack Dev (5)' },
            { id: 'database', label: 'Database Engineer (3)' },
            { id: 'security', label: 'Cyber Security (12)' },
            { id: 'professional', label: 'Professional & BNSP (3)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.35, delay: (index % 6) * 0.05 }}
              className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/25 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-zinc-400 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5">
                    {cert.categoryLabel}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {cert.period}
                  </span>
                </div>

                <div className="flex items-start space-x-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white flex-shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <cert.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 font-mono">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">
                  Verified Credential
                </span>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs text-white/80 hover:text-white transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection