import Link from 'next/link'
import Image from 'next/image'

export function ConservationHero() {
  return (
    <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0f172a] z-0">
        <Image 
          src="https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=2000&auto=format&fit=crop" 
          alt="Underwater fish" 
          fill 
          className="object-cover opacity-40 mix-blend-luminosity"
        />
      </div>
      
      <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center">
        <h2 className="text-[13px] font-black text-[#E9A716] uppercase tracking-[0.2em] mb-4 drop-shadow-md">
          Community & Conservation Foundation
        </h2>
        <h3 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-10 drop-shadow-lg">
          Real Impact, Locally And Globally.
        </h3>
        <Link href="/pages/yellow-dog-community-conservation-foundation" className="inline-block px-10 py-4 border-2 border-[#E9A716] text-[#E9A716] font-black text-[13px] uppercase tracking-[0.2em] hover:bg-[#E9A716] hover:text-black transition-colors shadow-lg">
           Learn More
        </Link>
      </div>
    </section>
  )
}
