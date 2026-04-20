import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { GearLists } from '@/components/gear-lists'
import { TeamCarousel } from '@/components/team-carousel'
import { ConservationHero } from '@/components/conservation-hero'
import { FilmsSection } from '@/components/films-section'
import { NewsletterCatch } from '@/components/newsletter-catch'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full flex flex-col min-h-screen bg-white">
      <Header />
      <Hero />
      <GearLists />
      <TeamCarousel />
      <ConservationHero />
      <FilmsSection />
      <NewsletterCatch />
      <Footer />
    </main>
  )
}
