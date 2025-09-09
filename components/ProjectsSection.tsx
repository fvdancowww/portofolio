'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, Shield, Brain, Lock, Eye, Zap, Database } from 'lucide-react'

const ProjectsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'Aplikasi WEB PMB ITH',
      category: 'Web Application',
      icon: Database,
      description: 'Sistem pendaftaran mahasiswa baru untuk Institut Teknologi Habibie dengan fitur admin panel dan user interface yang responsif.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Sistem pendaftaran online',
        'Admin panel management',
        'Database management',
        'User authentication'
      ],
      github: 'https://github.com/nugecakep/project-web-pmb-ith-',
      demo: '#',
      color: 'cyber-blue'
    },
    {
      title: 'Aplikasi WEB Monitoring Pembangunan Bappeda Kota Parepare',
      category: 'Web Application',
      icon: Eye,
      description: 'Sistem monitoring pembangunan untuk Badan Perencanaan Pembangunan Daerah Kota Parepare dengan dashboard real-time.',
      image: '/api/placeholder/600/400',
      technologies: ['PHP', 'MySQL', 'Bootstrap', 'Chart.js', 'JavaScript'],
      features: [
        'Dashboard monitoring',
        'Data visualization',
        'Report generation',
        'Real-time updates'
      ],
      github: '#',
      demo: 'http://panrita.bappeda.pareparekota.go.id/',
      color: 'cyber-accent'
    },
    {
      title: 'Sistem Lampu Lalu Lintas Cerdas berbasis IoT dan Sistem Cerdas (Object Detection)',
      category: 'IoT & AI',
      icon: Brain,
      description: 'Sistem lampu lalu lintas cerdas yang menggunakan IoT dan object detection untuk mengoptimalkan arus lalu lintas secara otomatis.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'YOLOv3', 'YOLOv8', 'Arduino', 'OpenCV'],
      features: [
        'Object detection real-time',
        'IoT sensor integration',
        'Automatic traffic control',
        'Data monitoring system'
      ],
      github: 'https://github.com/nugecakep/UAS-PTC-LAMPU-LALU-LINTAS-CERDAS',
      demo: '#',
      color: 'cyber-purple'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-cyber-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Innovative cybersecurity and AI solutions solving real-world security challenges
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className={`absolute -inset-2 bg-${project.color}/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300`} />
              <div className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-cyber-accent/30 transition-all duration-300">
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-cyber-accent/10 to-cyber-blue/10 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <project.icon className={`h-16 w-16 text-${project.color} opacity-50`} />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 bg-${project.color}/20 text-${project.color} text-xs font-medium rounded-full border border-${project.color}/30`}>
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">{project.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Features</h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 3).map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-xs text-gray-400">
                          <div className={`w-1.5 h-1.5 bg-${project.color} rounded-full mr-2 flex-shrink-0`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>


                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded-md">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm rounded-lg transition-colors duration-200"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 flex items-center justify-center px-4 py-2 bg-${project.color}/20 hover:bg-${project.color}/30 text-${project.color} text-sm rounded-lg transition-colors duration-200 border border-${project.color}/30`}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="https://github.com/nugecakep"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-3 border-2 border-cyber-accent text-cyber-accent font-semibold rounded-lg hover:bg-cyber-accent/10 transition-all duration-300"
          >
            <Github className="h-5 w-5 mr-2" />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection 