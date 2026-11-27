'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, MapPin } from 'lucide-react'
import SpatialCard from './SpatialCard'
import { useLanguage } from '@/contexts/LanguageContext'

const ExperienceSection = () => {
  const { t } = useLanguage()
  const [tab, setTab] = useState<'work' | 'leadership' | 'awards'>('work')

  const professionalExperiences = [
    {
      title: t('Logistic & Administrative Admin', 'Admin Logistik & Administrasi'),
      company: 'PT Borwita Citra Prima',
      location: t('Parepare, Indonesia · On-site', 'Parepare, Indonesia · On-site'),
      period: 'Apr – Sep 2026',
      points: [
        t(
          'Entered and updated logistics and administrative data accurately to maintain organized and up-to-date records.',
          'Menginput dan memperbarui data logistik serta administrasi secara akurat untuk menjaga arsip tetap rapi dan terkini.'
        ),
        t(
          'Validated data by cross-checking documents, shipment details, and system records to ensure accuracy and completeness.',
          'Memvalidasi data melalui pengecekan silang dokumen, detail pengiriman, dan catatan sistem untuk memastikan akurasi serta kelengkapan.'
        ),
        t(
          'Monitored and maintained data records, identified discrepancies, and coordinated corrections to support smooth logistics operations.',
          'Memantau dan memelihara catatan data, mengidentifikasi ketidaksesuaian, serta mengoordinasikan perbaikan guna mendukung kelancaran operasional logistik.'
        ),
      ],
    },
    {
      title: t('Project Management', 'Manajemen Proyek'),
      company: 'Mahreen Indonesia',
      location: 'Online',
      period: 'May – Aug 2026',
      points: [
        t(
          'Managed two divisions, Web Development and Digital Marketing & Branding, by coordinating tasks, timelines, and team deliverables.',
          'Mengelola dua divisi, Web Development dan Digital Marketing & Branding, dengan mengoordinasikan tugas, lini masa, serta capaian tim.'
        ),
        t(
          'Planned and monitored project progress to ensure web development and digital marketing activities aligned with project goals.',
          'Merencanakan dan memantau progres proyek agar aktivitas pengembangan web dan pemasaran digital selaras dengan target proyek.'
        ),
        t(
          'Coordinated cross-functional teams, tracked deliverables, and resolved project issues to support timely and effective execution.',
          'Mengoordinasikan tim lintas fungsi, melacak deliverables, dan menyelesaikan kendala proyek untuk memastikan eksekusi tepat waktu dan efektif.'
        ),
      ],
    },
    {
      title: t('Data Entry & Monitoring', 'Entri & Pemantauan Data'),
      company: 'BULOG',
      location: t('Parepare, Indonesia · On-site', 'Parepare, Indonesia · On-site'),
      period: 'Apr – Jun 2026',
      points: [
        t(
          'Entered and updated operational data accurately to maintain complete and organized records.',
          'Menginput dan memperbarui data operasional secara akurat untuk menjaga kelengkapan serta kerapian catatan.'
        ),
        t(
          'Monitored data and transaction updates to ensure information remained accurate, consistent, and up to date.',
          'Memantau pembaruan data dan transaksi guna memastikan informasi tetap akurat, konsisten, dan mutakhir.'
        ),
        t(
          'Verified and reported data discrepancies to support reliable monitoring and smooth administrative operations.',
          'Memverifikasi dan melaporkan ketidaksesuaian data untuk mendukung pemantauan yang andal serta kelancaran administrasi.'
        ),
      ],
    },
    {
      title: t('Regional Officer', 'Regional Officer'),
      company: 'Wo-Men In Tech Security',
      location: t('Hybrid', 'Hybrid'),
      period: 'Jan – Apr 2026',
      points: [
        t(
          'Planned and executed community cybersecurity initiatives, including Cybercast, Cybercafe, and Cybertrip, by aligning program goals with participant needs and available operational resources.',
          'Merencanakan dan menjalankan inisiatif keamanan siber komunitas seperti Cybercast, Cybercafe, dan Cybertrip dengan menyelaraskan tujuan program, kebutuhan peserta, dan sumber daya operasional.'
        ),
        t(
          'Created strategic roadmaps, execution timelines, project proposals, and data-driven activity reports to keep programs structured, measurable, and outcome-oriented.',
          'Menyusun peta jalan strategis, jadwal eksekusi, proposal proyek, serta laporan kegiatan berbasis data agar program terstruktur dan terukur.'
        ),
        t(
          'Coordinated communication and delivery across cross-functional and multi-organizational stakeholders while maintaining cost-conscious execution.',
          'Mengoordinasikan komunikasi dan pelaksanaan lintas tim serta antarorganisasi dengan tetap menjaga efisiensi biaya.'
        ),
      ],
    },
    {
      title: t(
        'Teaching Assistant - Database Management Systems',
        'Asisten Dosen - Sistem Manajemen Basis Data'
      ),
      company: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      location: t('Parepare, Indonesia · On-site', 'Parepare, Indonesia · On-site'),
      period: 'Oct 2025 – Jan 2026',
      points: [
        t(
          'Delivered practical sessions on relational database design, ERD development, normalization, and SQL concepts covering DDL, DML, and DCL.',
          'Menyampaikan sesi praktikum desain basis data relasional, pembuatan ERD, normalisasi, serta konsep SQL meliputi DDL, DML, dan DCL.'
        ),
        t(
          'Mentored students in developing and optimizing final database projects based on real-world case studies, including complex queries, indexing, and transaction management.',
          'Membimbing mahasiswa dalam merancang dan mengoptimalkan proyek akhir basis data berbasis studi kasus nyata, termasuk kueri kompleks, indexing, dan manajemen transaksi.'
        ),
        t(
          'Evaluated assignments and practical examinations objectively and provided actionable technical feedback.',
          'Mengevaluasi tugas dan ujian praktikum secara objektif serta memberikan umpan balik teknis yang aplikatif.'
        ),
      ],
    },
    {
      title: t(
        'Lead Database Engineer & Backend Developer',
        'Lead Database Engineer & Backend Developer'
      ),
      company: 'BAPPEDA Parepare',
      location: t('Parepare, Indonesia · On-site', 'Parepare, Indonesia · On-site'),
      period: 'Mar – Oct 2025',
      points: [
        t(
          'Led the design and optimization of scalable relational database schemas for a regional development monitoring system, translating program, budget, and quarterly realization workflows into normalized MySQL data models.',
          'Memimpin perancangan dan optimasi skema basis data relasional yang skalabel untuk sistem pemantauan pembangunan daerah dari alur program, anggaran, hingga realisasi triwulan ke model data MySQL ternormalisasi.'
        ),
        t(
          'Implemented Laravel migrations, seeders, Eloquent models, version management, validation rules, and data integrity controls for reliable application workflows.',
          'Mengimplementasikan migrasi Laravel, seeder, model Eloquent, manajemen versi, aturan validasi, dan kontrol integritas data untuk alur aplikasi yang andal.'
        ),
        t(
          'Improved database reliability and performance through indexing, normalization, caching strategies, and MySQL query tuning.',
          'Meningkatkan keandalan dan performa basis data melalui indexing, normalisasi, strategi caching, dan tuning kueri MySQL.'
        ),
        t(
          'Collaborated with backend, frontend, and business analyst teams and produced technical documentation, including ERDs, data dictionaries, and backup and recovery procedures.',
          'Berkolaborasi dengan tim backend, frontend, dan analis bisnis serta menyusun dokumentasi teknis termasuk ERD, kamus data, dan prosedur backup serta pemulihan.'
        ),
      ],
    },
    {
      title: t(
        'Web Programming Laboratory Assistant',
        'Asisten Laboratorium Pemrograman Web'
      ),
      company: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      location: t('Parepare, Indonesia · On-site', 'Parepare, Indonesia · On-site'),
      period: 'Apr – Jun 2025',
      points: [
        t(
          'Guided Computer Science students through hands-on front-end and back-end development using PHP Native, Laravel, CodeIgniter, JavaScript, and MySQL.',
          'Membimbing mahasiswa Ilmu Komputer dalam pengembangan front-end dan back-end menggunakan PHP Native, Laravel, CodeIgniter, JavaScript, dan MySQL.'
        ),
        t(
          'Provided technical mentoring and troubleshooting for web application architecture, database integration, and system functionality.',
          'Memberikan pendampingan teknis dan troubleshooting untuk arsitektur aplikasi web, integrasi basis data, dan fungsionalitas sistem.'
        ),
        t(
          'Worked with lecturers and laboratory teams to support effective practical sessions and successful final project delivery.',
          'Bekerja sama dengan dosen dan tim laboratorium untuk mendukung kelancaran sesi praktikum dan penyelesaian proyek akhir mahasiswa.'
        ),
      ],
    },
  ]

  const leadershipExperiences = [
    {
      title: t('Chairman', 'Ketua Umum'),
      company: 'Habibie Community of English Enthusiast (HCEE)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan – Dec 2024',
      points: [
        t(
          'Led weekly workshops and speaking clubs to elevate technical English and presentation fluency across campus.',
          'Memimpin lokakarya mingguan dan klub berbicara untuk meningkatkan kemampuan bahasa Inggris teknis serta presentasi mahasiswa.'
        ),
      ],
    },
    {
      title: t('R&D Division Member', 'Anggota Divisi R&D'),
      company: 'Habibie Coding Club (HCC)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan – Dec 2024',
      points: [
        t(
          'Facilitated weekly web engineering trainings and contributed to internal campus software builds.',
          'Memfasilitasi pelatihan rekayasa web mingguan dan berkontribusi dalam pengembangan perangkat lunak internal kampus.'
        ),
      ],
    },
    {
      title: 'Liaison Officer (LO)',
      company: t('PKKMB Orientation Committee · ITH', 'Panitia Orientasi PKKMB · ITH'),
      location: 'Institut Teknologi BJ Habibie',
      period: 'Sep 2024',
      points: [
        t(
          'Mentored incoming 2024 cohort and coordinated campus-wide student induction operations.',
          'Membimbing mahasiswa baru angkatan 2024 dan mengoordinasikan pelaksanaan orientasi tingkat kampus.'
        ),
      ],
    },
    {
      title: t('President', 'Presiden Mahasiswa'),
      company: 'Badan Eksekutif Mahasiswa (BEM) · ITH',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan – Dec 2023',
      points: [
        t(
          'Elected to lead a 20-member executive cabinet overseeing institute-level programs and inter-university collaborations.',
          'Terpilih memimpin kabinet eksekutif beranggotakan 20 pengurus dalam program tingkat institusi dan kolaborasi antaruniversitas.'
        ),
      ],
    },
  ]

  const awards = [
    {
      title: t(
        'Best Graduate at the Institute Level',
        'Lulusan Terbaik Tingkat Institusi'
      ),
      year: '2026',
      category: t('Academic Honor · GPA 3.84', 'Penghargaan Akademik · IPK 3.84'),
      link: '',
    },
    {
      title: t('1st Place — 3D Packaging Design Competition', 'Juara 1 — Kompetisi Desain Kemasan 3D'),
      year: '2025',
      category: t('Design & Engineering', 'Desain & Rekayasa'),
      link: 'https://drive.google.com/file/d/1g5j51tF7lvXPwHp7XaehM8fyNXqCXhN5/view?usp=sharing',
    },
    {
      title: t('Finalist — Line Follower Robot Competition', 'Finalis — Kompetisi Robot Line Follower'),
      year: '2025',
      category: t('Robotics & Embedded', 'Robotika & Embedded'),
      link: 'https://drive.google.com/file/d/1fdqxuoLgz7czhaO-WwrFEUmP8-XhGPbf/view?usp=sharing',
    },
    {
      title: t('2nd Place — Digital Poster Competition (PRESIA)', 'Juara 2 — Kompetisi Poster Digital (PRESIA)'),
      year: '2024',
      category: t('Creative Media', 'Media Kreatif'),
      link: 'https://drive.google.com/file/d/1UzlwsSydoxpNpbBULklFgPEs2I3_YIU-/view?usp=sharing',
    },
    {
      title: t('2nd Place — Digital Poster Competition (PRESIA)', 'Juara 2 — Kompetisi Poster Digital (PRESIA)'),
      year: '2023',
      category: t('Creative Media', 'Media Kreatif'),
      link: 'https://drive.google.com/file/d/1B8BOdDe5I_ALThLrl1XHwyA2CVit9fMQ/view?usp=sharing',
    },
    {
      title: t('3rd Place — Student Pantun Creation (PRESIA)', 'Juara 3 — Cipta Pantun Mahasiswa (PRESIA)'),
      year: '2023',
      category: t('Literature', 'Sastra'),
      link: 'https://drive.google.com/file/d/1V5-9NLvFGigP8o25-ISNGWmj-bxIOmMO/view?usp=sharing',
    },
    {
      title: t('Gold Medal — Mathematics (KSMI National)', 'Medali Emas — Matematika (KSMI Nasional)'),
      year: '2023',
      category: t('National Competition', 'Kompetisi Nasional'),
      link: 'https://drive.google.com/file/d/19gJoZqnJ8yorEifIs9t-sicgXb1OTM4b/view?usp=sharing',
    },
    {
      title: t('Gold Medal — Geography (KSMI National)', 'Medali Emas — Geografi (KSMI Nasional)'),
      year: '2023',
      category: t('National Competition', 'Kompetisi Nasional'),
      link: 'https://drive.google.com/file/d/14J_metYg65h5K92_QzrrOJMhEkMCuIGx/view?usp=sharing',
    },
    {
      title: t('Bronze Medal — Physics (KSMI National)', 'Medali Perunggu — Fisika (KSMI Nasional)'),
      year: '2023',
      category: t('National Competition', 'Kompetisi Nasional'),
      link: 'https://drive.google.com/file/d/15-YCZUeNtqor-q8tlLTjdi4iX2i8MJqB/view?usp=sharing',
    },
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
              {t('03 / Track Record', '03 / Rekam Jejak')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              {t('Experience & Honors', 'Pengalaman & Penghargaan')}
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white/[0.03] border border-white/10 self-start">
            {[
              { id: 'work', label: t(`Experience (${professionalExperiences.length})`, `Pengalaman (${professionalExperiences.length})`) },
              { id: 'leadership', label: t(`Leadership (${leadershipExperiences.length})`, `Organisasi (${leadershipExperiences.length})`) },
              { id: 'awards', label: t(`Honors (${awards.length})`, `Prestasi (${awards.length})`) },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {(tab === 'work' || tab === 'leadership') && (
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {(tab === 'work' ? professionalExperiences : leadershipExperiences).map((item, idx) => (
              <SpatialCard key={idx} className="p-6" tiltStrength={2}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mt-1">
                      <span className="font-mono text-indigo-300/90">{item.company}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="inline-flex items-center gap-1 text-zinc-400">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                  <span className="self-start sm:self-center shrink-0 text-[11px] font-mono text-zinc-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                    {item.period}
                  </span>
                </div>

                <ul className="pt-3 border-t border-white/[0.06] space-y-2">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-indigo-400/70 mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SpatialCard>
            ))}
          </motion.div>
        )}

        {tab === 'awards' && (
          <motion.div
            key="awards"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {awards.map((award, idx) => (
              <SpatialCard
                key={idx}
                className={`p-5 flex flex-col justify-between gap-4 ${
                  idx === 0 ? 'border-indigo-400/25 bg-indigo-500/[0.04]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-2">
                    <span>{award.category}</span>
                    <span className="text-zinc-300">{award.year}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {award.title}
                  </h3>
                </div>
                {award.link && (
                  <a
                    href={award.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{t('Verify', 'Verifikasi')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </SpatialCard>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default ExperienceSection
