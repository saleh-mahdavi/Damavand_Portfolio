'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function BackgroundPattern() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Parallax transforms for different layers
  const layer1Y = useTransform(scrollYProgress, [0, 1], [0, 50])
  const layer2Y = useTransform(scrollYProgress, [0, 1], [0, -50])
  const layer3Y = useTransform(scrollYProgress, [0, 1], [0, 30])
  const layer4Y = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base white background */}
      <div className="absolute inset-0 bg-white" />

      {/* Layer 1 - Soft green gradient blob */}
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-40"
        style={{
          y: layer1Y,
          background: 'radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Layer 2 - Abstract curved lines */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        style={{ y: layer2Y }}
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(34,197,94,0.15)" />
            <stop offset="100%" stopColor="rgba(34,197,94,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,400 Q360,300 720,350 T1440,400"
          stroke="url(#lineGradient1)"
          strokeWidth="2"
          fill="none"
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.path
          d="M0,500 Q360,450 720,500 T1440,550"
          stroke="url(#lineGradient1)"
          strokeWidth="1.5"
          fill="none"
          animate={{
            pathLength: [0, 1, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </motion.svg>

      {/* Layer 3 - Soft organic blobs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-2xl opacity-30"
        style={{
          y: layer3Y,
          background: 'radial-gradient(ellipse, rgba(16,185,129,0.25) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Layer 4 - Geometric shapes */}
      <motion.svg
        className="absolute bottom-1/4 left-1/4"
        style={{ y: layer4Y }}
        width="300"
        height="300"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx="150"
          cy="150"
          r="80"
          fill="none"
          stroke="rgba(34,197,94,0.1)"
          strokeWidth="1"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.svg>

      {/* Layer 5 - Additional gradient accent */}
      <motion.div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-25"
        style={{
          y: layer1Y,
          background: 'radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}

