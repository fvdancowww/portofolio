'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Mail, Download, Brain, Code2, Database, Terminal, MapPin, Phone, ArrowDown } from 'lucide-react'
import * as THREE from 'three'

// 3D Animated Metallic Monochrome Sphere
function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.25
    }
  })

  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2.2}>
      <MeshDistortMaterial
        color="#e4e4e7"
        attach="material"
        distort={0.35}
        speed={1.2}
        roughness={0.2}
        metalness={0.7}
        transparent
        opacity={0.85}
        wireframe={false}
      />
    </Sphere>
  )
}

// Floating Tech Badge Component
function FloatingBadge({ icon: Icon, label, delay = 0 }: { icon: React.ComponentType<any>, label: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="hidden md:flex items-center space-x-2 px-3 py-2 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.03)]"
    >
      <Icon className="h-4 w-4 text-zinc-300" />
      <span className="text-xs font-mono tracking-wider text-zinc-400">{label}</span>
    </motion.div>
  )
}

const HeroSection = () => {
  const [isHovered, setIsHovered] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Subtle radial ambient spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.06),transparent_60%)] pointer-events-none" />
      
      {/* 3D Background Canvas */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {isMounted && (
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.8} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
              <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#a1a1aa" />
              <AnimatedSphere />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Suspense>
          </Canvas>
        )}
      </div>

      {/* Floating Badges */}
      <div className="absolute inset-0 pointer-events-none max-w-7xl mx-auto px-8">
        <div className="absolute top-32 left-12">
          <FloatingBadge icon={Brain} label="AI & MACHINE LEARNING" delay={0.5} />
        </div>
        <div className="absolute top-44 right-12">
          <FloatingBadge icon={Code2} label="FULL-STACK ARCHITECTURE" delay={0.7} />
        </div>
        <div className="absolute bottom-36 left-16">
          <FloatingBadge icon={Database} label="DATABASE & DATA PIPELINES" delay={0.9} />
        </div>
        <div className="absolute bottom-40 right-16">
          <FloatingBadge icon={Terminal} label="SYSTEM ADMINISTRATION" delay={1.1} />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Status Chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/15 text-zinc-300 text-xs font-mono mb-8 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>OPEN FOR OPPORTUNITIES & COLLABORATIONS</span>
          </motion.div>

          {/* Name */}
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 whitespace-nowrap"
            whileHover={{ scale: 1.01 }}
          >
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              MUHAMMAD ANUGRAH
            </span>
          </motion.h1>

          {/* Animated Dynamic Subtitle */}
          <div className="text-xl sm:text-2xl md:text-3xl font-light text-zinc-400 mb-6 h-12 flex items-center justify-center">
            <span className="mr-2 text-zinc-500 font-mono">//</span>
            <TypeAnimation
              sequence={[
                'FULLSTACK DEVELOPER',
                2200,
                'DATABASE ENGINEER',
                2200,
                'SOFTWARE ENGINEER',
                2200,
                'AI ENGINEER',
                2200,
              ]}
              wrapper="span"
              speed={45}
              className="text-white font-medium tracking-wide"
              repeat={Infinity}
            />
          </div>

          {/* Location & Quick Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs sm:text-sm text-zinc-400 mb-8 font-mono"
          >
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-white" />
              Parepare, South Sulawesi, Indonesia
            </span>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <a href="tel:+6285299899127" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-white" />
              +62 852-9989-9127
            </a>
            <span className="text-zinc-700 hidden sm:inline">•</span>
            <a href="mailto:muhmmdanugrahh@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-4 h-4 text-white" />
              muhmmdanugrahh@gmail.com
            </a>
          </motion.div>

          {/* Brief Professional Bio */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light"
          >
            Computer Science graduate with a <span className="text-white font-medium">GPA of 3.84/4.00</span> and broad experience in AI Engineering, Full-Stack Development, Data Engineering, and System & Database Administration.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <motion.a
              href="https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-semibold text-sm rounded-xl transition-all duration-300 hover:bg-zinc-200 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download CV / Resume</span>
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-3.5 border border-white/20 bg-white/[0.03] text-white font-medium text-sm rounded-xl transition-all duration-300 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm"
            >
              View Featured Projects
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center justify-center space-x-4"
          >
            {[ 
              { icon: Github, href: 'https://github.com/nugecakep', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/muhmmdanugrah', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:muhmmdanugrahh@gmail.com', label: 'Email' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-white/[0.03] border border-white/10 rounded-xl text-zinc-400 hover:text-white hover:border-white/30 hover:bg-white/10 transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <motion.a
          href="#about"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-zinc-500 hover:text-white transition-colors"
          aria-label="Scroll down to About"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </section>
  )
}

export default HeroSection 