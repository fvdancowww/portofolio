'use client'

import { useRef, useMemo, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function SpatialCore({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null)
  const outerWireRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)

  const particlePositions = useMemo(() => {
    const count = 420
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 2.1 + (i % 5) * 0.28
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const scroll = scrollProgress.current
    const px = state.pointer.x
    const py = state.pointer.y

    if (groupRef.current) {
      const targetRotY = px * 0.55 + t * 0.14 + scroll * Math.PI * 1.4
      const targetRotX = -py * 0.4 + Math.sin(t * 0.35) * 0.12 + scroll * 0.8
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 3.5)
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 3.5)
      const breath = 1 + Math.sin(t * 1.1) * 0.035
      groupRef.current.scale.setScalar(breath)
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.z = t * 0.12
      outerWireRef.current.rotation.y = -t * 0.18
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.15
      ring1Ref.current.rotation.z = t * 0.25
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = Math.PI / 3 + Math.cos(t * 0.4) * 0.2
      ring2Ref.current.rotation.z = -t * 0.2
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI / 4
      ring3Ref.current.rotation.y = t * 0.3
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.06 + px * 0.15
      particlesRef.current.rotation.x = py * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
        {/* Inner refracting crystal core */}
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={1.4}
            chromaticAberration={0.35}
            anisotropy={0.3}
            distortion={0.25}
            distortionScale={0.4}
            temporalDistortion={0.2}
            ior={1.45}
            roughness={0.08}
            metalness={0.1}
            color="#e4e4e7"
          />
        </mesh>

        {/* Inner luminescent wireframe core */}
        <mesh scale={0.72}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#a5b4fc"
            emissiveIntensity={1.4}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Outer geodesic wireframe shell */}
        <mesh ref={outerWireRef} scale={1.52}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#a1a1aa" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Multi-axis orbital gyroscope rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.85, 0.008, 16, 120]} />
          <meshBasicMaterial color="#e4e4e7" transparent opacity={0.45} />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[2.15, 0.006, 16, 120]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.35} />
        </mesh>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[2.45, 0.005, 16, 120]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.25} />
        </mesh>
      </Float>

      {/* Fibonacci spatial point lattice */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.025}
          color="#d4d4d8"
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>

      <Sparkles count={45} scale={5.5} size={1.6} speed={0.35} opacity={0.45} color="#c7d2fe" />
    </group>
  )
}

interface SpatialCanvas5DProps {
  className?: string
}

export default function SpatialCanvas5D({ className = '' }: SpatialCanvas5DProps) {
  const [mounted, setMounted] = useState(false)
  const scrollProgress = useRef(0)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress.current = window.scrollY / maxScroll
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!mounted) return null

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[6, 8, 5]} intensity={2.2} color="#ffffff" />
          <pointLight position={[-5, -4, 4]} intensity={1.8} color="#818cf8" />
          <pointLight position={[5, -2, -4]} intensity={1.5} color="#38bdf8" />
          <SpatialCore scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  )
}
