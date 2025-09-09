'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Shield, Brain, Code, Award } from 'lucide-react'
import ProfileImage from './ProfileImage'

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const stats = [
    {
      icon: Shield,
      number: '50+',
      label: 'Security Projects',
      color: 'text-cyber-accent',
      bgColor: 'bg-cyber-accent/10',
    },
    {
      icon: Brain,
      number: '25+',
      label: 'AI Models',
      color: 'text-cyber-blue',
      bgColor: 'bg-cyber-blue/10',
    },
    {
      icon: Code,
      number: '100K+',
      label: 'Lines of Code',
      color: 'text-cyber-purple',
      bgColor: 'bg-cyber-purple/10',
    },
    {
      icon: Award,
      number: '15+',
      label: 'Certifications',
      color: 'text-cyber-yellow',
      bgColor: 'bg-cyber-yellow/10',
    },
  ]

  return (
    <section id="about" className="py-20 bg-cyber-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional portfolio showcasing expertise in technology and innovation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <ProfileImage size={320} />
          </motion.div>

          {/* Right Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyber-accent/20 to-cyber-blue/20 rounded-lg blur-lg opacity-50" />
              <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-cyber-accent/30 rounded-lg p-8 hover:border-cyber-blue/30 transition-all duration-300">
                <h3 className="text-2xl font-bold text-cyber-accent mb-4">
                  About Me
                </h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  I am a passionate technology professional with expertise in innovative solutions and cutting-edge technologies. 
                  My mission is to develop creative and efficient systems that solve real-world problems and drive digital transformation.
                </p>
                <p className="text-gray-300 leading-relaxed mb-6">
                  With extensive experience in modern development practices, system architecture, and emerging technologies, 
                  I specialize in creating scalable solutions that deliver exceptional user experiences and business value.
                </p>
                
                {/* Personal Highlights */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-3 bg-cyber-bg/30 rounded-lg border border-gray-700/30">
                    <div className="text-2xl font-bold text-cyber-accent">5+</div>
                    <div className="text-xs text-gray-400">Years Experience</div>
                  </div>
                  <div className="text-center p-3 bg-cyber-bg/30 rounded-lg border border-gray-700/30">
                    <div className="text-2xl font-bold text-cyber-blue">50+</div>
                    <div className="text-xs text-gray-400">Projects Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className={`absolute -inset-2 ${stat.bgColor} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center cyber-glow">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                </div>
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Preview */}
      </div>
    </section>
  )
}

export default AboutSection 