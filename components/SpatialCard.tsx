'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface SpatialCardProps {
  children: React.ReactNode
  className?: string
  tiltStrength?: number
}

/**
 * Interactive 3D perspective card with pointer-tracking light refraction.
 */
export default function SpatialCard({
  children,
  className = '',
  tiltStrength = 5,
}: SpatialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false })

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [tiltStrength, -tiltStrength]), {
    stiffness: 260,
    damping: 26,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-tiltStrength, tiltStrength]), {
    stiffness: 260,
    damping: 26,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width
    const ny = (e.clientY - rect.top) / rect.height
    mouseX.set(nx - 0.5)
    mouseY.set(ny - 0.5)
    setGlowPos({ x: nx * 100, y: ny * 100, active: true })
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setGlowPos((prev) => ({ ...prev, active: false }))
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/20 transition-colors duration-300 ${className}`}
    >
      {/* Dynamic cursor-tracking specular sheen */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,255,255,0.09), transparent 55%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
