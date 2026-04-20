import Link from 'next/link'
import { Instagram, Facebook, Twitter, Youtube, Anchor } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6">
        
        {/* Floating Exclusive Deals Button (Desktop) */}
        <div className="hidden lg:block fixed bottom-8 right-8 z-50">
           <button className="bg-[#E9A716] text-black font-black text-[11px] uppercase tracking-widest px-6 py-4 shadow-2xl hover:bg-white transition-colors flex items-center gap-2">
             <Anchor size={16} /> Want Exclusive Deals?
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          
          {/* Shop Column */}
          <div>
            <h4 className="font-black text-[13px] uppercase tracking-widest text-white mb-8">Shop</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-bold">
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Fly Rods</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Fly Reels</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Lines & Tippet</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Flies</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Wading Gear</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Apparel</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Luggage & Storage</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors text-[#E9A716]">Discounted Gear</Link></li>
            </ul>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-black text-[13px] uppercase tracking-widest text-white mb-8">Popular Destinations</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-bold">
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Bahamas</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Belize</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Alaska</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Patagonia</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Christmas Island</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Mexico</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Kamchatka</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Seychelles</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-black text-[13px] uppercase tracking-widest text-white mb-8">Customer Support</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-bold">
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Airline Ticketing</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Trip Insurance</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Evacuation Coverage</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Team Column */}
          <div>
            <h4 className="font-black text-[13px] uppercase tracking-widest text-white mb-8">The Team</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-bold">
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Meet The Team</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Job Openings</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Community Conservation</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Request A Catalog</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors text-[#E9A716]">Contact Us: 888-777-5060</Link></li>
            </ul>
          </div>

          {/* Blogs/Socials Column */}
          <div>
            <h4 className="font-black text-[13px] uppercase tracking-widest text-white mb-8">Blogs & Media</h4>
            <ul className="space-y-4 text-[13px] text-gray-400 font-bold mb-8">
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">The Backstage Pass Blog</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Field Reports</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">WAYPOINTS Podcast</Link></li>
              <li><Link href="#" className="hover:text-[#D37A20] transition-colors">Yellow Dog Films</Link></li>
            </ul>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

        </div>

        {/* Branding & Legal */}
        <div className="border-t border-[#333] pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-center text-[10px] font-bold text-gray-600 uppercase tracking-widest gap-6">
             <div className="flex items-center gap-4">
                <span className="bg-[#E9A716] text-black px-3 py-1 font-black italic text-lg tracking-widest">YD</span>
                <p>&copy; {new Date().getFullYear()} Yellow Dog Flyfishing. All rights reserved.</p>
             </div>
             
             <div className="flex flex-wrap justify-center gap-8">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
             </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
