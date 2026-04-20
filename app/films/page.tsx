import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Play } from 'lucide-react'

const films = [
  {
    id: 1,
    title: 'Patagonia: River of Dreams',
    description: 'An epic journey through the pristine rivers of Argentine Patagonia chasing massive trout and adventure.',
    year: 2024,
    duration: '45 min',
    featured: true,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    category: 'Freshwater',
  },
  {
    id: 2,
    title: 'Arctic Light: Greenland Expedition',
    description: 'Experience the midnight sun while chasing arctic char in one of the world\'s most remote and pristine locations.',
    year: 2024,
    duration: '52 min',
    featured: true,
    thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=400&fit=crop',
    category: 'Arctic',
  },
  {
    id: 3,
    title: 'Bonefish Blues',
    description: 'A contemplative exploration of saltwater flats fishing in the Bahamas and the pursuit of the ultimate bonefish.',
    year: 2023,
    duration: '38 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    category: 'Saltwater',
  },
  {
    id: 4,
    title: 'New Zealand High Country',
    description: 'Trek through alpine terrain to discover wild brown trout in remote mountain streams of New Zealand.',
    year: 2023,
    duration: '41 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    category: 'Freshwater',
  },
  {
    id: 5,
    title: 'Alaska: Where Wild Things Are',
    description: 'Heli-fishing in Alaska\'s backcountry for salmon, char, and the adventure of a lifetime.',
    year: 2023,
    duration: '47 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    category: 'Heli-Fishing',
  },
  {
    id: 6,
    title: 'Iceland\'s Secret Rivers',
    description: 'Discover Iceland\'s hidden rivers teeming with wild Atlantic salmon in this cinematic adventure.',
    year: 2022,
    duration: '44 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    category: 'Salmon',
  },
  {
    id: 7,
    title: 'Kamchatka: Rivers of Gold',
    description: 'An immersive journey into Kamchatka\'s untamed wilderness pursuing trophy steelhead and salmon.',
    year: 2022,
    duration: '50 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    category: 'Adventure',
  },
  {
    id: 8,
    title: 'Seychelles: Tropical Dreams',
    description: 'Saltwater fly fishing in the Indian Ocean chasing permit, triggerfish, and bonefish in paradise.',
    year: 2022,
    duration: '43 min',
    featured: false,
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    category: 'Saltwater',
  },
]

export const metadata = {
  title: 'Fishing Films & Adventures | Yellow Dog Flyfishing',
  description: 'Watch inspiring fly fishing documentaries and adventure films from around the world.',
}

export default function FilmsPage() {
  const featuredFilms = films.filter(f => f.featured)
  const otherFilms = films.filter(f => !f.featured)

  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Adventure Films</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Cinematic explorations of fly fishing adventures from around the world. Get inspired by our documentary collection.
          </p>
        </div>
      </section>

      {/* Featured Films */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-8">Featured Films</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredFilms.map((film) => (
              <div key={film.id} className="group rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300">
                <div className="relative h-64 bg-muted overflow-hidden">
                  <img
                    src={film.thumbnail}
                    alt={film.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition">
                    <div className="bg-primary hover:bg-primary/90 rounded-full p-4 transition transform group-hover:scale-110">
                      <Play size={24} className="text-white fill-white" />
                    </div>
                  </button>
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary/90 text-white text-xs px-3 py-1 rounded-full">{film.duration}</span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                    {film.category}
                  </span>
                  <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition">{film.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{film.description}</p>
                  <p className="text-xs text-muted-foreground">{film.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Films */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-serif font-bold mb-8">More Films</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherFilms.map((film) => (
              <div key={film.id} className="group rounded-lg overflow-hidden border border-border hover:border-primary transition-all duration-300 bg-white">
                <div className="relative h-48 bg-muted overflow-hidden">
                  <img
                    src={film.thumbnail}
                    alt={film.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition opacity-0 group-hover:opacity-100">
                    <div className="bg-primary rounded-full p-3 transition transform group-hover:scale-110">
                      <Play size={20} className="text-white fill-white" />
                    </div>
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-serif font-bold mb-2 group-hover:text-primary transition line-clamp-2">{film.title}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{film.category}</span>
                    <span>{film.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Experience These Adventures Firsthand</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Turn your inspiration into action. Book a trip to one of these incredible destinations.
          </p>
          <a
            href="/booking"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Plan Your Adventure
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
