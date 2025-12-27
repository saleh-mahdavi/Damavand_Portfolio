'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'
import Mascot from '@/components/ui/Mascot'

interface NewsItem {
  id: number
  title: string
  excerpt: string
  date: string
  category: string
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: 'راهنمای کامل انتخاب بیمه خودرو مناسب',
    excerpt: 'چگونه بهترین بیمه خودرو را برای خود انتخاب کنید؟ راهنمای جامع ما را مطالعه کنید.',
    date: '۱۴۰۳/۱۰/۱۵',
    category: 'راهنما',
  },
  {
    id: 2,
    title: 'بیمه هوشمند: آینده صنعت بیمه',
    excerpt: 'تکنولوژی‌های نوین چگونه صنعت بیمه را متحول می‌کنند؟ در مورد بیمه هوشمند بیشتر بدانید.',
    date: '۱۴۰۳/۱۰/۱۰',
    category: 'تکنولوژی',
  },
  {
    id: 3,
    title: '۱۰ نکته مهم برای کاهش حق بیمه',
    excerpt: 'راهکارهای عملی برای کاهش هزینه بیمه بدون کاهش پوشش. این نکات را از دست ندهید.',
    date: '۱۴۰۳/۱۰/۰۵',
    category: 'نکات',
  },
  {
    id: 4,
    title: 'پوشش‌های جدید بیمه مسئولیت',
    excerpt: 'با پوشش‌های جدید بیمه مسئولیت ما، از خود و کسب‌وکارتان به بهترین شکل محافظت کنید.',
    date: '۱۴۰۳/۱۰/۰۱',
    category: 'خدمات',
  },
]

export default function NewsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [60, 0])

  // Mascot reaction to scroll
  const mascotX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [-50, 0, 0, 50])
  const mascotOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.4, 0.4, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-green-50/20 to-white"
    >
      {/* Background layers */}
      <div className="absolute inset-0" />
      
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(34,197,94,0.06) 0%, transparent 70%)',
        }}
      />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto w-full"
        style={{ opacity, y }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-center">
            <span className="gradient-text">اخبار و بینش‌ها</span>
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            آخرین اخبار، راهنماها و بینش‌های مفید در مورد بیمه
          </p>
        </AnimatedText>

        {/* News grid with scroll-triggered reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="relative group"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="relative p-6 h-full rounded-xl bg-white/90 backdrop-blur-sm border border-primary-200/30 overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
                whileHover={{ 
                  y: -8,
                  borderColor: 'rgba(34,197,94,0.5)',
                  backgroundColor: 'rgba(255,255,255,1)',
                }}
              >
                {/* Category badge */}
                <motion.div
                  className="absolute top-4 right-4 px-3 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-full"
                  whileHover={{ scale: 1.1 }}
                >
                  {item.category}
                </motion.div>

                {/* Content */}
                <div className="mt-8 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-primary-700 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">{item.date}</span>
                    <motion.div
                      className="text-primary-600 font-bold"
                      whileHover={{ x: 5 }}
                    >
                      بیشتر ←
                    </motion.div>
                  </div>
                </div>

                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-400/0 group-hover:from-primary-500/5 group-hover:to-primary-400/5 transition-opacity duration-500 rounded-xl"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full font-bold text-lg text-white shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(34,197,94,0.3)' }}
            whileTap={{ scale: 0.98 }}
          >
            مشاهده همه اخبار
          </motion.button>
        </motion.div>

        {/* Mascot guiding attention */}
        <motion.div
          className="absolute bottom-20 left-10 hidden xl:block pointer-events-none"
          style={{
            x: mascotX,
            opacity: mascotOpacity,
          }}
        >
          <Mascot variant="subtle" className="w-20 h-20" />
        </motion.div>
      </motion.div>
    </section>
  )
}


