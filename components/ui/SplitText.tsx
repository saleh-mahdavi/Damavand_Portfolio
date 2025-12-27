'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'

interface SplitTextProps {
  children: string
  className?: string
  delay?: number
}

export default function SplitText({ children, className = '', delay = 0 }: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  const words = children.split(' ')

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="inline-block mr-2 overflow-hidden"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              duration: 0.6,
              delay: delay + wordIndex * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  )
}

