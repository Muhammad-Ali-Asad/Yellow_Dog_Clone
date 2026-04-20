import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const trips = [
  {
    id: 1,
    title: 'Luxury Lodges',
    description: 'Exclusive all-inclusive fishing lodges in premier locations',
    image: '/hero-fishing.jpg',
    href: '/trips/luxury-lodges',
  },
  {
    id: 2,
    title: 'Heli-Fishing',
    description: 'Access remote backcountry waters by helicopter',
    image: '/hero-fishing.jpg',
    href: '/trips/heli-fishing',
  },
  {
    id: 3,
    title: 'Saltwater Expeditions',
    description: 'Guided ocean fly fishing in tropical destinations',
    image: '/hero-fishing.jpg',
    href: '/trips/saltwater',
  },
  {
    id: 4,
    title: 'Freshwater Streams',
    description: 'Classic river and creek fly fishing experiences',
    image: '/hero-fishing.jpg',
    href: '/trips/freshwater',
  },
  {
    id: 5,
    title: 'Coastal Rivers',
    description: 'Fish where rivers meet the sea with anadromous species',
    image: '/hero-fishing.jpg',
    href: '/trips/coastal-rivers',
  },
  {
    id: 6,
    title: 'Mountain Streams',
    description: 'Trek through mountains to remote pristine streams',
    image: '/hero-fishing.jpg',
    href: '/trips/mountain-streams',
  },
]

export function Trips() {
  return (
    <section id="trips" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="font-serif text-5xl text-primary mb-4">Fishing Trips</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            From luxury lodges to remote backcountry expeditions, we offer world-class fly fishing experiences tailored to your preferences.
          </p>
        </div>

        <div className="mb-8">
          <Link href="/trips" className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            View All Trips
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip) => (
            <Link
              key={trip.id}
              href={trip.href}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition border border-border"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src={trip.image}
                  alt={trip.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-primary mb-2 group-hover:text-primary/80 transition">{trip.title}</h3>
                <p className="text-muted-foreground mb-4">{trip.description}</p>
                <div className="inline-flex items-center gap-2 text-primary group-hover:gap-3 group-hover:text-primary/80 transition font-medium">
                  Learn More <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
