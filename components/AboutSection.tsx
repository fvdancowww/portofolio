'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Award, FolderGit2, CheckCircle2, MapPin, Calendar, BookOpen } from 'lucide-react'
import ProfileImage from './ProfileImage'

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const highlights = [
    {
      icon: GraduationCap,
      value: '3.84 / 4.00',
      label: 'GPA Score',
      subtext: 'Institut Teknologi BJ Habibie',
    },
    {
      icon: FolderGit2,
      value: '12+',
      label: 'Engineered Projects',
      subtext: 'AI, Full Stack & Systems',
    },
    {
      icon: CheckCircle2,
      value: '25+',
      label: 'Certifications',
      subtext: 'Dicoding, Google, Fortinet',
    },
    {
      icon: Award,
      value: '8',
      label: 'Awards & Honors',
      subtext: 'National & Regional Competitions',
    },
  ]

  return (
    <section id="about" className="py-24 relative bg-[#070707]">
      {/* Decorative ambient boundary */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-400 text-xs font-mono mb-4">
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Professional Summary
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Bridging cutting-edge Artificial Intelligence with resilient Full-Stack architectures and reliable database systems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Side - Profile Photo & Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <ProfileImage size={320} />

            {/* Education Badge Card under Profile */}
            <div className="mt-8 w-full max-w-sm p-5 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md">
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-white/10 text-white flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Bachelor of Computer Science</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Institut Teknologi Bacharuddin Jusuf Habibie</p>
                  <div className="flex items-center space-x-3 mt-3 text-[11px] font-mono text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-zinc-400" />
                      Sep 2022 - Apr 2026
                    </span>
                    <span>•</span>
                    <span className="text-white font-medium">GPA: 3.84 / 4.00</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Detailed Narrative & Core Focus */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
              
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>Who I Am</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-zinc-300 font-mono font-normal">
                  Parepare, Indonesia
                </span>
              </h3>

              <p className="text-zinc-300 leading-relaxed text-sm sm:text-base mb-4 font-light">
                Computer Science graduate with a <strong className="text-white font-medium">GPA of 3.84/4.00</strong> and broad experience in <strong className="text-white font-medium">AI Engineering, Full-Stack Development, Data Engineering, and System & Database Administration</strong>.
              </p>

              <p className="text-zinc-400 leading-relaxed text-sm sm:text-base mb-6 font-light">
                Skilled in developing software solutions, managing and processing data, designing and maintaining information systems, and implementing AI-based solutions. Strong analytical, problem-solving, communication, and teamwork abilities, with experience across academic, government, and technology-driven initiatives.
              </p>

              {/* Core Strengths Grid */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs font-mono text-white font-semibold mb-1">
                    AI & Machine Learning
                  </div>
                  <div className="text-xs text-zinc-400">
                    Computer Vision, NLP, BERTopic, TF-IDF, predictive risk modeling.
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs font-mono text-white font-semibold mb-1">
                    Full-Stack Development
                  </div>
                  <div className="text-xs text-zinc-400">
                    Laravel, Vue.js, Inertia.js, Next.js, React, Node.js, Tailwind CSS.
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs font-mono text-white font-semibold mb-1">
                    Database Engineering
                  </div>
                  <div className="text-xs text-zinc-400">
                    MySQL schema design, normalization, indexing, query optimization & migrations.
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-xs font-mono text-white font-semibold mb-1">
                    Leadership & Teamwork
                  </div>
                  <div className="text-xs text-zinc-400">
                    BEM President, HCEE Chairman, Lab Teaching Assistant, Project Lead.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights / Stats Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md text-center hover:border-white/25 transition-all duration-300 group"
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <item.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1 tracking-tight">
                {item.value}
              </div>
              <div className="text-xs font-semibold text-zinc-300 mb-1">
                {item.label}
              </div>
              <div className="text-[11px] text-zinc-500 font-mono">
                {item.subtext}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection 