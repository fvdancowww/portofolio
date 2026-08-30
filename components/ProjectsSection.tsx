'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Brain, Code2, Database, Cpu, Terminal, Sparkles, FolderGit2 } from 'lucide-react'

const ProjectsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'fullstack' | 'systems'>('all')

  const projects = [
    {
      title: 'Web-Based Bus Terminal Monitoring & Public Tracking System',
      categoryType: 'fullstack',
      category: 'Full Stack & IoT Web',
      role: 'Fullstack Developer',
      date: 'Juli 2026',
      icon: Code2,
      description: 'Designed and developed a web-based bus terminal monitoring system to manage bus records, departure and arrival schedules, and operational terminal activities. Implemented a real-time bus tracking system enabling the public to monitor live bus positions through an interactive web interface with role-based access.',
      technologies: ['Laravel 12', 'PHP', 'Vue.js', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'TypeScript', 'REST API', 'Git'],
      github: 'https://github.com/AldiAlfatih/web_terminal',
      demo: ''
    },
    {
      title: 'Web-Based Foundation Monitoring & Donation Management System',
      categoryType: 'fullstack',
      category: 'Enterprise Web Application',
      role: 'Fullstack Developer',
      date: 'Juni 2026',
      icon: Database,
      description: 'Designed and developed a centralized foundation platform for monitoring charitable donations, recording income/expenses, managing program funds, and generating automated financial realization reports with high data integrity and RBAC security.',
      technologies: ['Laravel 13', 'PHP', 'Vue.js', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'JavaScript', 'Git'],
      github: 'https://github.com/fvdancowww/Yayasanfauzan-',
      demo: ''
    },
    {
      title: 'FaceShop E-Commerce – AI Powered UMKM Platform',
      categoryType: 'ai',
      category: 'AI & E-Commerce',
      role: 'Fullstack Developer & AI Engineer',
      date: 'Juni 2026',
      icon: Brain,
      description: 'Engineered FaceShop E-Commerce featuring Computer Vision facial analysis to detect user skin & facial characteristics, recommending personalized skincare & cosmetic products. Integrated full catalog, cart, transaction workflows, and inventory management.',
      technologies: ['Laravel 12', 'Computer Vision', 'Vue.js', 'Inertia.js', 'React.js', 'Tailwind CSS', 'MySQL', 'PHP'],
      github: 'https://github.com/AldiAlfatih/web-kecantikan',
      demo: ''
    },
    {
      title: 'ML Early Warning System for Program Achievement Risk',
      categoryType: 'ai',
      category: 'Machine Learning & Analytics',
      role: 'ML Engineer',
      date: 'May 2026',
      icon: Brain,
      description: 'Built a predictive machine learning pipeline classifying regional program budget & physical achievement risks (Low/Medium/High). Engineered gap and realization ratios, tuned XGBoost, LightGBM, Random Forest, and SVM models, and bridged inference with Laravel.',
      technologies: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'SVM', 'Random Forest', 'Pandas', 'Laravel', 'Golang', 'MySQL'],
      github: 'https://github.com/fvdancowww/Machine-Learning-Early-Warning-System-for-Program-Achievement-Risk-',
      demo: ''
    },
    {
      title: 'Web-Based Regional Development Monitoring Application',
      categoryType: 'fullstack',
      category: 'Government Information System',
      role: 'Backend Developer & Database Engineer',
      date: 'Jun - Aug 2025',
      icon: Database,
      description: 'Designed backend modules and normalized MySQL database schemas for BAPPEDA regional development monitoring. Implemented Eloquent relationships, seeders, complex SQL queries, and multi-department budget performance analytics.',
      technologies: ['Laravel 12', 'PHP', 'MySQL', 'Golang', 'Vue.js', 'React.js', 'Tailwind CSS', 'Git'],
      github: '',
      demo: 'https://bappedaskripsi.space/'
    },
    {
      title: 'Geopolitical Conflict Analysis with BERTopic',
      categoryType: 'ai',
      category: 'NLP & Deep Learning',
      role: 'AI Engineer',
      date: 'Feb - Jun 2025',
      icon: Brain,
      description: 'Applied semantic topic modeling on ~5,600 Google News conflict articles across 21 nations. Compared BERTopic with Autoencoder + K-Means and DEC; BERTopic achieved a superior Silhouette Score of 0.9368. Built an interactive narrative exploration web analyzer.',
      technologies: ['Python', 'SBERT', 'BERTopic', 'UMAP', 'HDBSCAN', 'Scikit-learn', 'Deep Learning', 'Pandas'],
      github: 'https://github.com/fvdancowww/Geopolitical-Conflict-Analysis-with-BERTopic',
      demo: ''
    },
    {
      title: 'GoFood Product Recommendation System',
      categoryType: 'ai',
      category: 'Information Retrieval & NLP',
      role: 'AI Engineer',
      date: 'Feb - Jun 2025',
      icon: Sparkles,
      description: 'Developed an information retrieval and semantic recommendation engine matching query intent with food menu metadata using TF-IDF and cosine similarity metrics. Evaluated accuracy via Precision, Recall, and F1-score benchmarks.',
      technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity', 'NLP', 'Hugging Face', 'Pandas', 'NumPy'],
      github: 'https://github.com/fvdancowww/GoFood-Product-Recommendation-System',
      demo: ''
    },
    {
      title: 'Expert System for Skin Care Treatment',
      categoryType: 'ai',
      category: 'Expert System & AI',
      role: 'AI Engineer',
      date: 'Feb - Jun 2025',
      icon: Brain,
      description: 'Designed and implemented a rule-based expert system applying forward chaining inference to diagnose specific skin conditions and recommend personalized dermatological treatment regimes based on symptom inputs.',
      technologies: ['Python', 'Forward Chaining', 'Scikit-learn', 'TF-IDF', 'Pandas', 'NumPy'],
      github: 'https://github.com/fvdancowww/sistempakar',
      demo: ''
    },
    {
      title: 'Smart Traffic Light System (IoT & Computer Vision)',
      categoryType: 'systems',
      category: 'IoT & Edge AI',
      role: 'IoT & AI Engineer',
      date: 'Oct - Dec 2024',
      icon: Cpu,
      description: 'Engineered an intelligent traffic prototype using ESP32 and ESP32-CAM running YOLO vehicle detection. Applied fuzzy logic to adaptively calculate dynamic green-light durations based on real-time lane vehicle congestion.',
      technologies: ['Arduino', 'Python', 'ESP32', 'ESP32-CAM (C++)', 'YOLO', 'Fuzzy Logic', 'OpenCV'],
      github: 'https://github.com/fvdancowww/SmartTrafficLight',
      demo: ''
    },
    {
      title: 'ITH Student Admission (PMB) Web Application',
      categoryType: 'fullstack',
      category: 'Web Application',
      role: 'Full-Stack Developer & Database Engineer',
      date: 'May - Jun 2024',
      icon: Code2,
      description: 'Engineered the official student admission portal for Institut Teknologi BJ Habibie. Built registration workflows, document verification, administrative scoring dashboards, and automated selection announcements.',
      technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Next.js'],
      github: 'https://github.com/fvdancowww/project-web-pmb-ith-',
      demo: ''
    },
    {
      title: 'Online Sports Field Booking Platform',
      categoryType: 'systems',
      category: 'Software Architecture',
      role: 'Python Developer',
      date: 'Jun - Jul 2023',
      icon: Terminal,
      description: 'Developed a robust sports venue reservation system utilizing Object-Oriented Programming (OOP). Modeled classes for venue schedules, hourly dynamic rates, booking validation, cancellation guards, and receipt generators.',
      technologies: ['Python', 'OOP Architecture', 'Data Structures'],
      github: '',
      demo: ''
    },
    {
      title: 'ATM Banking Transaction Simulator',
      categoryType: 'systems',
      category: 'Software Architecture',
      role: 'Python Developer',
      date: 'Oct - Dec 2022',
      icon: Terminal,
      description: 'Simulated core banking ATM transactions including PIN authentication, balance checks, deposits, debit limits, and fund transfers with state verification and strict input sanitation to prevent overdrafts.',
      technologies: ['Python', 'OOP Architecture', 'Security Controls'],
      github: '',
      demo: ''
    },
  ]

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categoryType === activeFilter)

  return (
    <section id="projects" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 text-xs font-mono mb-4">
            <span>SELECTED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Projects ({projects.length})
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Production-grade systems, AI algorithms, and full-stack solutions built for real-world impact.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: `All Projects (${projects.length})` },
            { id: 'ai', label: 'AI & Data Science (5)' },
            { id: 'fullstack', label: 'Full Stack Web (4)' },
            { id: 'systems', label: 'Systems & IoT (3)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
                  : 'bg-white/[0.03] text-zinc-400 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
              className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-zinc-400 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/5">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {project.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-zinc-200 transition-colors mb-2 leading-snug">
                  {project.title}
                </h3>

                <div className="text-xs font-mono text-zinc-400 mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  <span>{project.role}</span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-6 line-clamp-4">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-1 rounded-md bg-white/[0.03] border border-white/5 text-[11px] font-mono text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 text-white text-xs font-medium border border-white/10 flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All GitHub CTA */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/nugecakep"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/10 text-zinc-300 hover:text-white text-xs sm:text-sm font-medium transition-all"
          >
            <Github className="w-4 h-4" />
            <span>Explore All Repositories on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection 