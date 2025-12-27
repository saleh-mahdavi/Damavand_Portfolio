'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'
import Mascot from '@/components/ui/Mascot'

export default function ProtectionSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0])
  
  // Parallax layers
  const bgY1 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const bgY2 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const mascotScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1])
  const mascotRotate = useTransform(scrollYProgress, [0, 1], [0, 5])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Multi-layer parallax background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-green-50/30 to-white" />
      
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY1,
          background: 'radial-gradient(circle at 30% 50%, rgba(34,197,94,0.08) 0%, transparent 60%)',
        }}
      />
      
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY2,
          background: 'radial-gradient(circle at 70% 50%, rgba(16,185,129,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Floating abstract shapes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const seed = i * 0.5
        const left = ((Math.sin(seed) * 40 + 50) % 100)
        const top = ((Math.cos(seed * 2) * 40 + 50) % 100)
        return (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-full blur-2xl opacity-20"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              background: 'radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 70%)',
            }}
            animate={{
              x: [0, Math.sin(seed) * 30, 0],
              y: [0, Math.cos(seed) * 30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          />
        )
      })}

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity, y }}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <AnimatedText variant="fadeUp" delay={0.2}>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                <span className="gradient-text">حفاظت مطمئن</span>
              </h2>
            </AnimatedText>

            <AnimatedText variant="fadeUp" delay={0.4}>
              <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
                ما از آنچه برای شما مهم است محافظت می‌کنیم
              </p>
            </AnimatedText>

            <AnimatedText variant="fadeUp" delay={0.6}>
              <p className="text-lg text-gray-600 leading-relaxed">
                با راه‌حل‌های بیمه‌ای جامع، ما یک سپر محافظتی قدرتمند برای شما و عزیزانتان ایجاد می‌کنیم.
                از بیمه خودرو تا بیمه عمر، هر خدمت ما با دقت طراحی شده تا بهترین محافظت را ارائه دهد.
              </p>
            </AnimatedText>

            {/* Features with micro animations */}
            <div className="space-y-4 mt-10">
              {[
                { icon: '🛡️', text: 'پوشش کامل و جامع' },
                { icon: '⚡', text: 'پرداخت سریع خسارت' },
                { icon: '🎯', text: 'راه‌حل‌های سفارشی' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + index * 0.2 }}
                >
                  <motion.div
                    className="text-3xl"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <span className="text-lg text-gray-700 font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Shield visual metaphor with mascot */}
          <div className="relative flex items-center justify-center">
            <motion.div
              className="relative"
              style={{
                scale: mascotScale,
                rotate: mascotRotate,
              }}
            >
              {/* Shield layers */}
              {[1, 2, 3].map((layer) => (
                <motion.div
                  key={layer}
                  className="absolute inset-0 border-4 rounded-full"
                  style={{
                    width: `${120 + layer * 60}px`,
                    height: `${120 + layer * 60}px`,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    borderColor: `rgba(34,197,94,${0.3 / layer})`,
                  }}
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.2 / layer, 0.4 / layer, 0.2 / layer],
                  }}
                  transition={{
                    duration: 3 + layer,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: layer * 0.3,
                  }}
                />
              ))}

              {/* Center mascot */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 1 }}
              >
                <Mascot variant="default" className="w-32 h-32 md:w-40 md:h-40" />
              </motion.div>

              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-primary-500/20 blur-3xl -z-10"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}


