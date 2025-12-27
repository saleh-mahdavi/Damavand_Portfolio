import Hero from '@/components/sections/Hero'
import ProtectionSection from '@/components/sections/ProtectionSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import NewsSection from '@/components/sections/NewsSection'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Hero />
      <ProtectionSection />
      <AchievementsSection />
      <ServicesSection />
      <NewsSection />
    </main>
  )
}

