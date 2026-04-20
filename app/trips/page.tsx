import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const tripCategories = [
  {
    id: 'luxury-lodges',
    name: 'Luxury Lodges',
    description: 'Experience world-class accommodations paired with exceptional fishing in some of the globe\'s most exclusive locations.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    destinations: ['Patagonia', 'New Zealand', 'Iceland', 'Norway'],
  },
  {
    id: 'heli-fishing',
    name: 'Heli-Fishing Adventures',
    description: 'Access remote, untouched waters by helicopter for pristine fishing opportunities in truly wild locations.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    destinations: ['Alaska', 'British Columbia', 'Kamchatka', 'Greenland'],
  },
  {
    id: 'saltwater',
    name: 'Saltwater Expeditions',
    description: 'Chase bonefishes, tarpon, and permit in pristine flats and reefs across tropical destinations.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop',
    destinations: ['Bahamas', 'Belize', 'Seychelles', 'Maldives'],
  },
  {
    id: 'freshwater',
    name: 'Freshwater Journeys',
    description: 'Fish for trout, salmon, and pike in pristine mountain rivers and lakes across continents.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    destinations: ['Montana', 'Colorado', 'Finland', 'Sweden'],
  },
  {
    id: 'coastal-rivers',
    name: 'Coastal River Expeditions',
    description: 'Experience the unique challenge of fishing where rivers meet the sea with anadromous species.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    destinations: ['Tasmania', 'Scotland', 'Russia', 'Ireland'],
  },
  {
    id: 'mountain-streams',
    name: 'Alpine Stream Adventures',
    description: 'Trek through stunning mountain terrain to remote streams teeming with native trout species.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    destinations: ['Swiss Alps', 'Rocky Mountains', 'Himalayas', 'Pyrenees'],
  },
]

export const metadata = {
  title: 'Fly Fishing Trips | Yellow Dog Flyfishing',
  description: 'Explore our guided fly fishing trips worldwide - from luxury lodges to remote heli-fishing adventures.',
}

export default function TripsPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Fishing Trips Worldwide</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover our curated collection of guided fly fishing experiences across the globe. From luxury lodges to remote wilderness expeditions.
          </p>
        </div>
      </section>

      {/* Trip Categories Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tripCategories.map((trip) => (
              <Link
                key={trip.id}
                href={`/trips/${trip.id}`}
                className="group rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300"
              >
                <div className="h-64 bg-muted overflow-hidden">
                  <img
                    src={trip.image}
                    alt={trip.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition">{trip.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{trip.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {trip.destinations.map((dest) => (
                      <span key={dest} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {dest}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
