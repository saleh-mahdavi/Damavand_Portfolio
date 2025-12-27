'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function MouseInteractive() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      {/* Large gradient blob following mouse */}
      <motion.div
        className="fixed top-0 left-0 w-[700px] h-[700px] pointer-events-none z-0 mix-blend-multiply opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(34,197,94,0.3) 0%, rgba(16,185,129,0.15) 40%, transparent 70%)',
        }}
        animate={{
          x: mousePosition.x - 350,
          y: mousePosition.y - 350,
        }}
        transition={{
          type: 'spring',
          stiffness: 50,
          damping: 30,
          mass: 0.5,
        }}
      />

      {/* Small light dots following mouse */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="fixed top-0 left-0 w-4 h-4 pointer-events-none z-0"
          style={{
            background: 'radial-gradient(circle, rgba(34,197,94,0.6) 0%, transparent 70%)',
            borderRadius: '50%',
          }}
          animate={{
            x: mousePosition.x - 8 + (i * 20),
            y: mousePosition.y - 8 + (i * 15),
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.5, 1],
          }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 20,
            delay: i * 0.1,
          }}
        />
      ))}

      {/* Floating shapes following mouse */}
      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none z-0"
          style={{
            width: `${20 + i * 10}px`,
            height: `${20 + i * 10}px`,
            border: '2px solid rgba(34,197,94,0.3)',
            borderRadius: '50%',
            x: mousePosition.x - (10 + i * 5) + (i % 2 === 0 ? 30 : -30),
            y: mousePosition.y - (10 + i * 5) + (i % 2 === 0 ? -30 : 30),
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  )
}

