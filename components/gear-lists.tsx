'use client'

import React, { useState, useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const gearLists = {
  'SALT WATER': [
    { title: 'EQUIPMENT LISTS: BELIZE', image: 'https://images.unsplash.com/photo-1544645229-43c3fbb5d78a?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: BAHAMAS', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: MEXICO', image: 'https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: CUBA', image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: CHRISTMAS ISLAND', image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?q=80&w=600&auto=format&fit=crop' },
  ],
  'FRESH WATER': [
    { title: 'EQUIPMENT LISTS: ALASKA', image: 'https://images.unsplash.com/photo-1606868306217-dbf5046868d2?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: PATAGONIA', image: 'https://images.unsplash.com/photo-1508182314998-3bd49473002f?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: MONTANA', image: 'https://images.unsplash.com/photo-1544645229-43c3fbb5d78a?q=80&w=600&auto=format&fit=crop' },
    { title: 'EQUIPMENT LISTS: NEW ZEALAND', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop' },
  ]
}

export function GearLists() {
  const [activeTab, setActiveTab] = useState<'SALT WATER' | 'FRESH WATER'>('SALT WATER')
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', dragFree: true })

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const currentLists = gearLists[activeTab]

  return (
    <section className="bg-white py-24 w-full border-t border-gray-100">
      <div className="max-w-[1500px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
          <div>
            <h2 className="text-[13px] font-black text-[#D37A20] uppercase tracking-[0.2em] mb-4">Pack For Success</h2>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none">
              Expert-Curated Gear Lists
            </h3>
          </div>
          
          <div className="flex bg-gray-100 p-1.5 rounded-sm">
            <button 
              onClick={() => setActiveTab('SALT WATER')}
              className={`px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-colors ${activeTab === 'SALT WATER' ? 'bg-white shadow text-[#D37A20]' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Salt Water
            </button>
            <button 
              onClick={() => setActiveTab('FRESH WATER')}
              className={`px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-colors ${activeTab === 'FRESH WATER' ? 'bg-white shadow text-[#D37A20]' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Fresh Water
            </button>
            <Link href="/equipment" className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-[#D37A20] hover:text-black transition-colors flex items-center">
              View All 
            </Link>
          </div>
        </div>

        <div className="relative w-full">
           <div className="absolute right-0 -top-20 hidden lg:flex gap-2">
             <button onClick={scrollPrev} className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-900 hover:bg-[#D37A20] hover:text-white transition-colors">
               <ChevronLeft size={20} />
             </button>
             <button onClick={scrollNext} className="w-10 h-10 bg-gray-100 flex items-center justify-center text-gray-900 hover:bg-[#D37A20] hover:text-white transition-colors">
               <ChevronRight size={20} />
             </button>
           </div>

           <div className="overflow-hidden" ref={emblaRef}>
             <div className="flex gap-6">
                {currentLists.map((item, index) => (
                  <div key={index} className="flex-[0_0_300px] sm:flex-[0_0_400px] min-w-0 relative group border border-gray-100 p-4 pb-24 cursor-pointer hover:shadow-xl transition-shadow bg-white">
                      <div className="relative h-[250px] w-full overflow-hidden bg-gray-200 mb-6">
                        <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                      <h4 className="font-black text-lg uppercase tracking-wide text-gray-900 leading-tight group-hover:text-[#D37A20] transition-colors">{item.title}</h4>
                      <Link href="#" className="absolute bottom-6 left-4 text-[#D37A20] font-bold text-[11px] uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read More <ChevronRight size={14} />
                      </Link>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </div>
    </section>
  )
}
