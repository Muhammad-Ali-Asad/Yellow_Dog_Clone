import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

const tripDetails: Record<string, any> = {
  'luxury-lodges': {
    name: 'Luxury Lodges',
    description: 'Experience world-class accommodations paired with exceptional fishing',
    destinations: ['Patagonia', 'New Zealand', 'Iceland', 'Norway'],
  },
  'heli-fishing': {
    name: 'Heli-Fishing Adventures',
    description: 'Access remote, untouched waters by helicopter',
    destinations: ['Alaska', 'British Columbia', 'Kamchatka', 'Greenland'],
  },
  'saltwater': {
    name: 'Saltwater Expeditions',
    description: 'Chase bonefishes, tarpon, and permit in pristine flats',
    destinations: ['Bahamas', 'Belize', 'Seychelles', 'Maldives'],
  },
  'freshwater': {
    name: 'Freshwater Journeys',
    description: 'Fish for trout, salmon, and pike in pristine rivers',
    destinations: ['Montana', 'Colorado', 'Finland', 'Sweden'],
  },
  'coastal-rivers': {
    name: 'Coastal River Expeditions',
    description: 'Fish where rivers meet the sea with anadromous species',
    destinations: ['Tasmania', 'Scotland', 'Russia', 'Ireland'],
  },
  'mountain-streams': {
    name: 'Alpine Stream Adventures',
    description: 'Trek through mountains to remote streams with native trout',
    destinations: ['Swiss Alps', 'Rocky Mountains', 'Himalayas', 'Pyrenees'],
  },
}

export async function generateStaticParams() {
  return Object.keys(tripDetails).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const trip = tripDetails[params.slug]
  if (!trip) {
    return {
      title: 'Trip Not Found | Yellow Dog Flyfishing',
      description: 'Trip not found.',
    }
  }
  return {
    title: `${trip.name} | Yellow Dog Flyfishing`,
    description: trip.description,
  }
}

export default function TripDetailPage({ params }: { params: { slug: string } }) {
  const trip = tripDetails[params.slug]

  if (!trip) {
    return <div>Trip not found</div>
  }

  return (
    <main className="w-full pt-20">
      <Header />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/trips" className="text-primary hover:text-primary/80 text-sm font-medium mb-4 inline-block">
            ← Back to Trips
          </Link>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">{trip.name}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{trip.description}</p>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-8">Featured Destinations</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {trip.destinations.map((destination: string) => (
              <div key={destination} className="border border-border rounded-lg p-8 hover:border-primary hover:bg-primary/5 transition">
                <h3 className="text-xl font-serif font-bold mb-3">{destination}</h3>
                <p className="text-muted-foreground mb-6">
                  Experience world-class fly fishing in {destination}. Our expert guides know these waters intimately and will help you make the most of every moment.
                </p>
                <Link href="/booking" className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-sm font-medium">
                  Plan a Trip
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Ready for Your Adventure?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team is here to help plan the perfect trip tailored to your goals and experience level.
          </p>
          <Link href="/booking" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Book Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
