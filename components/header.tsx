'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Menu, X, Heart, User, ShoppingCart, Phone, ChevronRight } from 'lucide-react'

// Travel Mega Menu Data
const travelLeftLinks = [
  { name: 'Trips by Region', active: true },
  { name: 'Trips By Species', active: false },
  { name: 'Travel Styles', active: false },
  { name: 'YDCCF Lodge Partners', active: false },
  { name: 'Current Trip Specials', active: false },
  { name: 'Hosted Fly Fishing Trips', active: false },
  { name: 'Recommended Guides', active: false },
  { name: 'Bozeman Day Trips', active: false },
  { name: 'Airline Ticketing', active: false },
  { name: 'Trip Insurance', active: false },
  { name: 'Evacuation Coverage', active: false },
]

const saltwaterRegions = [
  'Bahamas', 'Belize', 'Christmas Island', 'Costa Rica', 'Cuba', 'Dubai', 'Guatemala', 'Honduras', 
  'Louisiana', 'Mexico', 'Nicaragua', 'Oman', 'Seychelles', 'St. Brandon\'s', 'Turks & Caicos', 'Texas', 'Venezuela'
]

const freshwaterRegions = [
  'Alaska', 'Argentina', 'Arkansas', 'Bhutan', 'Bolivia', 'Brazil', 'Canada', 'Chile', 'England', 
  'Greenland', 'Guyana', 'Iceland', 'Idaho', 'India', 'Ireland', 'Italy', 'Mongolia', 'Montana', 
  'New Zealand', 'Oregon', 'Slovenia', 'Spain', 'Tanzania', 'Tennessee', 'Tierra del Fuego', 'Uruguay', 
  'Washington', 'Wyoming'
]

// Shop Mega Menu Data
const shopColumns = [
  {
    title: 'GEAR CATEGORIES',
    links: ['Fly Rods', 'Fly Reels', 'Fly Lines', 'Leaders & Tippet', 'Flies', 'Waders', 'Wading Boots', 'Apparel']
  },
  {
    title: 'SHOP BY BRAND',
    links: ['Sage', 'Orvis', 'Simms', 'Patagonia', 'Rio', 'Scientific Anglers', 'Hatch', 'Abel']
  },
  {
    title: 'SHOP BY TYPE',
    links: ['Saltwater Gear', 'Freshwater Gear', 'Spey & Switch', 'New Arrivals', 'Sale Items', 'Gift Cards']
  },
  {
    title: 'CUSTOMER SERVICE',
    links: ['Shipping Policy', 'Returns & Exchanges', 'Contact Us', 'Catalog Request', 'Military Discount']
  }
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  
  return (
    <header className="w-full sticky top-0 z-50 bg-black font-sans text-white border-b-2 border-[#1f2226]">
      {/* 1. Announcement Bar (Sticky Yellow) */}
      <div className="bg-[#EFA816] text-black text-center py-2 px-4 relative flex items-center justify-center font-black text-[11px] sm:text-[12px] tracking-wide uppercase">
        <p>WE GIVE BACK WITH EVERY TRIP BOOKED & PRODUCT SOLD!</p>
        <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black hover:text-gray-800">
          <X size={16} />
        </button>
      </div>

      {/* 2. Global Utility Top Bar */}
      <div className="bg-[#111111] text-[#EFA816] h-10 hidden md:flex font-bold text-[11px] uppercase tracking-widest border-b border-gray-800">
        <div className="max-w-[1600px] w-full mx-auto flex justify-end items-center h-full">
          <div className="flex items-center gap-6 pr-6 h-full border-r border-gray-800">
             <div className="flex items-center gap-2 hover:text-white transition cursor-pointer">
                <Phone size={14} fill="#EFA816" className="text-[#EFA816]" />
                <span>888-777-5060</span>
                <span className="text-gray-600 mx-1">|</span>
                <span>406-585-8667</span>
             </div>
          </div>
          <div className="flex items-center h-full">
            <button className="flex items-center gap-2 hover:text-white transition px-6 h-full border-r border-gray-800">
              <Heart size={14} fill="#EFA816" className="text-[#EFA816]"/>
              <span>Favorites</span>
            </button>
            <button className="flex items-center gap-2 hover:text-white transition px-6 h-full border-r border-gray-800">
              <User size={14} fill="#EFA816" className="text-[#EFA816]"/>
              <span>Account</span>
            </button>
            <button className="flex items-center gap-2 text-black bg-[#EFA816] hover:bg-white transition px-8 h-full font-black">
              <ShoppingCart size={14} fill="black" />
              <span>Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Header */}
      <nav className="relative bg-[#0a0a0a]">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between h-[85px]">
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center h-full relative z-[60] ml-6">
            <Link href="/" className="flex flex-col items-center group">
               <span className="text-[#EFA816] font-black text-2xl tracking-tighter uppercase font-serif transform scale-y-125 group-hover:text-white transition-colors">
                 Yellow Dog
               </span>
               <div className="bg-[#EFA816] border-2 border-black rounded-full px-4 py-1 text-black font-black text-[10px] mt-1 z-50">
                 FLYFISHING
               </div>
            </Link>
          </div>

          {/* Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center h-full flex-1 ml-16">
            
            {/* SHOP MENU */}
            <div 
              onMouseEnter={() => setActiveMenu('shop')}
              onMouseLeave={() => setActiveMenu(null)}
              className="group relative h-full flex items-center px-4"
            >
              <button className={`h-full font-black text-[15px] uppercase tracking-[0.15em] transition-colors flex items-center px-4 border-b-2 ${activeMenu === 'shop' ? 'text-[#EFA816] border-[#EFA816]' : 'text-white border-transparent'}`}>
                Shop
              </button>
              
              {/* SHOP Mega Menu */}
              <div className={`absolute left-[-200px] xl:left-[-350px] top-full w-screen max-w-[1400px] bg-[#1b1c1d] shadow-2xl z-40 border-t border-gray-800 transition-all duration-300 ${activeMenu === 'shop' ? 'visible opacity-100 flex h-[600px]' : 'invisible opacity-0'}`}>
                 <div className="w-[320px] bg-[#2a2a2a] relative overflow-hidden flex pt-8">
                    <div className="absolute left-[-60px] top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[#EFA816] opacity-80 font-black text-5xl tracking-widest pl-20 pointer-events-none z-10">
                       SHOP
                    </div>
                    <div className="pl-24 pr-6 space-y-4 relative z-20 w-full">
                       {shopColumns[0].links.map((link) => (
                         <li key={link} className="list-none">
                            <Link href="#" className="font-bold text-[13px] hover:text-[#EFA816] transition-colors block text-white">
                              {link}
                            </Link>
                         </li>
                       ))}
                    </div>
                 </div>
                 <div className="flex-1 flex flex-col">
                    <div className="flex-1 p-10 flex gap-12">
                       {shopColumns.slice(1).map((col, idx) => (
                         <div key={idx} className="flex-1">
                            <h4 className="text-[#EFA816] font-black text-[15px] tracking-wider uppercase mb-6">{col.title}</h4>
                            <ul className="space-y-3 text-[13px] font-bold text-gray-200">
                              {col.links.map(link => (
                                <li key={link}><Link href="#" className="hover:text-[#EFA816] block">{link}</Link></li>
                              ))}
                            </ul>
                         </div>
                       ))}
                       <div className="flex-1 bg-[#111] p-6 rounded-sm border border-gray-800">
                          <h4 className="text-[#EFA816] font-black text-[15px] tracking-wider uppercase mb-4">Featured</h4>
                          <div className="relative h-48 w-full mb-4">
                             <Image src="https://images.unsplash.com/photo-1544645229-43c3fbb5d78a?q=80&w=400&auto=format&fit=crop" alt="Fly Rod Reviews" fill className="object-cover rounded-sm" />
                          </div>
                          <p className="text-white font-bold text-xs uppercase mb-4">Saltwater Fly Rod Reviews</p>
                          <Link href="#" className="text-[#EFA816] text-[11px] font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                             Read More <ChevronRight size={14} />
                          </Link>
                       </div>
                    </div>
                    <div className="h-14 bg-[#EFA816] flex items-center justify-center">
                       <Link href="/shop" className="text-black font-black text-xs uppercase tracking-[0.2em] hover:underline">Click to Shop All Fly Rods</Link>
                    </div>
                 </div>
              </div>
            </div>

            {/* TRAVEL MENU */}
            <div 
              onMouseEnter={() => setActiveMenu('travel')}
              onMouseLeave={() => setActiveMenu(null)}
              className="group relative h-full flex items-center px-4"
            >
              <button className={`h-full font-black text-[15px] uppercase tracking-[0.15em] transition-colors flex items-center px-4 border-b-2 ${activeMenu === 'travel' ? 'text-[#EFA816] border-[#EFA816]' : 'text-white border-transparent'}`}>
                Travel
              </button>
              
              {/* TRAVEL Mega Menu */}
              <div className={`absolute left-[-200px] xl:left-[-450px] top-full w-screen max-w-[1400px] bg-[#1b1c1d] shadow-2xl z-40 border-t border-gray-800 transition-all duration-300 ${activeMenu === 'travel' ? 'visible opacity-100 flex h-[600px]' : 'invisible opacity-0'}`}>
                 <div className="w-[320px] bg-[#2a2a2a] relative overflow-hidden flex pt-8">
                    <div className="absolute left-[-60px] top-1/2 -translate-y-1/2 -rotate-90 origin-center text-[#EFA816] opacity-80 font-black text-5xl tracking-widest pl-20 pointer-events-none z-10">
                       DESTINATIONS
                    </div>
                    <ul className="pl-24 pr-6 space-y-4 relative z-20 w-full">
                       {travelLeftLinks.map((link) => (
                         <li key={link.name}>
                            <Link href="#" className={`font-bold text-[13px] hover:text-[#EFA816] transition-colors block ${link.active ? 'text-[#EFA816]' : 'text-white'}`}>
                              {link.name}
                            </Link>
                         </li>
                       ))}
                    </ul>
                 </div>
                 <div className="flex-1 p-10 flex gap-12 max-h-[600px] overflow-y-auto">
                   <div className="flex-1">
                      <h4 className="text-[#EFA816] font-black text-[15px] tracking-wider uppercase mb-6">Saltwater Regions</h4>
                      <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-[13px] font-bold text-gray-200">
                        {saltwaterRegions.map(region => (
                          <li key={region}><Link href="#" className="hover:text-[#EFA816] block">{region}</Link></li>
                        ))}
                      </ul>
                   </div>
                   <div className="flex-[1.5]">
                      <h4 className="text-[#EFA816] font-black text-[15px] tracking-wider uppercase mb-6">Freshwater Regions</h4>
                      <ul className="grid grid-cols-3 gap-y-3 gap-x-4 text-[13px] font-bold text-gray-200">
                        {freshwaterRegions.map(region => (
                          <li key={region}><Link href="#" className="hover:text-[#EFA816] block">{region}</Link></li>
                        ))}
                      </ul>
                   </div>
                 </div>
              </div>
            </div>
            
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center h-[50px] gap-6 mr-6 flex-1 justify-end">
            <div className="hidden lg:flex w-full max-w-[350px] h-full bg-white relative rounded-sm overflow-hidden">
               <input type="text" placeholder="Search" className="w-full h-full pl-4 pr-12 text-black outline-none font-bold text-sm" />
               <button className="absolute right-0 top-0 h-full w-[50px] bg-[#EFA816] flex items-center justify-center hover:bg-black group transition-colors">
                  <Search size={20} className="text-black group-hover:text-[#EFA816]" strokeWidth={3} />
               </button>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 cursor-pointer text-white hover:text-[#EFA816] transition"
            >
              <Menu size={28} strokeWidth={2} />
              <span className="font-black text-[15px] uppercase tracking-widest hidden sm:block">Menu</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
