import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

const destinations = [
  {
    name: 'Patagonia, Argentina',
    species: ['Brown Trout', 'Rainbow Trout'],
    season: 'December - April',
    difficulty: 'Intermediate',
  },
  {
    name: 'Iceland',
    species: ['Atlantic Salmon', 'Arctic Char'],
    season: 'June - August',
    difficulty: 'Advanced',
  },
  {
    name: 'New Zealand',
    species: ['Brown Trout', 'Rainbow Trout'],
    season: 'November - April',
    difficulty: 'Intermediate',
  },
  {
    name: 'Alaska',
    species: ['Salmon', 'Char', 'Pike'],
    season: 'July - September',
    difficulty: 'Intermediate',
  },
  {
    name: 'Bahamas',
    species: ['Bonefish', 'Permit', 'Tarpon'],
    season: 'Year-round',
    difficulty: 'Advanced',
  },
  {
    name: 'Seychelles',
    species: ['Giant Trevally', 'Bonefish', 'Trigger Fish'],
    season: 'September - May',
    difficulty: 'Advanced',
  },
  {
    name: 'Norway',
    species: ['Atlantic Salmon'],
    season: 'June - September',
    difficulty: 'Advanced',
  },
  {
    name: 'New Zealand South Island',
    species: ['Rainbow Trout', 'Brown Trout'],
    season: 'November - April',
    difficulty: 'Intermediate',
  },
]

export const metadata = {
  title: 'Destinations | Yellow Dog Flyfishing',
  description: 'Explore world-class fly fishing destinations and discover your next adventure.',
}

export default function DestinationsPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Fishing Destinations</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explore our curated collection of world-class fly fishing destinations.
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {destinations.map((dest, idx) => (
              <div key={idx} className="border border-border rounded-lg p-6 hover:border-primary hover:shadow-lg transition">
                <h3 className="text-xl font-serif font-bold text-primary mb-4">{dest.name}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Target Species</p>
                    <div className="flex flex-wrap gap-2">
                      {dest.species.map((sp) => (
                        <span key={sp} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold text-foreground mb-1">Best Season</p>
                      <p className="text-muted-foreground">{dest.season}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Difficulty</p>
                      <p className="text-muted-foreground">{dest.difficulty}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Ready to Explore a Destination?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team can help you select the perfect destination based on your experience and goals.
          </p>
          <Link href="/booking" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Plan Your Trip
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
