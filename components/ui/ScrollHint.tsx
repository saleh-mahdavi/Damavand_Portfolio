'use client'

import { motion } from 'framer-motion'

export default function ScrollHint() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 2.5 }}
    >
      {/* Scroll text */}
      <motion.div
        className="text-primary-700 text-xs font-bold uppercase tracking-wider"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        اسکرول کنید
      </motion.div>

      {/* Animated scroll icon */}
      <motion.div
        className="relative w-8 h-12 border-2 border-primary-600/60 rounded-full flex justify-center items-start p-2 bg-white/80 backdrop-blur-sm shadow-lg"
        animate={{ 
          borderColor: ['rgba(34,197,94,0.6)', 'rgba(34,197,94,0.9)', 'rgba(34,197,94,0.6)'],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Scroll dot */}
        <motion.div
          className="w-1.5 h-3 bg-primary-600 rounded-full"
          animate={{ 
            y: [0, 20, 0],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Pulse rings */}
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border-2 border-primary-600/30 rounded-full w-8 h-12"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Arrow down hint */}
      <motion.div
        className="absolute -bottom-6 text-primary-600"
        animate={{
          y: [0, 5, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ↓
      </motion.div>
    </motion.div>
  )
}
