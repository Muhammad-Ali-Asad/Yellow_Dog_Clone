import Link from 'next/link'
import Image from 'next/image'

const categories = [
  { name: 'Fly Rods', link: '/equipment/fly-rods', bg: '#e5e7eb' },
  { name: 'Fly Reels', link: '/equipment/fly-reels', bg: '#f3f4f6' },
  { name: 'Wading Gear', link: '/equipment/wading-gear', bg: '#e5e7eb' },
  { name: 'Flies & Assortments', link: '/equipment/flies', bg: '#f3f4f6' },
  { name: 'Apparel', link: '/equipment/apparel', bg: '#e5e7eb' },
  { name: 'Luggage & Storage', link: '/equipment/luggage', bg: '#f3f4f6' },
]

export function ShopCategories() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 text-center">
        <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.2em] mb-4">The Yellow Dog Fly Shop</h2>
        <h3 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-16">
          Everything You Need For The Water
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link href={cat.link} key={cat.name} className="group relative block overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="h-[250px] w-full bg-gray-100 flex items-center justify-center p-8 transition-transform duration-500 group-hover:scale-105">
                 {/* This would be an image of the category in production */}
                 <span className="text-gray-300 font-bold uppercase tracking-widest text-xl opacity-50">Image Placeholder</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full text-left">
                 <h4 className="text-white font-black text-xl uppercase tracking-wider">{cat.name}</h4>
                 <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mt-2 inline-block opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">Shop Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
