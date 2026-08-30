'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, MapPin, Building2, Briefcase, Users, Award, ExternalLink, ChevronRight } from 'lucide-react'

const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeCategory, setActiveCategory] = useState<'professional' | 'organization' | 'awards'>('professional')

  const professionalExperiences = [
    {
      title: 'Regional Officer',
      company: 'Wo-Men In Tech Security',
      location: 'Hybrid',
      period: 'Jan - Apr 2026',
      type: 'Cybersecurity & Community',
      points: [
        'Planned and executed community cybersecurity initiatives, including Cybercast, Cybercafe, and Cybertrip, by aligning program goals with participant needs and available operational resources.',
        'Created strategic roadmaps, execution timelines, project proposals, and data-driven activity reports to keep programs structured, measurable, and outcome-oriented.',
        'Coordinated communication and delivery across cross-functional and multi-organizational stakeholders while maintaining cost-conscious execution.'
      ]
    },
    {
      title: 'Teaching Assistant - Database Management Systems',
      company: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      location: 'Parepare, Indonesia (On-site)',
      period: 'Oct 2025 - Jan 2026',
      type: 'Academic Instruction',
      points: [
        'Delivered practical sessions on relational database design, ERD development, normalization, and SQL concepts covering DDL, DML, and DCL.',
        'Mentored students in developing and optimizing final database projects based on real-world case studies, including complex queries, indexing, and transaction management.',
        'Evaluated assignments and practical examinations objectively and provided actionable technical feedback.'
      ]
    },
    {
      title: 'Lead Database Engineer & Backend Developer',
      company: 'BAPPEDA Parepare',
      location: 'Parepare, Indonesia (On-site)',
      period: 'Mar - Oct 2025',
      type: 'Government Enterprise System',
      points: [
        'Led the design and optimization of scalable relational database schemas for a regional development monitoring system, translating program, budget, and quarterly realization workflows into normalized MySQL data models.',
        'Implemented Laravel migrations, seeders, Eloquent models, version management, validation rules, and data integrity controls for reliable application workflows.',
        'Improved database reliability and performance through indexing, normalization, caching strategies, and MySQL query tuning.',
        'Collaborated with backend, frontend, and business analyst teams and produced technical documentation, including ERDs, data dictionaries, and backup and recovery procedures.'
      ]
    },
    {
      title: 'Web Programming Laboratory Assistant',
      company: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      location: 'Parepare, Indonesia (On-site)',
      period: 'Apr - Jun 2025',
      type: 'Academic Instruction',
      points: [
        'Guided Computer Science students through hands-on front-end and back-end development using PHP Native, Laravel, CodeIgniter, JavaScript, and MySQL.',
        'Provided technical mentoring and troubleshooting for web application architecture, database integration, and system functionality.',
        'Worked with lecturers and laboratory teams to support effective practical sessions and successful final project delivery.'
      ]
    }
  ]

  const organizationalExperiences = [
    {
      title: 'Chairman',
      company: 'Habibie Community of English Enthusiast (HCEE)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan - Dec 2024',
      type: 'Leadership',
      points: [
        'Led the community to enhance students’ English proficiency through workshops and speaking clubs.',
        'Organized weekly structured training sessions focusing on communication, presentation, and language skill development.'
      ]
    },
    {
      title: 'Research & Development Division Member',
      company: 'Habibie Coding Club (HCC)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan - Dec 2024',
      type: 'Technical Community',
      points: [
        'Conducted weekly training sessions on web development fundamentals and frameworks for campus peers.',
        'Contributed to internal campus-based software engineering and open web development projects.'
      ]
    },
    {
      title: 'Liaison Officer (LO)',
      company: 'PKKMB (Orientation Committee)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Sep 2024',
      type: 'Event Committee',
      points: [
        'Acted as primary liaison and mentor for incoming students of the 2024 cohort.',
        'Ensured seamless coordination, orientation briefing, and execution of the campus-wide student induction program.'
      ]
    },
    {
      title: 'President',
      company: 'Badan Eksekutif Mahasiswa (BEM)',
      location: 'Institut Teknologi BJ Habibie',
      period: 'Jan - Dec 2023',
      type: 'Executive Leadership',
      points: [
        'Elected to lead the supreme student executive organization at the institute level with 20 executive cabinet members.',
        'Coordinated, planned, and successfully executed large-scale institutional student programs, inter-university collaborations, and institutional governance.'
      ]
    }
  ]

  const awards = [
    {
      title: '1st Place — 3D Packaging Design Competition',
      year: '2025',
      category: 'Design & Engineering',
      link: 'https://drive.google.com/file/d/1g5j51tF7lvXPwHp7XaehM8fyNXqCXhN5/view?usp=sharing'
    },
    {
      title: 'Finalist — Line Follower Robot Competition',
      year: '2025',
      category: 'Robotics & Embedded Systems',
      link: 'https://drive.google.com/file/d/1fdqxuoLgz7czhaO-WwrFEUmP8-XhGPbf/view?usp=sharing'
    },
    {
      title: '2nd Place — Digital Poster Competition (PRESIA)',
      year: '2024',
      category: 'Digital Creative Media',
      link: 'https://drive.google.com/file/d/1UzlwsSydoxpNpbBULklFgPEs2I3_YIU-/view?usp=sharing'
    },
    {
      title: '2nd Place — Digital Poster Competition (PRESIA)',
      year: '2023',
      category: 'Digital Creative Media',
      link: 'https://drive.google.com/file/d/1B8BOdDe5I_ALThLrl1XHwyA2CVit9fMQ/view?usp=sharing'
    },
    {
      title: '3rd Place (Honorable Mention) — Student Pantun Creation (PRESIA)',
      year: '2023',
      category: 'Literature & Creative Arts',
      link: 'https://drive.google.com/file/d/1V5-9NLvFGigP8o25-ISNGWmj-bxIOmMO/view?usp=sharing'
    },
    {
      title: 'Gold Medal — Mathematics, National Student Competition (KSMI)',
      year: '2023',
      category: 'National Academic Competition',
      link: 'https://drive.google.com/file/d/19gJoZqnJ8yorEifIs9t-sicgXb1OTM4b/view?usp=sharing'
    },
    {
      title: 'Gold Medal — Geography, National Student Competition (KSMI)',
      year: '2023',
      category: 'National Academic Competition',
      link: 'https://drive.google.com/file/d/14J_metYg65h5K92_QzrrOJMhEkMCuIGx/view?usp=sharing'
    },
    {
      title: 'Bronze Medal — Physics, National Student Competition (KSMI)',
      year: '2023',
      category: 'National Academic Competition',
      link: 'https://drive.google.com/file/d/15-YCZUeNtqor-q8tlLTjdi4iX2i8MJqB/view?usp=sharing'
    }
  ]

  return (
    <section id="experience" className="py-24 bg-[#070707] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 text-xs font-mono mb-4">
            <span>TRACK RECORD</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Experience & Achievements
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Demonstrated impact across engineering leadership, software delivery, and competitive achievements.
          </p>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveCategory('professional')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === 'professional'
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Professional Experience</span>
            </button>
            <button
              onClick={() => setActiveCategory('organization')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === 'organization'
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Leadership & Org</span>
            </button>
            <button
              onClick={() => setActiveCategory('awards')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === 'awards'
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Awards & Honors</span>
            </button>
          </div>
        </div>

        {/* Professional Experience Tab */}
        {activeCategory === 'professional' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {professionalExperiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/25 transition-all duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-zinc-200 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 mt-1">
                      <span className="flex items-center gap-1 text-zinc-300">
                        <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white font-mono text-[11px]">
                      {exp.period}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 space-y-2.5">
                  {exp.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-white/50 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Organizational Experience Tab */}
        {activeCategory === 'organization' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {organizationalExperiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/25 transition-all duration-300 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-zinc-200 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 mt-1">
                      <span className="flex items-center gap-1 text-zinc-300">
                        <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white font-mono text-[11px]">
                      {exp.period}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 space-y-2.5">
                  {exp.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-white/50 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Awards Tab */}
        {activeCategory === 'awards' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
          >
            {awards.map((award, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md hover:border-white/25 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[11px] font-mono">
                      {award.year}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {award.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-zinc-200 transition-colors leading-snug">
                    {award.title}
                  </h4>
                </div>

                {award.link && (
                  <div className="mt-5 pt-3 border-t border-white/5">
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      <Award className="w-3.5 h-3.5 mr-1.5 text-white" />
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default ExperienceSection 