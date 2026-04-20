import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

const guides = [
  {
    title: 'Beginner\'s Guide to Fly Fishing',
    description: 'Learn the basics of fly fishing, from casting to reading water.',
    icon: '🎣',
  },
  {
    title: 'Types of Flies Explained',
    description: 'Understand dry flies, nymphs, streamers, and when to use each.',
    icon: '✨',
  },
  {
    title: 'Knot Tying Tutorial',
    description: 'Master essential fly fishing knots with step-by-step instructions.',
    icon: '🔗',
  },
  {
    title: 'Reading the Water',
    description: 'Develop the skills to identify where fish are likely to be.',
    icon: '💧',
  },
  {
    title: 'Seasonal Fishing Guide',
    description: 'Learn what species are active and where throughout the year.',
    icon: '📅',
  },
  {
    title: 'Casting Techniques',
    description: 'Improve your casting accuracy and distance with our guides.',
    icon: '🎯',
  },
]

export const metadata = {
  title: 'Guides & Tips | Yellow Dog Flyfishing',
  description: 'Comprehensive fly fishing guides and tips from our experts.',
}

export default function GuidesPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Guides & Tips</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Learn essential fly fishing techniques and knowledge from our experienced instructors.
          </p>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, idx) => (
              <div key={idx} className="border border-border rounded-lg p-8 hover:border-primary hover:bg-primary/5 transition">
                <div className="text-4xl mb-4">{guide.icon}</div>
                <h3 className="text-xl font-serif font-bold mb-3">{guide.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{guide.description}</p>
                <Link href="#" className="inline-block text-primary hover:text-primary/80 text-sm font-medium">
                  View Guide →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Want Personalized Instruction?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our guides offer private casting lessons and on-the-water instruction.
          </p>
          <Link href="/booking" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Book Instruction
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
