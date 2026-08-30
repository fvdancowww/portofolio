'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ProfileImageProps {
  size?: number
  className?: string
}

const ProfileImage = ({ size = 320, className = "" }: ProfileImageProps) => {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Subtle silver halo */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-white/10 to-white/5 rounded-3xl blur-2xl opacity-60" />
      <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/15 bg-zinc-900/60 shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:border-white/30 transition-all duration-300">
        
        {/* Profile Image */}
        {!imageError && (
          <Image
            src="/images/profile/avatar.jpg"
            alt="Muhammad Anugrah"
            fill
            className={`object-cover transition-all duration-700 ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            onError={handleImageError}
            onLoad={handleImageLoad}
            priority
          />
        )}

        {/* Fallback Placeholder */}
        <div className={`w-full h-full bg-zinc-900 flex items-center justify-center ${
          imageError || !imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="text-center p-6">
            <div className="w-20 h-20 bg-white/10 rounded-2xl mx-auto mb-4 flex items-center justify-center border border-white/10">
              <span className="font-mono text-2xl font-bold text-white">MA</span>
            </div>
            <p className="text-white text-sm font-mono">
              {imageError ? 'Muhammad Anugrah' : 'Loading...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileImage 