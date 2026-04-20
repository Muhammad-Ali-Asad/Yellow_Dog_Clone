'use client'

import { Play } from 'lucide-react'
import Link from 'next/link'

const films = [
  {
    id: 1,
    title: 'Arctic Char Adventures',
    description: 'A journey to the remote waters of the Canadian Arctic',
    duration: '12:45',
  },
  {
    id: 2,
    title: 'Permit Quest',
    description: 'The thrill of pursuing permit in Belize waters',
    duration: '8:30',
  },
  {
    id: 3,
    title: 'European Spring',
    description: 'Spring fly fishing in the Alps and Carpathian rivers',
    duration: '15:20',
  },
]

export function Films() {
  return (
    <section id="films" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="font-serif text-5xl text-primary mb-4">Adventure Films</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explore the world through our collection of fly fishing documentaries and adventure films.
          </p>
          <Link href="/films" className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Watch All Films
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {films.map((film) => (
            <div
              key={film.id}
              className="group cursor-pointer rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <div className="relative h-64 bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
                <button className="relative z-10 w-16 h-16 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition">
                  <Play size={24} className="text-white fill-white" />
                </button>
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-serif text-2xl text-primary mb-2">{film.title}</h3>
                <p className="text-muted-foreground mb-3">{film.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-accent">{film.duration}</span>
                  <span className="text-xs text-muted-foreground">Featured</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
