import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const equipmentCategories = [
  {
    id: 'rods-reels',
    name: 'Rods & Reels',
    description: 'Premium fly rods and reels from world-leading manufacturers. We stock equipment for saltwater, freshwater, and specialty applications.',
    items: ['Sage', 'Orvis', 'TFO', 'Redington', 'Ross Reels', 'Abel Reels'],
    icon: '🎣',
  },
  {
    id: 'flies-lures',
    name: 'Flies & Lures',
    description: 'Hand-tied and commercially produced flies for all species and conditions. Custom fly tying services available.',
    items: ['Dry Flies', 'Nymphs', 'Streamers', 'Salt Patterns', 'Custom Ties', 'Fly Boxes'],
    icon: '✨',
  },
  {
    id: 'waders-boots',
    name: 'Waders & Boots',
    description: 'High-performance waders and fishing boots engineered for comfort and durability in all water conditions.',
    items: ['Chest Waders', 'Hip Waders', 'Felt Boots', 'Rubber Boots', 'Neoprene Waders', 'Accessories'],
    icon: '👢',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Complete your kit with our selection of vests, packs, leaders, tippet, and specialized tools.',
    items: ['Fishing Vests', 'Wading Packs', 'Leader Kits', 'Tippet Spools', 'Fly Boxes', 'Tools'],
    icon: '🎒',
  },
  {
    id: 'bags-storage',
    name: 'Bags & Storage',
    description: 'Durable travel bags, rod cases, and storage solutions designed for serious anglers.',
    items: ['Rod Cases', 'Travel Bags', 'Backpacks', 'Chest Packs', 'Rod Tubes', 'Organization'],
    icon: '🧳',
  },
]

export const metadata = {
  title: 'Premium Fly Fishing Equipment | Yellow Dog Flyfishing',
  description: 'Shop premium fly fishing gear, rods, reels, and accessories from world-leading manufacturers.',
}

export default function EquipmentPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Premium Fishing Equipment</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Carefully curated selection of world-class fly fishing gear. From high-performance rods to specialized accessories.
          </p>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {equipmentCategories.map((category) => (
              <Link
                key={category.id}
                href={`/equipment/${category.id}`}
                className="group border border-border rounded-lg p-8 hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-primary transition">{category.name}</h3>
                <p className="text-muted-foreground mb-6">{category.description}</p>
                
                <div className="mb-6">
                  <p className="text-xs font-semibold text-muted-foreground mb-3">Featured Items:</p>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span key={item} className="text-xs bg-muted px-3 py-1 rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  Browse {category.name} <ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Need Equipment Recommendations?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our experts are ready to help you select the perfect gear for your next adventure.
          </p>
          <Link
            href="/booking"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Contact Our Experts
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
