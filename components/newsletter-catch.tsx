import { Mail, MessageCircle } from 'lucide-react'

export function NewsletterCatch() {
  return (
    <section className="bg-[#1f2937] py-20 w-full border-b border-gray-800">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider mb-4">Stay In The Loop</h3>
        <p className="text-gray-400 text-[15px] mb-12 max-w-2xl mx-auto">
          Get updates on new trips, gear reviews, and conservation news delivered directly to you.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="flex items-center justify-center gap-3 bg-white text-black px-12 py-5 uppercase font-black text-[13px] tracking-widest hover:bg-[#E9A716] transition-colors min-w-[280px]">
            <Mail size={18} /> Email Sign Up
          </button>
          
          <button className="flex items-center justify-center gap-3 bg-transparent border-2 border-white text-white px-12 py-5 uppercase font-black text-[13px] tracking-widest hover:bg-white hover:text-black transition-colors min-w-[280px]">
            <MessageCircle size={18} /> Sign Up For Texts
          </button>
        </div>
      </div>
    </section>
  )
}
