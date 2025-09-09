'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Calendar, ExternalLink, Shield, Brain, Cloud, Lock } from 'lucide-react'
import clsx from 'clsx'

const CertificationsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certifications = [
    {
      name: 'Certified Fundamentals in Cybersecurity Fortinet',
      short: 'FCF',
      issuer: 'Fortinet',
      date: '2024',
      expires: '2027',
      icon: Shield,
      color: 'cyber-purple',
      description: 'Fundamental cybersecurity concepts and Fortinet security solutions certification.',
      credentialId: 'FCF-Real',
      status: 'Active',
      category: 'Cybersecurity',
      url: 'https://drive.google.com/file/d/1153HxPQfrN3P9m9hIkZW1Lyd-YNSD08j/view?usp=sharing'
    },
    {
      name: 'Cybersecurity Attack and Defense Fundamentals',
      short: 'Coursera',
      issuer: 'Coursera',
      date: '2024',
      expires: 'Lifetime',
      icon: Shield,
      color: 'cyber-blue',
      description: 'Comprehensive cybersecurity attack and defense strategies certification.',
      credentialId: 'Coursera-CADF',
      status: 'Active',
      category: 'Cybersecurity',
      url: 'https://drive.google.com/file/d/1FyexyYvX6ESUHcimuXQ6CwCjVWM_Ki-k/view?usp=sharing'
    },
    {
      name: 'Google IT Support Professional Certificate',
      short: 'Google IT',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Cloud,
      color: 'cyber-yellow',
      description: 'Comprehensive IT support and troubleshooting certification from Google.',
      credentialId: 'Google-IT-001',
      status: 'Active',
      category: 'IT Support',
      url: 'https://drive.google.com/file/d/15RtIf1910ndcpgMwJUshtNCaRjzXNPPZ/view?usp=sharing'
    },
    {
      name: 'IBM Cybersecurity Analyst Professional Certificate',
      short: 'IBM Cyber',
      issuer: 'IBM',
      date: '2024',
      expires: 'Lifetime',
      icon: Shield,
      color: 'cyber-accent',
      description: 'Advanced cybersecurity analysis and threat detection certification from IBM.',
      credentialId: 'IBM-Cyber-001',
      status: 'Active',
      category: 'Cybersecurity',
      url: 'https://drive.google.com/file/d/1ZcigJBDwUBny6sbMkUkL3sl4npRWaZrX/view?usp=sharing'
    },
    {
      name: 'IT Security: Defense Against Digital Dark Arts',
      short: 'Google Security',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Lock,
      color: 'cyber-purple',
      description: 'Advanced IT security and digital defense strategies certification.',
      credentialId: 'Google-Security-001',
      status: 'Active',
      category: 'IT Security',
      url: 'https://drive.google.com/file/d/103dLFAOF2z642cytMnMOmreesQu4Angw/view?usp=sharing'
    },
    {
      name: 'Network Defense Essentials (NDE)',
      short: 'NDE',
      issuer: 'EC-Council',
      date: '2024',
      expires: 'Lifetime',
      icon: Shield,
      color: 'cyber-blue',
      description: 'Essential network defense and security monitoring certification.',
      credentialId: 'EC-NDE-001',
      status: 'Active',
      category: 'Network Security',
      url: 'https://drive.google.com/file/d/1KA6iLRHZwHMUZLVFGb0evJKvPAwfQ-E3/view?usp=sharing'
    },
    {
      name: 'Operating Systems and You: Becoming a Power User',
      short: 'OS Power User',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Brain,
      color: 'cyber-yellow',
      description: 'Advanced operating systems management and power user techniques.',
      credentialId: 'Google-OS-001',
      status: 'Active',
      category: 'Operating Systems',
      url: 'https://drive.google.com/file/d/1Cj7I_A23f0hni5O2rPArn2x7oZnrZsDy/view?usp=sharing'
    },
    {
      name: 'Microsoft Word GCF Certification',
      short: 'Word GCF',
      issuer: 'GCF Global',
      date: '2024',
      expires: 'Lifetime',
      icon: Award,
      color: 'cyber-accent',
      description: 'Microsoft Word proficiency and document management certification.',
      credentialId: 'GCF-Word-001',
      status: 'Active',
      category: 'Productivity',
      url: 'https://drive.google.com/file/d/1NQbctyQds1Pz89AA7VsewHyFOFblBjKA/view?usp=sharing'
    },
    {
      name: 'The Bits and Bytes of Computer Networking',
      short: 'Networking',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Cloud,
      color: 'cyber-blue',
      description: 'Comprehensive computer networking fundamentals and protocols certification.',
      credentialId: 'Google-Net-001',
      status: 'Active',
      category: 'Networking',
      url: 'https://drive.google.com/file/d/1J2KoBg7kHL4lEj87MXIKAgPmDhkQtU3h/view?usp=sharing'
    },
    {
      name: 'Technical Support Fundamentals',
      short: 'Tech Support',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Brain,
      color: 'cyber-yellow',
      description: 'Fundamental technical support and customer service skills certification.',
      credentialId: 'Google-Tech-001',
      status: 'Active',
      category: 'Technical Support',
      url: 'https://drive.google.com/file/d/1K4JI4WXVA6QgH34dq9pwBSI0L8wD-Hek/view?usp=sharing'
    },
    {
      name: 'System Administration and IT Infrastructure Services',
      short: 'SysAdmin',
      issuer: 'Google',
      date: '2024',
      expires: 'Lifetime',
      icon: Cloud,
      color: 'cyber-purple',
      description: 'System administration and IT infrastructure management certification.',
      credentialId: 'Google-Sys-001',
      status: 'Active',
      category: 'System Administration',
      url: 'https://drive.google.com/file/d/1tytQ7xZERa_DBbFynh4TdxMFGzAuyd7Z/view?usp=sharing'
    },
    {
      name: 'Data Analysis Fundamentals',
      short: 'Data Analysis',
      issuer: 'MySkill',
      date: '2024',
      expires: 'Lifetime',
      icon: Brain,
      color: 'cyber-accent',
      description: 'Fundamental data analysis and statistical methods certification.',
      credentialId: 'MySkill-Data-001',
      status: 'Active',
      category: 'Data Analysis',
      url: 'https://drive.google.com/file/d/1pCwqRjdg4LcX2hDI44Z_-ttW4a8m3nlY/view?usp=sharing'
    },
    {
      name: 'Professional Web Penetration Testing (PWPT)',
      short: 'PWPT',
      issuer: 'Unknown',
      date: '2024',
      expires: 'Lifetime',
      icon: Shield,
      color: 'cyber-accent',
      description: 'Professional certification in web penetration testing.',
      credentialId: 'PWPT-2024',
      status: 'Active',
      category: 'Web Security',
      url: 'https://drive.google.com/file/d/1w8zodJmYsoY3cQr2TvYAFnZNL-RGsP73/view?usp=sharing'
    }
  ]

  const achievements = [
    { label: 'Total Certifications', value: '12', icon: Award },
    { label: 'Active Certifications', value: '12', icon: Shield },
    { label: 'Years Experience', value: '5+', icon: Calendar },
    { label: 'CPE Credits', value: '200+', icon: Brain }
  ]

  return (
    <section id="certifications" className="py-20 bg-cyber-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6">
            Certifications & Credentials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Industry-recognized certifications demonstrating expertise in cybersecurity and AI technologies
          </p>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-cyber-accent/20 rounded-xl blur-lg opacity-50" />
                <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
                  <div className="flex justify-center mb-3">
                    <achievement.icon className="h-8 w-8 text-cyber-accent" />
                  </div>
                  <div className="text-2xl font-bold text-cyber-accent mb-1">
                    {achievement.value}
                  </div>
                  <div className="text-sm text-gray-400">{achievement.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              {/* Hover background */}
              <div
                className={clsx(
                  'absolute -inset-2 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300',
                  `bg-${cert.color}/20`
                )}
              />

              {/* Card */}
              <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-cyber-accent/30 transition-all duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={clsx('p-3 rounded-lg', `bg-${cert.color}/20`)}>
                      <cert.icon className={clsx('h-6 w-6', `text-${cert.color}`)} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">{cert.short}</h3>
                      <p className="text-xs text-gray-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <span
                    className={clsx(
                      'px-2 py-1 text-xs font-medium rounded',
                      `bg-${cert.color}/20 text-${cert.color} border border-${cert.color}/30`
                    )}
                  >
                    {cert.status}
                  </span>
                </div>

                {/* Name */}
                <h4 className="text-sm font-semibold text-white mb-3">{cert.name}</h4>

                {/* Description */}
                <p className="text-sm text-gray-300 mb-4 line-clamp-2">{cert.description}</p>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Issued:</span>
                    <span className="text-gray-300">{cert.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Expires:</span>
                    <span className="text-gray-300">{cert.expires}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Category:</span>
                    <span className="text-gray-300">{cert.category}</span>
                  </div>
                </div>

                {/* Credential ID */}
                <div className="p-3 bg-cyber-bg/50 rounded-lg mb-4">
                  <div className="text-xs text-gray-400 mb-1">Credential ID:</div>
                  <div className="font-mono text-xs text-gray-300">{cert.credentialId}</div>
                </div>

                {/* Verify Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => cert.url && window.open(cert.url, '_blank')}
                  className={clsx(
                    'w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200',
                    `bg-${cert.color}/10 border border-${cert.color}/30 text-${cert.color} hover:bg-${cert.color}/20`
                  )}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Verify Credential
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection