'use client'

import { motion, MotionValue, useTransform } from 'framer-motion'
import { ReactNode } from 'react'

interface ParallaxLayerProps {
  children: ReactNode
  scrollYProgress: MotionValue<number>
  speed?: number
  className?: string
}

export default function ParallaxLayer({ 
  children, 
  scrollYProgress,
  speed = 0.5, 
  className = '',
}: ParallaxLayerProps) {
  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`])

  return (
    <motion.div
      style={{ y }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  )
}

