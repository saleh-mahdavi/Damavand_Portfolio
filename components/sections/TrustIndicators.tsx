'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'

const indicators = [
  { label: 'اعتماد مشتریان', value: '98%' },
  { label: 'پرداخت خسارت', value: '24 ساعت' },
  { label: 'پوشش کشور', value: 'تمام استان‌ها' },
]

export default function TrustIndicators() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-primary-950/20 to-black" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto w-full text-center"
        style={{ opacity }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-20">
            چرا <span className="gradient-text">دماوند</span> را انتخاب کنیم؟
          </h2>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {indicators.map((indicator, index) => (
            <AnimatedText key={index} variant="scale" delay={0.3 + index * 0.1}>
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-950/50 backdrop-blur-sm border border-white/10">
                  <motion.div
                    className="text-5xl font-display font-bold mb-4 gradient-text"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: 0.5 + index * 0.2,
                    }}
                  >
                    {indicator.value}
                  </motion.div>
                  <p className="text-xl text-gray-300">{indicator.label}</p>
                </div>
              </motion.div>
            </AnimatedText>
          ))}
        </div>

        <AnimatedText variant="fadeUp" delay={0.6}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full font-semibold text-xl shadow-2xl shadow-primary-500/50 hover:shadow-primary-500/70 transition-all"
          >
            هم‌اکنون شروع کنید
          </motion.button>
        </AnimatedText>
      </motion.div>
    </section>
  )
}

