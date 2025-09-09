'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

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
      <div className="absolute -inset-6 bg-gradient-to-r from-cyber-accent/20 to-cyber-blue/20 rounded-full blur-2xl opacity-50" />
      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-cyber-accent/30 bg-gradient-to-br from-cyber-accent/10 to-cyber-blue/10 hover:border-cyber-blue/50 transition-all duration-300">
        
        {/* Profile Image */}
        {!imageError && (
          <Image
            src="/images/profile/avatar.jpg"
            alt="Profile Photo"
            fill
            className={`object-cover transition-opacity duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onError={handleImageError}
            onLoad={handleImageLoad}
            priority
          />
        )}

        {/* Fallback Placeholder */}
        <div className={`w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center group hover:from-gray-600 hover:to-gray-700 transition-all duration-300 ${
          imageError || !imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="text-center">
            <div className="w-24 h-24 bg-cyber-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:bg-cyber-accent/30 transition-colors duration-300">
              <svg className="w-16 h-16 text-cyber-accent" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-cyber-accent text-sm font-mono group-hover:text-cyber-blue transition-colors duration-300">
              {imageError ? 'Add Your Photo' : 'Loading...'}
            </p>
            <p className="text-gray-400 text-xs mt-2">
              {imageError ? 'public/images/profile/avatar.jpg' : ''}
            </p>
          </div>
        </div>

        {/* Upload Overlay (for future enhancement) */}
        {/* Removed upload overlay and icon */}
      </div>
    </div>
  )
}

export default ProfileImage 