import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Book a Fly Fishing Trip | Yellow Dog Flyfishing',
  description: 'Reserve your guided fly fishing adventure with our expert team.',
}

export default function BookingPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Book Your Adventure</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Let us help you plan the fly fishing trip of a lifetime.
          </p>
        </div>
      </section>

      {/* Booking Form & Info */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-card border border-border rounded-lg p-8">
              <h2 className="text-2xl font-serif font-bold mb-6">Trip Inquiry Form</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input type="text" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input type="email" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input type="tel" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Trip Destination *</label>
                  <select className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                    <option>Select a destination...</option>
                    <option>Patagonia</option>
                    <option>New Zealand</option>
                    <option>Iceland</option>
                    <option>Norway</option>
                    <option>Alaska</option>
                    <option>Bahamas</option>
                    <option>Seychelles</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Dates</label>
                  <input type="date" className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Trip Duration *</label>
                  <select className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                    <option>Select duration...</option>
                    <option>3-5 days</option>
                    <option>5-7 days</option>
                    <option>1-2 weeks</option>
                    <option>2+ weeks</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Fishing Experience *</label>
                  <select className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                    <option>Select level...</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Expert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Special Requests or Questions</label>
                  <textarea rows={4} className="w-full border border-border rounded-lg px-4 py-2 focus:outline-none focus:border-primary"></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-medium">
                  Submit Inquiry
                </button>
              </form>
            </div>

            {/* Info */}
            <div>
              <h2 className="text-2xl font-serif font-bold mb-6">Planning Your Trip</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-serif font-bold text-primary mb-3">Our Process</h3>
                  <ol className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="font-bold text-primary flex-shrink-0">1.</span>
                      <span>Submit your inquiry with your preferences and fishing goals</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-primary flex-shrink-0">2.</span>
                      <span>Our team reviews and discusses available options</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-primary flex-shrink-0">3.</span>
                      <span>We provide detailed proposals with pricing and itineraries</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-primary flex-shrink-0">4.</span>
                      <span>Book and receive personalized pre-trip planning</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold text-primary flex-shrink-0">5.</span>
                      <span>Enjoy your adventure with our expert guides</span>
                    </li>
                  </ol>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg">
                  <h3 className="font-serif font-bold text-primary mb-3">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-medium">Phone:</span>
                      <br />
                      +1 (555) 123-4567
                    </p>
                    <p>
                      <span className="font-medium">Email:</span>
                      <br />
                      inquiries@yellowdogflyfishing.com
                    </p>
                    <p>
                      <span className="font-medium">Office Hours:</span>
                      <br />
                      Monday - Friday: 9am - 6pm EST<br />
                      Saturday: 10am - 4pm EST
                    </p>
                  </div>
                </div>

                <div className="bg-primary/5 p-6 rounded-lg">
                  <h3 className="font-serif font-bold text-primary mb-3">What to Expect</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>Expert guidance from experienced professionals</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>Personalized itineraries tailored to your goals</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>Premium equipment and accommodations</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">✓</span>
                      <span>Support for conservation initiatives</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
