'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface MascotProps {
  className?: string
  variant?: 'default' | 'subtle' | 'prominent'
}

export default function Mascot({ className = '', variant = 'default' }: MascotProps) {
  const [isHovered, setIsHovered] = useState(false)

  const variants = {
    default: {
      opacity: 0.9,
      scale: 1,
    },
    subtle: {
      opacity: 0.4,
      scale: 0.9,
    },
    prominent: {
      opacity: 1,
      scale: 1.1,
    },
  }

  const currentVariant = variants[variant]

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: currentVariant.opacity, 
        scale: isHovered ? currentVariant.scale * 1.1 : currentVariant.scale,
        y: [0, -8, 0],
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      transition={{ 
        duration: 1, 
        ease: [0.22, 1, 0.36, 1],
        y: {
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        },
        scale: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
        },
      }}
    >
      <motion.svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_30px_rgba(34,197,94,0.4)]"
        animate={{
          filter: ['drop-shadow(0 0 30px rgba(34,197,94,0.4))', 'drop-shadow(0 0 40px rgba(34,197,94,0.6))', 'drop-shadow(0 0 30px rgba(34,197,94,0.4))'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient id="mascotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#16a34a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.85" />
          </linearGradient>
          <filter id="mascotGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Shield-like shape */}
        <motion.path
          d="M60 25 L95 45 L90 75 L75 95 L45 95 L30 75 L25 45 Z"
          fill="url(#mascotGradient)"
          filter="url(#mascotGlow)"
          animate={{
            opacity: [0.9, 1, 0.9],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Inner accent */}
        <motion.circle
          cx="60"
          cy="55"
          r={12}
          fill="none"
          stroke="#86efac"
          strokeWidth="2"
          animate={{
            opacity: [0.7, 0.9, 0.7],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            transformOrigin: '60px 55px',
          }}
        />

        {/* Center point */}
        <circle
          cx="60"
          cy="55"
          r="4"
          fill="#dcfce7"
          opacity="0.95"
        />
      </motion.svg>

      {/* Glowing aura effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-primary-500/30 blur-2xl -z-10"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </motion.div>
  )
}
