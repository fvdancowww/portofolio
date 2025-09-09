'use client'

import { useState, useRef, Suspense } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Mail, Download, Shield, Brain, Lock, Cpu } from 'lucide-react'
import * as THREE from 'three'

// 3D Animated Sphere
function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#00ff88"
        attach="material"
        distort={0.5}
        speed={1.5}
        roughness={0.2}
        transparent
        opacity={0.8}
      />
    </Sphere>
  )
}

// Floating Icons Component
function FloatingIcon({ icon: Icon, delay = 0 }: { icon: React.ComponentType<any>, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="relative"
    >
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-cyber-accent/10 rounded-full blur-xl"
      />
      <motion.div
        whileHover={{ scale: 1.2, rotate: 15 }}
        className="relative bg-cyber-secondary/80 backdrop-blur-sm border border-cyber-accent/30 rounded-full p-4 cyber-glow"
      >
        <Icon className="h-6 w-6 text-cyber-accent" />
      </motion.div>
    </motion.div>
  )
}

const HeroSection = () => {
  const [isHovered, setIsHovered] = useState(false)

  const techIcons = [
    { icon: Shield, delay: 0.5 },
    { icon: Brain, delay: 0.7 },
    { icon: Lock, delay: 0.9 },
    { icon: Cpu, delay: 1.1 },
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 matrix-bg opacity-30" />
      
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <AnimatedSphere />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Suspense>
        </Canvas>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20">
          <FloatingIcon icon={Shield} delay={0.5} />
        </div>
        <div className="absolute top-40 right-32">
          <FloatingIcon icon={Brain} delay={0.7} />
        </div>
        <div className="absolute bottom-40 left-32">
          <FloatingIcon icon={Lock} delay={0.9} />
        </div>
        <div className="absolute bottom-20 right-20">
          <FloatingIcon icon={Cpu} delay={1.1} />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Name and Title */}
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-cyber-blue text-glow">
              Muhammad Anugrah
            </span>
          </motion.h1>

          {/* Animated Subtitle */}
          <div className="text-2xl md:text-4xl font-light mb-8 h-16">
            <TypeAnimation
              sequence={[
                'Cybersecurity Engineer',
                2000,
                'Penetration Testing',
                2000,
                'AI Engineer',
                2000,
                'Machine Learning Engineer',
                2000,
                'Deep Learning Engineer',
                2000,
                'Database Engineer',
                2000,
                'Backend Developer',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple"
              repeat={Infinity}
            />
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
           Computer Science Student
           Student at the B.J. Habibie Institute of Technology.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
          >
            <motion.a
              href="https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 136, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="relative px-8 py-4 bg-cyber-accent text-cyber-bg font-semibold rounded-lg transition-all duration-300 hover:bg-cyber-accent/90"
            >
              <span className="flex items-center space-x-2">
                <Download className="h-5 w-5" />
                <span>Download CV</span>
              </span>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-cyber-accent/20 rounded-lg blur-lg -z-10"
                />
              )}
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-cyber-blue text-cyber-blue font-semibold rounded-lg transition-all duration-300 hover:bg-cyber-blue/10 hover:shadow-lg hover:shadow-cyber-blue/20"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="flex items-center justify-center space-x-6"
          >
            {[ 
              { icon: Github, href: 'https://github.com/nugecakep', color: 'hover:text-white' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-anugrah-612051268?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', color: 'hover:text-cyber-blue' },
              { icon: Mail, href: 'mailto:muhmmdanugrahh@gmail.com', color: 'hover:text-cyber-accent' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 bg-cyber-secondary/50 backdrop-blur-sm border border-gray-700 rounded-lg text-gray-400 ${social.color} transition-all duration-300 cyber-glow`}
              >
                <social.icon className="h-6 w-6" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-cyber-accent rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-cyber-accent rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection 