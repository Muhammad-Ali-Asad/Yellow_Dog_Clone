'use client'

import React, { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const teamMembers = [
  { name: 'IAN DAVIS', title: 'Co-Director / Owner', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
  { name: 'JIM KLUG', title: 'Director of Operations', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop' },
  { name: 'TOM MELVIN', title: 'Director of Sales', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
  { name: 'KRISTEN TRIPP', title: 'Bahamas Program Director', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop' },
  { name: 'CAMILLE EGDORF', title: 'Alaska Program Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
  { name: 'SHAUN LAWSON', title: 'Trout Program Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
  { name: 'JOHN HUDGENS', title: 'Media Director', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop' },
]

export function TeamCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section className="bg-[#fcfaf8] py-24 w-full relative">
      <div className="max-w-[1500px] mx-auto px-6 mb-16 text-center">
        <h2 className="text-[13px] font-black text-[#D37A20] uppercase tracking-[0.2em] mb-4">Experts In The Field</h2>
        <h3 className="text-4xl sm:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none">
          Meet The Team
        </h3>
      </div>

      <div className="relative w-full max-w-[1600px] mx-auto px-12">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:block">
          <button onClick={scrollPrev} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#D37A20] hover:bg-[#D37A20] hover:text-white transition-colors">
            <ChevronLeft size={24} />
          </button>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:block">
          <button onClick={scrollNext} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#D37A20] hover:bg-[#D37A20] hover:text-white transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex-[0_0_180px] sm:flex-[0_0_220px] min-w-0 text-center group cursor-pointer">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden mx-auto mb-6 border-4 border-transparent group-hover:border-[#D37A20] transition-colors p-1">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-200">
                    <Image src={member.image} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                </div>
                <h4 className="font-black text-[15px] uppercase tracking-wider text-gray-900 mb-1">{member.name}</h4>
                <p className="text-[12px] text-gray-500 font-medium uppercase tracking-widest">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-16">
         <Link href="/team" className="inline-block px-10 py-4 bg-[#E9A716] text-black font-black text-[13px] uppercase tracking-[0.2em] hover:bg-black hover:text-[#E9A716] transition-colors shadow">
            View All Staff
         </Link>
      </div>
    </section>
  )
}
