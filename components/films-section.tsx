import Image from 'next/image'
import { Play } from 'lucide-react'

export function FilmsSection() {
  return (
    <section className="bg-white py-24 w-full">
      <div className="max-w-[1500px] mx-auto px-6 text-center">
        <h2 className="text-[13px] font-black text-[#D37A20] uppercase tracking-[0.2em] mb-4">Original Content</h2>
        <h3 className="text-4xl sm:text-5xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-12">
          Yellow Dog Films
        </h3>

        <div className="relative w-full max-w-[1200px] mx-auto h-[400px] sm:h-[500px] md:h-[600px] bg-gray-900 cursor-pointer group shadow-2xl">
           <Image 
             src="https://images.unsplash.com/photo-1544645229-43c3fbb5d78a?q=80&w=1200&auto=format&fit=crop"
             alt="Yellow Dog Films Thumbnail"
             fill
             className="object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
           />
           <div className="absolute inset-0 flex items-center justify-center z-10 transition-transform duration-500 group-hover:scale-110">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-[#E9A716] group-hover:border-[#E9A716] transition-colors">
                  <Play size={40} className="text-white ml-2" fill="white" />
              </div>
           </div>
           <div className="absolute bottom-8 left-8 text-left z-20">
              <h4 className="text-white text-3xl font-black uppercase tracking-wider drop-shadow-lg">Waypoints: A Belizean Journey</h4>
              <p className="text-[#E9A716] font-bold text-xs uppercase tracking-widest mt-2 drop-shadow-md">Watch Full Feature</p>
           </div>
        </div>
      </div>
    </section>
  )
}
