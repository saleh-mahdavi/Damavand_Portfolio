'use client'

import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      {/* Placeholder for logo - replace with actual logo component */}
      <div className="relative w-28 h-10 md:w-36 md:h-14 bg-white/90 backdrop-blur-md border border-primary-200/40 rounded-lg flex items-center justify-center transition-all hover:border-primary-500/60 hover:bg-white group overflow-hidden shadow-md shadow-primary-500/10">
        {/* Subtle glow effect */}
        <motion.div
          className="absolute inset-0 bg-primary-500/20 rounded-lg blur-xl"
          animate={{
            opacity: [0.3, 0.5, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <span className="relative z-10 text-gray-800 group-hover:text-primary-700 text-xs md:text-sm font-bold transition-colors">
          LOGO
        </span>

        {/* Hover glow border */}
        <motion.div
          className="absolute inset-0 border-2 border-primary-500/0 rounded-lg group-hover:border-primary-500/40 transition-all"
          initial={false}
        />
      </div>
    </motion.div>
  )
}
