'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, MapPin, Building, Shield, Brain, Code, Award } from 'lucide-react'

const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const experiences = [
    {
      title: 'BEM President',
      company: 'BEM Institut Teknologi Bacharuddin Jusuf Habibie',
      location: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      period: 'January - December 2023',
      type: 'Organization',
      icon: Award,
      description: '',
      achievements: [],
      technologies: []
    },
    {
      title: 'General Chair',
      company: 'Habibie Community of English Enthusiast',
      location: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      period: 'January – December 2024',
      type: 'Organization',
      icon: Award,
      description: '',
      achievements: [],
      technologies: []
    },
    {
      title: 'Liaison Officer (LO)',
      company: 'PKKMB',
      location: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      period: 'September 2024',
      type: 'Committee',
      icon: Award,
      description: '',
      achievements: [],
      technologies: []
    },
    {
      title: 'Research and Development Division Member',
      company: 'Habibie Coding Club',
      location: 'Institut Teknologi Bacharuddin Jusuf Habibie',
      period: 'January - December 2024',
      type: 'Organization',
      icon: Award,
      description: '',
      achievements: [],
      technologies: []
    },
  ]

  return (
    <section id="experience" className="py-20 bg-cyber-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6">
            Professional Experience & Achievements
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Building secure, intelligent systems across leading cybersecurity organizations
          </p>
        </motion.div>

        {/* Experience Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6 text-center">Experience</h3>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-accent to-cyber-blue opacity-30" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1 z-10">
                  <div className="w-8 h-8 bg-cyber-accent rounded-full border-4 border-cyber-bg flex items-center justify-center">
                    <experience.icon className="h-4 w-4 text-cyber-bg" />
                  </div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-12 md:ml-0`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="relative group"
                  >
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyber-accent/10 to-cyber-blue/10 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-xl p-8 hover:border-cyber-accent/30 transition-all duration-300">
                      {/* Header */}
                      <div className="mb-6">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-white">{experience.title}</h3>
                          <span className="px-3 py-1 bg-cyber-accent/20 text-cyber-accent text-xs font-medium rounded-full">
                            {experience.type}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-gray-400 text-sm mb-4">
                          <div className="flex items-center space-x-1">
                            <Building className="h-4 w-4" />
                            <span>{experience.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{experience.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{experience.period}</span>
                          </div>
                        </div>

                        <p className="text-gray-300 leading-relaxed mb-6">
                          {experience.description}
                        </p>
                      </div>

                      {/* Achievements and Technologies sections removed as requested */}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Achievements Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6 text-center">Achievements</h3>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* Card for each achievement */}
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">2nd Place Digital Poster Competition for Students (PRESIA)</h4>
                  <p className="text-xs text-gray-400">2024</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Digital poster competition for students, PRESIA 2024.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1UzlwsSydoxpNpbBULklFgPEs2I3_YIU-/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">2nd Place Digital Poster Competition for Students (PRESIA)</h4>
                  <p className="text-xs text-gray-400">2023</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Digital poster competition for students, PRESIA 2023.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1B8BOdDe5I_ALThLrl1XHwyA2CVit9fMQ/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">1st Runner-up Pantun Creation Competition for Students (PRESIA)</h4>
                  <p className="text-xs text-gray-400">2023</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Pantun creation competition for students, PRESIA 2023.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1V5-9NLvFGigP8o25-ISNGWmj-bxIOmMO/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Gold Medal in Mathematics for Students (KSMI)</h4>
                  <p className="text-xs text-gray-400">2023</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Indonesian Student Science Competition (KSMI) in Mathematics, 2023.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/19gJoZqnJ8yorEifIs9t-sicgXb1OTM4b/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Gold Medal in Geography for Students (KSMI)</h4>
                  <p className="text-xs text-gray-400">2023</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Indonesian Student Science Competition (KSMI) in Geography, 2023.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/14J_metYg65h5K92_QzrrOJMhEkMCuIGx/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Bronze Medal in Physics for Students (KSMI)</h4>
                  <p className="text-xs text-gray-400">2023</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Indonesian Student Science Competition (KSMI) in Physics, 2023.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/15-YCZUeNtqor-q8tlLTjdi4iX2i8MJqB/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">1st Place 3D Package Design</h4>
                  <p className="text-xs text-gray-400">Year not specified</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">1st place in 3D package design competition.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1g5j51tF7lvXPwHp7XaehM8fyNXqCXhN5/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Line Follower Finalist</h4>
                  <p className="text-xs text-gray-400">Year not specified</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Finalist in Line Follower competition.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1fdqxuoLgz7czhaO-WwrFEUmP8-XhGPbf/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
            </motion.div>
            <motion.div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-white text-lg">Top 15 Poetry Event</h4>
                  <p className="text-xs text-gray-400">Year not specified</p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">Top 15 in student poetry event.</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://drive.google.com/file/d/1fdqxuoLgz7czhaO-WwrFEUmP8-XhGPbf/view?usp=sharing', '_blank')}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent hover:bg-cyber-accent/20"
              >
                <Award className="h-4 w-4 mr-2" />
                Verify Achievement
              </motion.button>
        </motion.div>
          </div>
        </div>
        {/* Call to Action removed as requested */}
      </div>
    </section>
  )
}

export default ExperienceSection 