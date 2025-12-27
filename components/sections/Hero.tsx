'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'
import SplitText from '@/components/ui/SplitText'
import Mascot from '@/components/ui/Mascot'
import Logo from '@/components/ui/Logo'
import ScrollHint from '@/components/ui/ScrollHint'
import MouseGlow from '@/components/ui/MouseGlow'
import BackgroundPattern from '@/components/ui/BackgroundPattern'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95])
  const y = useTransform(scrollYProgress, [0, 0.6], [0, -20])

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Background pattern with parallax */}
      <BackgroundPattern />

      {/* Mouse glow effect */}
      <MouseGlow />

      {/* Logo - Top left */}
      <div className="absolute top-6 left-6 md:top-8 md:left-8 z-50">
        <Logo />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        style={{ opacity, scale, y }}
      >
        {/* Mascot - Center, subtle integration */}
        <motion.div
          className="flex justify-center mb-6 md:mb-8"
          initial={{ opacity: 0, scale: 0.3, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.4, 
            ease: [0.22, 1, 0.36, 1],
            type: 'spring',
            stiffness: 100,
          }}
        >
          <Mascot variant="default" className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28" />
        </motion.div>

        {/* Company name */}
        <AnimatedText variant="reveal" delay={0.6}>
          <motion.span
            className="block text-sm md:text-base mb-8 text-primary-700 font-bold tracking-wider uppercase"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            شرکت بیمه دماوند
          </motion.span>
        </AnimatedText>

        {/* Main headline - animated split text */}
        <AnimatedText variant="fadeUp" delay={0.8}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold mb-6 md:mb-8 leading-[1.1]">
            <span className="text-gray-900 block">
              <SplitText delay={1}>
                مثل کوه
              </SplitText>
            </span>
            <br className="hidden sm:block" />
            <span className="gradient-text block mt-2 md:mt-4">
              <SplitText delay={1.4}>
                پشتتان هستیم
              </SplitText>
            </span>
          </h1>
        </AnimatedText>

        {/* Description */}
        <AnimatedText variant="fadeUp" delay={1.6}>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed px-4 font-medium">
            تجربه‌ای فراموش‌نشدنی از خدمات بیمه‌ای با تکنولوژی پیشرفته و طراحی نوآورانه
          </p>
        </AnimatedText>

        {/* CTA Buttons */}
        <AnimatedText variant="scale" delay={1.8}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(34,197,94,0.3)' }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 rounded-full font-bold text-base md:text-lg shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all relative overflow-hidden group text-white"
            >
              <span className="relative z-10">شروع کنید</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-400"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                borderColor: 'rgba(34,197,94,0.8)',
                backgroundColor: 'rgba(34,197,94,0.08)',
              }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border-2 border-primary-600/50 rounded-full font-bold text-base md:text-lg backdrop-blur-sm hover:border-primary-600/80 transition-all relative group bg-white text-gray-800 hover:text-primary-700 shadow-lg"
            >
              <span className="relative z-10">بیشتر بدانید</span>
            </motion.button>
          </div>
        </AnimatedText>
      </motion.div>

      {/* Scroll hint */}
      <ScrollHint />
    </section>
  )
}
