'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'

interface Service {
  title: string
  description: string
  icon: string
  features: string[]
}

const services: Service[] = [
  {
    title: 'بیمه خودرو',
    description: 'پوشش کامل و جامع برای خودروی شما با بهترین قیمت و خدمات',
    icon: '🚗',
    features: ['پوشش کامل خسارت', 'پرداخت سریع', 'خدمات 24/7'],
  },
  {
    title: 'بیمه عمر',
    description: 'آینده‌ای امن برای شما و عزیزانتان با برنامه‌های متنوع',
    icon: '👨‍👩‍👧‍👦',
    features: ['طرح‌های متنوع', 'بازگشت سرمایه', 'پوشش کامل'],
  },
  {
    title: 'بیمه مسئولیت',
    description: 'محافظت در برابر خطرات و مسئولیت‌های احتمالی',
    icon: '🛡️',
    features: ['پوشش وسیع', 'پشتیبانی کامل', 'راه‌حل‌های سفارشی'],
  },
  {
    title: 'بیمه آتش‌سوزی',
    description: 'حفاظت از دارایی‌های شما در برابر آتش و حوادث',
    icon: '🔥',
    features: ['ارزیابی دقیق', 'پرداخت عادلانه', 'بازسازی سریع'],
  },
]

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  
  // Parallax layers
  const bgY1 = useTransform(scrollYProgress, [0, 1], [0, 40])
  const bgY2 = useTransform(scrollYProgress, [0, 1], [0, -40])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Parallax background */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-50/30 via-white to-white" />
      
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY1,
          background: 'radial-gradient(circle at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 60%)',
        }}
      />
      
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY2,
          background: 'radial-gradient(circle at 80% 50%, rgba(16,185,129,0.06) 0%, transparent 60%)',
        }}
      />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-center">
            <span className="gradient-text">خدمات ما</span>
          </h2>
          <p className="text-xl text-gray-600 text-center mb-20 max-w-2xl mx-auto">
            راه‌حل‌های بیمه‌ای جامع برای تمام نیازهای شما
          </p>
        </AnimatedText>

        {/* Services grid with reveal animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 80, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                perspective: '1000px',
              }}
            >
              <motion.div
                className="relative p-8 h-full rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-primary-200/30 overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                whileHover={{ 
                  y: -10,
                  borderColor: 'rgba(34,197,94,0.5)',
                }}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-400/0 group-hover:from-primary-500/10 group-hover:to-primary-400/10 transition-opacity duration-500"
                />

                {/* Floating icon */}
                <motion.div
                  className="text-6xl mb-6 relative z-10"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.2,
                    ease: 'easeInOut',
                  }}
                  whileHover={{ 
                    scale: 1.2,
                    rotate: 10,
                  }}
                >
                  {service.icon}
                </motion.div>

                <h3 className="text-2xl font-bold mb-4 relative z-10 text-gray-900">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 relative z-10 leading-relaxed">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2 relative z-10">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-gray-700"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.15 + featureIndex * 0.1 }}
                    >
                      <motion.span
                        className="text-primary-600"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: featureIndex * 0.3,
                        }}
                      >
                        ✓
                      </motion.span>
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Hover arrow */}
                <motion.div
                  className="absolute bottom-6 left-6 text-2xl text-primary-600 relative z-10"
                  initial={{ x: 0, opacity: 0.5 }}
                  whileHover={{ x: 10, opacity: 1 }}
                >
                  →
                </motion.div>

                {/* Decorative glow */}
                <motion.div
                  className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}


