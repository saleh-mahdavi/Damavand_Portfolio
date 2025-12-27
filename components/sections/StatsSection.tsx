'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'

interface Stat {
  value: number
  suffix: string
  label: string
  description?: string
}

const stats: Stat[] = [
  { value: 500000, suffix: '+', label: 'مشتریان راضی', description: 'در سراسر کشور' },
  { value: 25, suffix: '+', label: 'سال تجربه', description: 'در صنعت بیمه' },
  { value: 98, suffix: '%', label: 'رضایت مشتریان', description: 'از خدمات ما' },
  { value: 24, suffix: '/7', label: 'پشتیبانی', description: 'همیشه در کنار شما' },
]

function AnimatedCounter({ end, suffix, duration = 2 }: { end: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [end, duration])

  return (
    <span>
      {count.toLocaleString('fa-IR')}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center"
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, rgba(14,165,233,0.1) 0%, transparent 70%),
            linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(217,70,239,0.05) 50%, rgba(0,0,0,0) 100%)
          `,
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity, y }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-20 text-center">
            <span className="gradient-text">آمار و دستاوردها</span>
          </h2>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <AnimatedText key={index} variant="scale" delay={0.3 + index * 0.1}>
              <motion.div
                className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-950/50 backdrop-blur-sm border border-white/10 hover:border-primary-500/50 transition-all group"
                whileHover={{ scale: 1.05, y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:to-accent-500/10 transition-opacity duration-500" />

                <div className="relative z-10">
                  <motion.div
                    className="text-5xl md:text-6xl font-display font-bold mb-4 gradient-text"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  >
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </motion.div>

                  <h3 className="text-xl md:text-2xl font-semibold mb-2 text-white">
                    {stat.label}
                  </h3>

                  {stat.description && (
                    <p className="text-gray-400 text-sm md:text-base">
                      {stat.description}
                    </p>
                  )}
                </div>

                {/* Decorative element */}
                <motion.div
                  className="absolute top-4 left-4 w-2 h-2 bg-primary-500 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              </motion.div>
            </AnimatedText>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

