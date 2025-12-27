'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'
import Mascot from '@/components/ui/Mascot'

interface Achievement {
  value: number
  suffix: string
  label: string
  description: string
}

const achievements: Achievement[] = [
  { value: 500000, suffix: '+', label: 'مشتریان راضی', description: 'در سراسر کشور' },
  { value: 25, suffix: '+', label: 'سال تجربه', description: 'در صنعت بیمه' },
  { value: 98, suffix: '%', label: 'رضایت مشتریان', description: 'از خدمات ما' },
  { value: 24, suffix: '/7', label: 'پشتیبانی', description: 'همیشه در کنار شما' },
]

function AnimatedCounter({ end, suffix, startAnimation }: { end: number; suffix: string; startAnimation: boolean }) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (startAnimation && !hasStarted) {
      setHasStarted(true)
      let startTime: number
      let animationFrame: number

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / 2000, 1)
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        setCount(Math.floor(easeOutQuart * end))

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)

      return () => {
        if (animationFrame) cancelAnimationFrame(animationFrame)
      }
    }
  }, [end, startAnimation, hasStarted])

  return (
    <span>
      {count.toLocaleString('fa-IR')}
      {suffix}
    </span>
  )
}

function AnimatedChart({ percentage, delay }: { percentage: number; delay: number }) {
  return (
    <div className="relative w-full h-4 bg-gray-200 rounded-full overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay, ease: 'easeOut' }}
      />
    </div>
  )
}

export default function AchievementsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [sectionInView, setSectionInView] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [80, 0])

  // Trigger counter animation when section comes into view
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (latest > 0.2 && !sectionInView) {
        setSectionInView(true)
      }
    })
    return () => unsubscribe()
  }, [scrollYProgress, sectionInView])

  // Parallax and mascot reactions
  const bgY1 = useTransform(scrollYProgress, [0, 1], [0, 50])
  const bgY2 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const mascotY = useTransform(scrollYProgress, [0, 0.5, 1], [0, -20, 0])
  const mascotScale = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [1, 1.15, 1])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center overflow-hidden bg-gradient-to-b from-white to-green-50/20"
    >
      {/* Floating abstract shapes background */}
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY1,
          background: 'radial-gradient(circle at 50% 30%, rgba(34,197,94,0.1) 0%, transparent 70%)',
        }}
      />
      
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY2,
          background: 'radial-gradient(circle at 50% 70%, rgba(16,185,129,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Floating shapes */}
      {Array.from({ length: 12 }).map((_, i) => {
        const seed = i * 0.3
        const left = ((Math.sin(seed) * 45 + 50) % 100)
        const top = ((Math.cos(seed * 1.5) * 45 + 50) % 100)
        return (
          <motion.div
            key={i}
            className="absolute w-24 h-24 rounded-full blur-xl opacity-15"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              background: 'radial-gradient(circle, rgba(34,197,94,0.4) 0%, transparent 70%)',
            }}
            animate={{
              x: [0, Math.sin(seed) * 40, 0],
              y: [0, Math.cos(seed) * 40, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 10 + i * 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.2,
            }}
          />
        )
      })}

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity, y }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-center">
            <span className="gradient-text">دستاوردها و رشد</span>
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            اعداد و آمار که نشان‌دهنده اعتماد و تعهد ماست
          </p>
        </AnimatedText>

        {/* Animated counters grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="relative p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-primary-200/30 hover:border-primary-400/50 transition-all group shadow-lg hover:shadow-xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-primary-500/0 group-hover:bg-primary-500/5 transition-colors duration-500" />

              <div className="relative z-10">
                <motion.div
                  className="text-5xl md:text-6xl font-display font-bold mb-4 gradient-text"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                    delay: 0.3 + index * 0.1,
                  }}
                  onAnimationComplete={() => {
                    // Trigger counter animation when scale animation completes
                  }}
                >
                  <AnimatedCounter 
                    end={achievement.value} 
                    suffix={achievement.suffix} 
                    startAnimation={sectionInView}
                  />
                </motion.div>

                <h3 className="text-xl md:text-2xl font-bold mb-2 text-gray-900">
                  {achievement.label}
                </h3>

                <p className="text-gray-600 text-sm md:text-base">
                  {achievement.description}
                </p>
              </div>

              {/* Decorative dot */}
              <motion.div
                className="absolute top-4 right-4 w-3 h-3 bg-primary-500 rounded-full"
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
          ))}
        </div>

        {/* Animated charts */}
        <div className="max-w-4xl mx-auto space-y-8">
          <AnimatedText variant="fadeUp" delay={0.6}>
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 text-gray-900">
              رضایت مشتریان
            </h3>
          </AnimatedText>

          {[
            { label: 'کیفیت خدمات', percentage: 98 },
            { label: 'سرعت پاسخگویی', percentage: 95 },
            { label: 'پرداخت خسارت', percentage: 97 },
            { label: 'پشتیبانی', percentage: 99 },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="space-y-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + index * 0.15 }}
            >
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-800">{item.label}</span>
                <span className="text-primary-700 font-bold">{item.percentage}%</span>
              </div>
              <AnimatedChart percentage={item.percentage} delay={0.8 + index * 0.15} />
            </motion.div>
          ))}
        </div>

        {/* Mascot reaction */}
        <motion.div
          className="absolute bottom-10 right-10 hidden lg:block"
          style={{
            y: mascotY,
            scale: mascotScale,
          }}
        >
          <Mascot variant="subtle" className="w-24 h-24 opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  )
}

