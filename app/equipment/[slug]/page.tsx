import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

const equipmentDetails: Record<string, any> = {
  'rods-reels': {
    name: 'Rods & Reels',
    description: 'Premium fly rods and reels from world-leading manufacturers',
    brands: ['Sage', 'Orvis', 'TFO', 'Redington', 'Ross Reels', 'Abel Reels'],
  },
  'flies-lures': {
    name: 'Flies & Lures',
    description: 'Hand-tied and commercially produced flies for all species',
    brands: ['Dry Flies', 'Nymphs', 'Streamers', 'Salt Patterns', 'Custom Ties', 'Fly Boxes'],
  },
  'waders-boots': {
    name: 'Waders & Boots',
    description: 'High-performance waders and fishing boots',
    brands: ['Chest Waders', 'Hip Waders', 'Felt Boots', 'Rubber Boots', 'Neoprene Waders', 'Accessories'],
  },
  'accessories': {
    name: 'Accessories',
    description: 'Complete your kit with vests, packs, leaders, and tools',
    brands: ['Fishing Vests', 'Wading Packs', 'Leader Kits', 'Tippet Spools', 'Fly Boxes', 'Tools'],
  },
  'bags-storage': {
    name: 'Bags & Storage',
    description: 'Durable travel bags and rod cases',
    brands: ['Rod Cases', 'Travel Bags', 'Backpacks', 'Chest Packs', 'Rod Tubes', 'Organization'],
  },
}

export async function generateStaticParams() {
  return Object.keys(equipmentDetails).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const equipment = equipmentDetails[params.slug]
  if (!equipment) {
    return {
      title: 'Equipment Not Found | Yellow Dog Flyfishing',
      description: 'Equipment not found.',
    }
  }
  return {
    title: `${equipment.name} | Yellow Dog Flyfishing`,
    description: equipment.description,
  }
}

export default function EquipmentDetailPage({ params }: { params: { slug: string } }) {
  const equipment = equipmentDetails[params.slug]

  if (!equipment) {
    return <div>Equipment not found</div>
  }

  return (
    <main className="w-full pt-20">
      <Header />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/equipment" className="text-primary hover:text-primary/80 text-sm font-medium mb-4 inline-block">
            ← Back to Equipment
          </Link>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">{equipment.name}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{equipment.description}</p>
        </div>
      </section>

      {/* Products/Categories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-8">Our Selection</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {equipment.brands.map((brand: string) => (
              <div key={brand} className="border border-border rounded-lg p-6 hover:border-primary hover:bg-primary/5 transition text-center">
                <div className="text-4xl font-serif font-bold text-primary/30 mb-3">◇</div>
                <h3 className="text-lg font-serif font-bold mb-2">{brand}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Premium selection of {brand.toLowerCase()} equipment
                </p>
                <Link href="/booking" className="inline-block text-sm text-primary hover:text-primary/80 font-medium">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-6 text-center">Expert Guidance</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="font-serif font-bold mb-2">Personalized Selection</h3>
              <p className="text-sm text-muted-foreground">
                Our experts help you choose equipment matched to your skill level and fishing goals
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">🔧</div>
              <h3 className="font-serif font-bold mb-2">Setup & Tuning</h3>
              <p className="text-sm text-muted-foreground">
                Complete setup and customization services to optimize your gear
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-serif font-bold mb-2">Education</h3>
              <p className="text-sm text-muted-foreground">
                Learn about techniques and maintenance from our experienced team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Ready to Upgrade Your Gear?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact our equipment specialists for personalized recommendations and ordering.
          </p>
          <Link href="/booking" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Contact Our Experts
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
