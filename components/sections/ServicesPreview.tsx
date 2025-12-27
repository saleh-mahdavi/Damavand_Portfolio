'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'

interface Service {
  title: string
  description: string
  icon: string
  color: string
}

const services: Service[] = [
  {
    title: 'بیمه خودرو',
    description: 'پوشش کامل و جامع برای خودروی شما با بهترین قیمت',
    icon: '🚗',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'بیمه عمر',
    description: 'آینده‌ای امن برای شما و عزیزانتان',
    icon: '👨‍👩‍👧‍👦',
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'بیمه مسئولیت',
    description: 'محافظت در برابر خطرات و مسئولیت‌های احتمالی',
    icon: '🛡️',
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'بیمه آتش‌سوزی',
    description: 'حفاظت از دارایی‌های شما در برابر آتش',
    icon: '🔥',
    color: 'from-orange-500 to-red-500',
  },
]

export default function ServicesPreview() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-center">
            <span className="gradient-text">خدمات ما</span>
          </h2>
          <p className="text-xl text-gray-400 text-center mb-20 max-w-2xl mx-auto">
            راه‌حل‌های بیمه‌ای جامع برای تمام نیازهای شما
          </p>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimatedText key={index} variant="fadeUp" delay={0.3 + index * 0.1}>
              <motion.div
                className="relative group cursor-pointer"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative p-8 h-full rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-950/80 backdrop-blur-sm border border-white/10 overflow-hidden">
                  {/* Animated background gradient on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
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
                    }}
                  >
                    {service.icon}
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-4 relative z-10 text-white">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 relative z-10 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Hover arrow */}
                  <motion.div
                    className="absolute bottom-6 left-6 text-2xl relative z-10"
                    initial={{ x: 0, opacity: 0.5 }}
                    whileHover={{ x: 10, opacity: 1 }}
                  >
                    →
                  </motion.div>

                  {/* Decorative gradient border */}
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10`}
                  />
                </div>
              </motion.div>
            </AnimatedText>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

