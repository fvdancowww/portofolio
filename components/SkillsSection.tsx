'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Database, Brain, ShieldCheck, Briefcase, Check } from 'lucide-react'

const SkillsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'fullstack' | 'database' | 'security' | 'professional'>('all')

  const skillGroups = [
    {
      id: 'ai',
      title: 'AI Engineering & Data Science',
      icon: Brain,
      description: 'Machine Learning workflows, Natural Language Processing, Computer Vision & predictive modeling.',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'Computer Vision',
        'OCR',
        'RAG',
        'LLM & NLP',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'BERTopic',
        'TF-IDF',
        'Classification & Clustering',
        'Model Evaluation',
        'Feature Engineering'
      ]
    },
    {
      id: 'fullstack',
      title: 'Programming & Full-Stack Development',
      icon: Code2,
      description: 'Modern full-stack web engineering, reactive frontends, robust API services & microservices.',
      skills: [
        'Python',
        'PHP',
        'JavaScript / TypeScript',
        'Java',
        'Golang',
        'Laravel',
        'Vue.js',
        'Inertia.js',
        'Next.js',
        'React.js',
        'Node.js',
        'Tailwind CSS',
        'CodeIgniter',
        'Angular',
        'REST APIs',
        'Docker',
        'CI/CD',
        'OOP Architecture',
        'Git & GitHub'
      ]
    },
    {
      id: 'database',
      title: 'Database Engineering & Administration',
      icon: Database,
      description: 'Relational data modeling, schema normalization, high-performance query optimization & reliability.',
      skills: [
        'MySQL',
        'Relational Schema Design',
        'ERD Modeling',
        'Database Normalization',
        'B-Tree Indexing',
        'Query Optimization',
        'Migrations & Seeders',
        'Data Integrity & Constraints',
        'Backup & Disaster Recovery',
        'Transaction Management'
      ]
    },
    {
      id: 'security',
      title: 'Security & Infrastructure',
      icon: ShieldCheck,
      description: 'Web application defense, penetration testing fundamentals, system hardening & Linux administration.',
      skills: [
        'Web Application Security',
        'Penetration Testing Fundamentals',
        'Network Defense Essentials',
        'Linux System Administration',
        'Identity & Access Control (RBAC)',
        'Server Hardening & Monitoring'
      ]
    },
    {
      id: 'professional',
      title: 'Professional & Collaborative Competencies',
      icon: Briefcase,
      description: 'Engineering leadership, technical documentation, cross-functional stakeholder communication & project delivery.',
      skills: [
        'Technical Documentation',
        'Stakeholder Coordination',
        'Mentoring & Lab Instruction',
        'Analytical Problem Solving',
        'Agile Teamwork',
        'Project Planning & Roadmapping',
        'Microsoft Office & Digital Tools'
      ]
    }
  ]

  const filteredGroups = activeTab === 'all' 
    ? skillGroups 
    : skillGroups.filter(g => g.id === activeTab)

  return (
    <section id="skills" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 text-xs font-mono mb-4">
            <span>CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Technical Skills & Domains
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive skill set refined through academic rigor, government systems, and production software solutions.
          </p>
        </motion.div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Disciplines' },
            { id: 'ai', label: 'AI & Data Science' },
            { id: 'fullstack', label: 'Full Stack & Software' },
            { id: 'database', label: 'Database Engineering' },
            { id: 'security', label: 'Security & Infra' },
            { id: 'professional', label: 'Professional' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skill Groups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.4, delay: (groupIdx % 3) * 0.1 }}
              className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/25 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center space-x-3.5 mb-4">
                  <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10 text-white group-hover:scale-105 transition-transform">
                    <group.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  {group.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-white/40 mr-2" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection 