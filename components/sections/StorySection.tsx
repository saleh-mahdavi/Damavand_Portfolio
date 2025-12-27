'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import AnimatedText from '@/components/ui/AnimatedText'
import ParallaxLayer from '@/components/ui/ParallaxLayer'

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-32 px-6 flex items-center justify-center"
    >
      {/* Background with depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto"
        style={{ opacity, scale }}
      >
        <AnimatedText variant="fadeUp" delay={0.2}>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-center">
            <span className="gradient-text">داستان ما</span>
          </h2>
        </AnimatedText>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedText variant="slide" delay={0.4}>
            <div className="space-y-6">
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                در دنیایی پر از عدم اطمینان، ما در کنار شما هستیم تا آینده‌ای امن و مطمئن بسازید.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                شرکت بیمه دماوند با بیش از دو دهه تجربه، به عنوان یکی از پیشگامان صنعت بیمه،
                با ترکیب تکنولوژی پیشرفته و خدمات انسانی، راه‌حل‌های بیمه‌ای منحصر به فردی ارائه می‌دهد.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                ما معتقدیم که بیمه فقط یک قرارداد نیست، بلکه یک تعهد عمیق برای محافظت از آنچه برای شما مهم است.
              </p>
            </div>
          </AnimatedText>

          <div className="relative">
            <ParallaxLayer speed={0.3} scrollYProgress={scrollYProgress}>
              <AnimatedText variant="scale" delay={0.6}>
                <div className="relative">
                {/* Visual metaphor - protective shield */}
                <motion.div
                  className="relative w-full aspect-square flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  {/* Animated circles representing protection layers */}
                  {[1, 2, 3].map((layer) => (
                    <motion.div
                      key={layer}
                      className="absolute border-2 rounded-full"
                      style={{
                        width: `${layer * 120}px`,
                        height: `${layer * 120}px`,
                        borderColor: `rgba(${layer === 1 ? '14,165,233' : layer === 2 ? '217,70,239' : '255,255,255'}, ${0.2 / layer})`,
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3 / layer, 0.6 / layer, 0.3 / layer],
                      }}
                      transition={{
                        duration: 4 + layer,
                        repeat: Infinity,
                        delay: layer * 0.5,
                      }}
                    />
                  ))}

                  {/* Center element */}
                  <motion.div
                    className="relative z-10 w-32 h-32 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-2xl"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(14,165,233,0.5)',
                        '0 0 40px rgba(217,70,239,0.5)',
                        '0 0 20px rgba(14,165,233,0.5)',
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <svg
                      className="w-16 h-16 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </motion.div>
                </motion.div>
                </div>
              </AnimatedText>
            </ParallaxLayer>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

