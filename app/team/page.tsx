import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Image from 'next/image'

const teamMembers = [
  {
    id: 1,
    name: 'James Richardson',
    role: 'Head Guide & Co-Founder',
    bio: 'With 25+ years of fly fishing experience, James has guided anglers across six continents and holds multiple fly fishing records.',
    expertise: ['Saltwater', 'Patagonia', 'Bonefish'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Equipment Specialist',
    bio: 'Sarah curates our equipment selection and works directly with manufacturers to source premium gear for our clients.',
    expertise: ['Gear Selection', 'Rod Testing', 'Product Sourcing'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Michael O\'Connor',
    role: 'Senior Guide - Freshwater',
    bio: 'Specializing in alpine streams and mountain rivers, Michael brings technical expertise and environmental stewardship to every trip.',
    expertise: ['Mountain Streams', 'Trout', 'Technical Casting'],
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    id: 4,
    name: 'Elena Rossi',
    role: 'Guide - Saltwater & Conservation',
    bio: 'Elena combines her passion for saltwater fishing with conservation work, promoting sustainable fishing practices worldwide.',
    expertise: ['Saltwater', 'Conservation', 'Permit & Tarpon'],
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    id: 5,
    name: 'David Kimura',
    role: 'Trip Coordinator & Guide',
    bio: 'David arranges complex multi-destination expeditions and brings his technical skill to challenging remote locations.',
    expertise: ['Logistics', 'Remote Expeditions', 'Heli Access'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 6,
    name: 'Victoria Brooks',
    role: 'Client Relations Manager',
    bio: 'Victoria ensures every client experience is seamless, from initial planning to post-trip debriefs and future trip planning.',
    expertise: ['Client Service', 'Trip Planning', 'Destination Knowledge'],
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
]

export const metadata = {
  title: 'Expert Guides & Team | Yellow Dog Flyfishing',
  description: 'Meet our world-class team of experienced guides, specialists, and coordinators dedicated to your fishing adventure.',
}

export default function TeamPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Our Expert Team</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Meet the experienced guides, specialists, and coordinators who make Yellow Dog Flyfishing exceptional.
          </p>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="group border border-border rounded-lg overflow-hidden hover:border-primary hover:shadow-lg transition-all duration-300">
                <div className="h-64 bg-muted overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-primary mb-1">{member.name}</h3>
                  <p className="text-sm font-medium text-muted-foreground mb-3">{member.role}</p>
                  <p className="text-sm text-foreground/80 mb-4">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill) => (
                      <span key={skill} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Our Guiding Principles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎣</div>
              <h3 className="text-xl font-serif font-bold mb-3">Excellence</h3>
              <p className="text-muted-foreground">We maintain the highest standards in everything we do, from guide expertise to equipment selection.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-serif font-bold mb-3">Conservation</h3>
              <p className="text-muted-foreground">We're committed to protecting wild fish and their habitats for future generations.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-serif font-bold mb-3">Community</h3>
              <p className="text-muted-foreground">We believe in supporting local communities and sharing the joy of fly fishing with all.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
