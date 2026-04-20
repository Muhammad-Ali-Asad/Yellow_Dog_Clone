import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

const posts = [
  {
    id: 1,
    title: 'The Art of Dry Fly Casting: Perfecting Your Technique',
    excerpt: 'Master the fundamentals of dry fly casting with expert tips and practice drills.',
    author: 'James Richardson',
    date: '2024-01-15',
    category: 'Technique',
  },
  {
    id: 2,
    title: 'Planning Your First Patagonia Adventure',
    excerpt: 'Everything you need to know before embarking on a fly fishing journey to South America.',
    author: 'Sarah Chen',
    date: '2024-01-10',
    category: 'Destination',
  },
  {
    id: 3,
    title: 'Equipment Care: Maintaining Your Gear Between Trips',
    excerpt: 'Proper maintenance extends the life of your fly fishing equipment.',
    author: 'Michael O\'Connor',
    date: '2024-01-05',
    category: 'Equipment',
  },
  {
    id: 4,
    title: 'Saltwater Fly Fishing: Species and Tactics',
    excerpt: 'Learn the unique challenges and rewards of saltwater fly fishing.',
    author: 'Elena Rossi',
    date: '2023-12-28',
    category: 'Saltwater',
  },
]

export const metadata = {
  title: 'Blog | Yellow Dog Flyfishing',
  description: 'Expert tips, destination guides, and fly fishing stories from our team.',
}

export default function BlogPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Fly Fishing Blog</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Expert insights, destination guides, and fly fishing stories from our experienced team.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.id} className="border-b border-border pb-8 last:border-b-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-2xl font-serif font-bold mb-2 hover:text-primary transition cursor-pointer">
                  {post.title}
                </h2>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">By {post.author}</span>
                  <Link href="#" className="text-primary hover:text-primary/80 text-sm font-medium">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
