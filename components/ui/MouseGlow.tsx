'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function MouseGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hoveredElement, setHoveredElement] = useState<string | null>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Detect hover on interactive elements
    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('button, a, [role="button"]')) {
        setHoveredElement('button')
      } else {
        setHoveredElement(null)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseEnter)
    }
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 w-32 h-32 pointer-events-none z-30 rounded-full"
      style={{
        x: mousePosition.x - 64,
        y: mousePosition.y - 64,
        background: hoveredElement
          ? 'radial-gradient(circle, rgba(34,197,94,0.25) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)',
        filter: 'blur(20px)',
      }}
      animate={{
        scale: hoveredElement ? [1, 1.5, 1] : [1, 1.2, 1],
        opacity: hoveredElement ? [0.3, 0.5, 0.3] : [0.15, 0.25, 0.15],
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 25,
        mass: 0.3,
        scale: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        },
        opacity: {
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
    />
  )
}

