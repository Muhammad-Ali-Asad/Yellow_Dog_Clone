import Image from 'next/image'
import Link from 'next/link'

const equipment = [
  {
    id: 1,
    title: 'Saltwater Equipment',
    description: 'High-performance rods, reels, and lines for tropical and coastal destinations.',
    items: ['Carbon Fiber Rods', 'Precision Reels', 'Advanced Lines', 'Tackle Boxes'],
    image: '/fly-rods.jpg',
    href: '/equipment/saltwater-gear',
  },
  {
    id: 2,
    title: 'Freshwater Gear',
    description: 'Specialized equipment for rivers, streams, and lakes worldwide.',
    items: ['Fly Rods', 'Fly Reels', 'Waders & Boots', 'Fly Patterns'],
    image: '/fly-rods.jpg',
    href: '/equipment/freshwater-gear',
  },
  {
    id: 3,
    title: 'Premium Accessories',
    description: 'Complete gear packages with everything needed for a successful trip.',
    items: ['Fishing Vests', 'Bags & Cases', 'Sunglasses', 'Safety Gear'],
    image: '/fly-rods.jpg',
    href: '/equipment/accessories',
  },
]

export function Equipment() {
  return (
    <section id="equipment" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="font-serif text-5xl text-primary mb-4">Premium Equipment</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            All our trips include access to premium fly fishing equipment. Choose the perfect setup for your adventure.
          </p>
          <Link href="/equipment" className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Shop All Equipment
          </Link>
        </div>

        <div className="space-y-16">
          {equipment.map((item, idx) => (
            <div key={item.id} className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-3xl text-primary mb-4">{item.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{item.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {item.items.map((equipment, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span className="text-sm font-medium">{equipment}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
