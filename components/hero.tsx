'use client'

import React, { useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronRight, ChevronLeft, Play } from 'lucide-react'

const adventureCards = [
  { title: 'Luxury Lodges', image: 'https://images.unsplash.com/photo-1544645229-43c3fbb5d78a?q=80&w=600&auto=format&fit=crop' },
  { title: 'Heli-Fishing', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop' },
  { title: 'Mothership Operations', image: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?q=80&w=600&auto=format&fit=crop' },
  { title: 'Backcountry Trips', image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=600&auto=format&fit=crop' },
  { title: 'Couples Trips', image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?q=80&w=600&auto=format&fit=crop' },
  { title: 'Family Trips', image: 'https://images.unsplash.com/photo-1606868306217-dbf5046868d2?q=80&w=600&auto=format&fit=crop' },
]

export function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: true })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <div className="w-full flex flex-col">
      {/* Cinematic Hero Background Section */}
      <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1508182314998-3bd49473002f?q=80&w=2000&auto=format&fit=crop"
          alt="Fly Fish The World"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-serif italic text-6xl md:text-[110px] text-white leading-none drop-shadow-2xl mb-4">
            Fly Fish The World
          </h1>
          <p className="text-[#E9A716] font-black text-sm md:text-xl uppercase tracking-[0.3em] mb-10 drop-shadow-lg">
            The Experts In Fly Fishing Travel & Equipment
          </p>
          <button className="flex items-center gap-3 bg-white/20 backdrop-blur-md border border-white/40 text-white px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#E9A716] hover:text-black transition-all">
            <Play size={16} fill="currentColor" /> Watch Video
          </button>
        </div>
      </section>

      {/* Adventure Section (Now Below the Hero) */}
      <section className="bg-white py-20 w-full">
        <div className="max-w-[1500px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif italic text-gray-900 mb-4">
              The Right Trip, Your Way.
            </h2>
            <div className="w-16 h-[3px] bg-[#E9A716] mx-auto"></div>
          </div>

          <div className="w-full relative px-6">
            {/* Controls */}
            <div className="absolute right-6 -top-20 flex gap-2 z-20">
              <button onClick={scrollPrev} className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#E9A716] hover:text-black transition-colors rounded-full shadow-sm">
                <ChevronLeft size={20} />
              </button>
              <button onClick={scrollNext} className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#E9A716] hover:text-black transition-colors rounded-full shadow-sm">
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="overflow-hidden pb-12" ref={emblaRef}>
              <div className="flex gap-6">
                {adventureCards.map((card, index) => (
                  <div className="flex-[0_0_280px] sm:flex-[0_0_320px] md:flex-[0_0_360px] min-w-0 relative group cursor-pointer" key={index}>
                    <div className="relative h-[450px] w-full overflow-hidden rounded-sm shadow-lg flex flex-col justify-end">
                      <div className="absolute inset-0 z-0">
                         <Image src={card.image} alt={card.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      </div>
                      
                      <div className="relative z-10 bottom-8 left-0 w-full text-center px-6">
                        <h3 className="text-white font-black uppercase text-lg tracking-widest drop-shadow-md">
                          {card.title}
                        </h3>
                        <div className="w-12 h-[2px] bg-[#E9A716] mx-auto mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
