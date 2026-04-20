import Image from 'next/image'
import Link from 'next/link'

const destinations = [
  { name: 'Bahamas', image: '/bahamas-placeholder.jpg', desc: 'World-class bonefishing across pristine flats.' },
  { name: 'Belize', image: '/belize-placeholder.jpg', desc: 'The permit capital of the world.' },
  { name: 'Alaska', image: '/alaska-placeholder.jpg', desc: 'Remote wilderness and prolific salmon runs.' },
  { name: 'Patagonia', image: '/patagonia-placeholder.jpg', desc: 'Trophy brown trout in stunning landscapes.' },
]

export function FeaturedDestinations() {
  return (
    <section className="py-24 bg-white w-full">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.2em] mb-4">Explore Destinations</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none">Find Your Next Adventure</h3>
          </div>
          <Link href="/destinations" className="mt-6 md:mt-0 font-bold text-sm uppercase tracking-widest text-gray-900 border-b-2 border-amber-500 hover:text-amber-500 transition-colors pb-1">
            View All Regions →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <Link href={`/destinations/${dest.name.toLowerCase()}`} key={dest.name} className="group cursor-pointer">
              <div className="relative h-[400px] w-full overflow-hidden bg-gray-200 mb-4">
                {/* Fallback color if image is missing is the gray bg */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 transition-opacity group-hover:opacity-80"></div>
                
                {/* Simulated Image */}
                <div className="absolute inset-0 bg-[#1f2937] flex items-center justify-center text-white/20 font-black uppercase text-2xl tracking-widest group-hover:scale-105 transition-transform duration-700">
                  {dest.name}
                </div>

                <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                  <h4 className="text-white font-black text-2xl uppercase tracking-wider mb-2 drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{dest.name}</h4>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{dest.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
