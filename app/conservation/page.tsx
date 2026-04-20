import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata = {
  title: 'Conservation & Impact | Yellow Dog Flyfishing',
  description: 'Learn about our conservation initiatives and environmental impact programs across the globe.',
}

export default function ConservationPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Conservation & Impact</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Protecting wild fisheries and aquatic ecosystems for future generations through research, restoration, and advocacy.
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-serif font-bold text-primary mb-2">5M+</div>
              <p className="text-muted-foreground">Fish Restored</p>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Active Projects</p>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-primary mb-2">$2M+</div>
              <p className="text-muted-foreground">Donated Annually</p>
            </div>
            <div>
              <div className="text-4xl font-serif font-bold text-primary mb-2">20</div>
              <p className="text-muted-foreground">Countries Involved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conservation Initiatives */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold mb-12">Our Initiatives</h2>
          
          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Habitat Restoration</h3>
                <p className="text-muted-foreground mb-4">
                  We work with local partners to restore critical fish habitat through dam removal, riparian restoration, and water quality improvements.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>River restoration in Patagonia</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Wetland conservation in Iceland</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Coastal mangrove protection</span>
                  </li>
                </ul>
              </div>
              <div className="h-96 bg-muted rounded-lg overflow-hidden">
                <img
                  src="/conservation.jpg"
                  alt="Habitat Restoration"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="h-96 bg-muted rounded-lg overflow-hidden order-2 md:order-1">
                <img
                  src="https://images.unsplash.com/photo-1509027923473-a183453d7f58?w=600&h=400&fit=crop"
                  alt="Research Programs"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Research & Monitoring</h3>
                <p className="text-muted-foreground mb-4">
                  Supporting scientific research to understand and protect wild fish populations and their ecosystems.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Population monitoring programs</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Climate impact studies</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Disease management research</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Community Engagement</h3>
                <p className="text-muted-foreground mb-4">
                  Building local capacity and supporting communities who depend on healthy fisheries.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Educational programs</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Local guide training</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>Sustainable fishing practices</span>
                  </li>
                </ul>
              </div>
              <div className="h-96 bg-muted rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
                  alt="Community Engagement"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Organizations */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Conservation Partners</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {['Trout Unlimited', 'The Nature Conservancy', 'World Wildlife Fund', 'Fly Fishers International', 'American Rivers', 'Pacific Rivers Council'].map((partner) => (
              <div key={partner} className="text-center p-6 border border-border rounded-lg hover:border-primary transition">
                <div className="text-4xl font-serif font-bold text-primary/20 mb-4">✓</div>
                <h3 className="font-serif font-bold">{partner}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Join Our Conservation Efforts</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every trip with Yellow Dog Flyfishing directly supports our global conservation programs.
          </p>
          <Link
            href="/booking"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Book a Trip & Support Conservation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
