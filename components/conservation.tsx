import Image from 'next/image'
import Link from 'next/link'

export function Conservation() {
  return (
    <section id="conservation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/conservation.jpg"
              alt="Conservation efforts"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-5xl text-primary mb-6">Conservation & Impact</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We&apos;re committed to preserving the pristine waters and ecosystems that make fly fishing possible. A portion of every trip supports critical conservation efforts worldwide.
            </p>
            
            <div className="space-y-6 mb-8">
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">River Restoration</h3>
                <p className="text-muted-foreground">Active participation in riparian restoration projects and habitat preservation.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Species Protection</h3>
                <p className="text-muted-foreground">Supporting research and protection programs for endangered fish species.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Community Education</h3>
                <p className="text-muted-foreground">Teaching sustainable fishing practices and environmental stewardship.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary mb-2">Local Partnerships</h3>
                <p className="text-muted-foreground">Working with local communities to ensure long-term environmental protection.</p>
              </div>
            </div>

            <Link href="/conservation" className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition">
              Learn About Our Foundation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
