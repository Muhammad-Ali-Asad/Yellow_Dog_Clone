import Image from 'next/image'
import Link from 'next/link'

const team = [
  {
    id: 1,
    name: 'Marcus Johnson',
    role: 'Lead Guide & Founder',
    bio: 'World-renowned fly fishing expert with 25+ years of experience guiding in saltwater and freshwater environments.',
    image: '/guide-team.jpg',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Saltwater Specialist',
    bio: 'Expert in tropical saltwater fly fishing. Specializes in permit, tarpon, and bonefishing across the Caribbean.',
    image: '/guide-team.jpg',
  },
  {
    id: 3,
    name: 'James Morrison',
    role: 'Freshwater Expert',
    bio: 'Master of trout and steelhead fishing. Known for innovative techniques and mentoring new anglers.',
    image: '/guide-team.jpg',
  },
]

export function Team() {
  return (
    <section id="team" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="font-serif text-5xl text-primary mb-4">Meet the Experts</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Our team of experienced guides are passionate about fly fishing and committed to making your trip unforgettable.
          </p>
          <Link href="/team" className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            View Full Team
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="bg-white rounded-lg overflow-hidden shadow-sm border border-border hover:shadow-lg transition">
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-primary mb-1">{member.name}</h3>
                <p className="text-accent font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
