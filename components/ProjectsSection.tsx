'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const ProjectsSection = () => {
  const { t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'fullstack' | 'systems'>('all')
  const [showAll, setShowAll] = useState(false)

  const projects = [
    {
      title: t(
        "Ogi'E – Bugis Culture & Lontara Script AI Platform",
        "Ogi'E – Platform AI Pelestarian Budaya Bugis & Aksara Lontara"
      ),
      categoryType: 'ai' as const,
      category: t('AI OCR & Culture-Tech', 'AI OCR & Budaya Digital'),
      role: t('Fullstack & AI Engineer', 'Fullstack & AI Engineer'),
      date: 'Nov 2026',
      description: t(
        'On-device MobileNetV3-Small AI OCR (114 classes, 1.40ms latency), 3-level Lontara curriculum, bidirectional translator, and geo-tagged cultural archive.',
        'Pemindai AI OCR MobileNetV3-Small di perangkat (114 kelas, latensi 1.40ms), kurikulum Lontara 3 level, penerjemah dua arah, dan arsip cagar budaya berpeta.'
      ),
      technologies: ['Flutter', 'TensorFlow Lite', 'MobileNetV3', 'Supabase', 'OpenStreetMap'],
      github: '',
      demo: 'https://web-ogie.vercel.app/',
    },
    {
      title: t(
        'OgiFarm – Poultry Farm & Egg Marketplace',
        'OgiFarm – Manajemen Peternakan Ayam Petelur & Pasar Telur'
      ),
      categoryType: 'fullstack' as const,
      category: t('Mobile & Cloud Agri-Tech', 'Agri-Tech Mobile & Cloud'),
      role: t('Fullstack & Mobile Developer', 'Fullstack & Mobile Developer'),
      date: 'Nov 2026',
      description: t(
        'Offline-first layer farm platform with Drift SQLite, Supabase RLS sync, SNI egg grading (Jumbo–S), FCR tracking, and interactive 3D Next.js site.',
        'Platform peternakan ayam petelur offline-first dengan Drift SQLite, sinkronisasi Supabase RLS, grading telur SNI (Jumbo–S), pelacakan FCR, dan situs 3D Next.js.'
      ),
      technologies: ['Flutter 3.47', 'Drift (SQLite)', 'Supabase', 'PostgreSQL', 'Next.js'],
      github: 'https://github.com/wokkk15/OgiFarm',
      demo: 'https://landingpageogifarm.vercel.app/',
    },
    {
      title: t(
        'Bus Terminal Monitoring & Live Tracking',
        'Sistem Monitoring Terminal Bus & Pelacakan Langsung'
      ),
      categoryType: 'fullstack' as const,
      category: t('Full-Stack Web', 'Web Full-Stack'),
      role: t('Fullstack Developer', 'Fullstack Developer'),
      date: 'Jul 2026',
      description: t(
        'Real-time public bus tracking and terminal operations platform with departure schedules and role-based access control.',
        'Sistem pemantauan terminal bus dan pelacakan posisi bus real-time untuk publik dengan jadwal keberangkatan serta kontrol akses berbasis peran.'
      ),
      technologies: ['Laravel 12', 'Vue.js', 'Inertia.js', 'MySQL', 'TypeScript'],
      github: 'https://github.com/AldiAlfatih/web_terminal',
      demo: '',
    },
    {
      title: t(
        'Foundation Monitoring & Donation System',
        'Sistem Monitoring Yayasan & Manajemen Donasi'
      ),
      categoryType: 'fullstack' as const,
      category: t('Enterprise Web', 'Web Enterprise'),
      role: t('Fullstack Developer', 'Fullstack Developer'),
      date: 'Jun 2026',
      description: t(
        'Centralized donation tracking, program budgeting, and automated financial realization reporting with RBAC.',
        'Platform terpusat untuk pencatatan donasi, pengelolaan dana program, dan laporan realisasi keuangan otomatis dengan keamanan RBAC.'
      ),
      technologies: ['Laravel 13', 'Vue.js', 'Inertia.js', 'MySQL', 'Tailwind CSS'],
      github: 'https://github.com/fvdancowww/Yayasanfauzan-',
      demo: '',
    },
    {
      title: t(
        'FaceShop – AI Skin Analysis E-Commerce',
        'FaceShop – E-Commerce UMKM dengan Analisis Wajah AI'
      ),
      categoryType: 'ai' as const,
      category: t('Computer Vision & Commerce', 'Computer Vision & E-Commerce'),
      role: t('Fullstack & AI Engineer', 'Fullstack & AI Engineer'),
      date: 'Jun 2026',
      description: t(
        'Computer Vision facial analysis recommending personalized skincare products, integrated with full e-commerce checkout and inventory.',
        'Analisis wajah berbasis Computer Vision untuk merekomendasikan produk skincare secara personal, terintegrasi dengan katalog, keranjang, dan inventaris.'
      ),
      technologies: ['Computer Vision', 'Laravel 12', 'React.js', 'Vue.js', 'MySQL'],
      github: 'https://github.com/AldiAlfatih/web-kecantikan',
      demo: '',
    },
    {
      title: t(
        'ML Early Warning for Program Risk',
        'Sistem Peringatan Dini ML untuk Risiko Capaian Program'
      ),
      categoryType: 'ai' as const,
      category: 'Machine Learning',
      role: 'ML Engineer',
      date: 'May 2026',
      description: t(
        'Predictive ML pipeline (XGBoost, LightGBM, RF, SVM) classifying budget and physical realization risks, bridged with Laravel.',
        'Pipeline Machine Learning prediktif (XGBoost, LightGBM, RF, SVM) untuk mengklasifikasikan risiko realisasi anggaran dan fisik, terintegrasi dengan Laravel.'
      ),
      technologies: ['Python', 'XGBoost', 'LightGBM', 'Scikit-learn', 'Laravel'],
      github: 'https://github.com/fvdancowww/Machine-Learning-Early-Warning-System-for-Program-Achievement-Risk-',
      demo: '',
    },
    {
      title: t(
        'BAPPEDA Regional Development Monitoring',
        'Aplikasi Monitoring Pembangunan Daerah BAPPEDA'
      ),
      categoryType: 'fullstack' as const,
      category: t('Government System', 'Sistem Pemerintahan'),
      role: t('Lead Database & Backend', 'Lead Database & Backend'),
      date: 'Jun – Aug 2025',
      description: t(
        'Normalized MySQL architecture and Laravel backend for multi-department regional budget and realization analytics.',
        'Arsitektur MySQL ternormalisasi dan backend Laravel untuk analitik kinerja anggaran serta realisasi pembangunan lintas instansi daerah.'
      ),
      technologies: ['Laravel 12', 'MySQL', 'Golang', 'Vue.js', 'React.js'],
      github: '',
      demo: 'https://bappedaskripsi.space/',
    },
    {
      title: t(
        'Geopolitical Conflict Analysis (BERTopic)',
        'Analisis Konflik Geopolitik dengan BERTopic'
      ),
      categoryType: 'ai' as const,
      category: 'NLP & Deep Learning',
      role: 'AI Engineer',
      date: 'Feb – Jun 2025',
      description: t(
        'Semantic topic modeling across ~5,600 news articles from 21 nations; achieved 0.9368 Silhouette Score with interactive web analyzer.',
        'Pemodelan topik semantik pada ~5.600 artikel berita dari 21 negara; meraih Silhouette Score 0.9368 dengan web eksplorasi naratif interaktif.'
      ),
      technologies: ['Python', 'BERTopic', 'SBERT', 'UMAP', 'HDBSCAN'],
      github: 'https://github.com/fvdancowww/Geopolitical-Conflict-Analysis-with-BERTopic',
      demo: '',
    },
    {
      title: t(
        'GoFood Semantic Product Recommender',
        'Sistem Rekomendasi Produk GoFood Berbasis NLP'
      ),
      categoryType: 'ai' as const,
      category: t('NLP & Retrieval', 'NLP & Pencarian Semantik'),
      role: 'AI Engineer',
      date: 'Feb – Jun 2025',
      description: t(
        'Information retrieval engine matching user queries with menu metadata via TF-IDF and cosine similarity.',
        'Mesin pencari dan rekomendasi menu yang mencocokkan kueri pengguna dengan metadata menu menggunakan TF-IDF dan cosine similarity.'
      ),
      technologies: ['Python', 'TF-IDF', 'Scikit-learn', 'Hugging Face', 'Pandas'],
      github: 'https://github.com/fvdancowww/GoFood-Product-Recommendation-System',
      demo: '',
    },
    {
      title: t(
        'Skin Care Treatment Expert System',
        'Sistem Pakar Penanganan Perawatan Kulit'
      ),
      categoryType: 'ai' as const,
      category: t('Expert System', 'Sistem Pakar'),
      role: 'AI Engineer',
      date: 'Feb – Jun 2025',
      description: t(
        'Forward-chaining rule-based expert system diagnosing skin conditions and suggesting dermatological treatments.',
        'Sistem pakar berbasis aturan dengan inferensi forward chaining untuk mendiagnosis kondisi kulit dan merekomendasikan perawatannya.'
      ),
      technologies: ['Python', 'Forward Chaining', 'Scikit-learn', 'TF-IDF'],
      github: 'https://github.com/fvdancowww/sistempakar',
      demo: '',
    },
    {
      title: t(
        'Smart Traffic Light (IoT & YOLO)',
        'Lampu Lalu Lintas Cerdas (IoT & YOLO)'
      ),
      categoryType: 'systems' as const,
      category: 'IoT & Edge AI',
      role: 'IoT & AI Engineer',
      date: 'Oct – Dec 2024',
      description: t(
        'ESP32-CAM YOLO vehicle detection with fuzzy logic controlling adaptive green-light durations per lane congestion.',
        'Prototipe lalu lintas cerdas menggunakan ESP32-CAM deteksi kendaraan YOLO dan logika fuzzy untuk durasi lampu hijau adaptif.'
      ),
      technologies: ['ESP32-CAM', 'YOLO', 'Fuzzy Logic', 'OpenCV', 'Python'],
      github: 'https://github.com/fvdancowww/SmartTrafficLight',
      demo: '',
    },
    {
      title: t(
        'ITH Student Admission (PMB) Portal',
        'Aplikasi Web Penerimaan Mahasiswa Baru (PMB) ITH'
      ),
      categoryType: 'fullstack' as const,
      category: t('Web Application', 'Aplikasi Web'),
      role: t('Fullstack & DB Engineer', 'Fullstack & DB Engineer'),
      date: 'May – Jun 2024',
      description: t(
        'Official university admission portal handling registration, document verification, scoring, and selection results.',
        'Portal resmi penerimaan mahasiswa baru ITH dengan alur registrasi, verifikasi berkas, penilaian admin, dan pengumuman kelulusan.'
      ),
      technologies: ['PHP', 'MySQL', 'Next.js', 'Node.js', 'JavaScript'],
      github: 'https://github.com/fvdancowww/project-web-pmb-ith-',
      demo: '',
    },
    {
      title: t(
        'Sports Field Reservation Architecture',
        'Platform Pemesanan Lapangan Olahraga'
      ),
      categoryType: 'systems' as const,
      category: t('Software Architecture', 'Arsitektur Perangkat Lunak'),
      role: 'Python Developer',
      date: 'Jun – Jul 2023',
      description: t(
        'OOP reservation engine modeling venue schedules, dynamic hourly pricing, conflict guards, and receipts.',
        'Sistem reservasi lapangan berbasis OOP yang memodelkan jadwal, tarif per jam dinamis, validasi bentrok, dan generator bukti transaksi.'
      ),
      technologies: ['Python', 'OOP', 'Data Structures'],
      github: '',
      demo: '',
    },
    {
      title: t(
        'ATM Banking Transaction Simulator',
        'Simulator Transaksi Perbankan ATM'
      ),
      categoryType: 'systems' as const,
      category: t('Software Architecture', 'Arsitektur Perangkat Lunak'),
      role: 'Python Developer',
      date: 'Oct – Dec 2022',
      description: t(
        'Core ATM state simulator with PIN authentication, transfer limits, input sanitation, and overdraft prevention.',
        'Simulasi transaksi ATM inti meliputi autentikasi PIN, cek saldo, setor/tarik tunai, batas debit, dan pencegahan overdraft.'
      ),
      technologies: ['Python', 'OOP', 'Security Controls'],
      github: '',
      demo: '',
    },
  ]

  const filtered =
    activeFilter === 'all' ? projects : projects.filter((p) => p.categoryType === activeFilter)

  const visibleProjects =
    activeFilter === 'all' && !showAll ? filtered.slice(0, 6) : filtered

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              {t('04 / Selected Work', '04 / Karya Pilihan')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {t(`Featured Projects (${projects.length})`, `Proyek Unggulan (${projects.length})`)}
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: t(`All (${projects.length})`, `Semua (${projects.length})`) },
              { id: 'ai', label: `AI & ML (${projects.filter((p) => p.categoryType === 'ai').length})` },
              { id: 'fullstack', label: `Full-Stack (${projects.filter((p) => p.categoryType === 'fullstack').length})` },
              { id: 'systems', label: t(`Systems & IoT (${projects.filter((p) => p.categoryType === 'systems').length})`, `Sistem & IoT (${projects.filter((p) => p.categoryType === 'systems').length})`) },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/[0.03] text-zinc-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.date + project.technologies[0] + index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '80px' }}
              transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
            >
              <SpatialCard className="p-6 h-full flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-3">
                    <span className="text-zinc-300">{project.category}</span>
                    <span>{project.date}</span>
                  </div>

                  <h3 className="text-base font-semibold text-white leading-snug mb-1.5">
                    {project.title}
                  </h3>
                  <div className="text-[11px] font-mono text-indigo-300/80 mb-3">
                    {project.role}
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.github || project.demo) && (
                  <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2.5">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{t('Live Demo', 'Lihat Web')}</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 px-3 rounded-lg bg-white/[0.04] hover:bg-white/10 text-white text-xs font-medium border border-white/10 flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{t('Source', 'Kode')}</span>
                      </a>
                    )}
                  </div>
                )}
              </SpatialCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {activeFilter === 'all' && (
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
                  <span>{t(`View All ${projects.length} Projects`, `Lihat Semua ${projects.length} Proyek`)}</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}

          <a
            href="https://github.com/nugecakep"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl border border-white/10 text-xs font-medium text-zinc-400 hover:text-white hover:border-white/25 inline-flex items-center gap-1.5 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>{t('GitHub Profile', 'Profil GitHub')}</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
