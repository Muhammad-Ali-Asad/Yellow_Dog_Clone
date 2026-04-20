'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What is fly fishing and how does it differ from regular fishing?',
    answer: 'Fly fishing is an angling method that uses a weighted line and artificial flies to catch fish. Unlike traditional fishing, the line itself carries the weight, allowing for precise casting and the use of lightweight artificial flies that mimic natural insects.',
  },
  {
    question: 'Do I need prior fly fishing experience to book a trip?',
    answer: 'No! We welcome anglers of all skill levels. Our guides are experienced in working with beginners and can provide instruction in casting and technique. We\'ll match you with a guide suited to your experience level.',
  },
  {
    question: 'What is the best time to visit a specific destination?',
    answer: 'The best time depends on the destination and target species. Generally, temperate regions fish best in spring and fall, while tropical destinations are good year-round. We recommend checking our destination guides or contacting our team for specific recommendations.',
  },
  {
    question: 'What gear do I need to bring?',
    answer: 'Most clients bring basic personal items and appropriate clothing. We provide fishing rods, reels, waders, and most technical gear. However, many prefer to bring their own equipment. Contact us for a detailed packing list specific to your destination.',
  },
  {
    question: 'Can I rent equipment instead of bringing my own?',
    answer: 'Yes, absolutely! We have high-quality equipment available for rent at all our locations. Premium gear is available at an additional cost. Let us know your preferences when booking.',
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'Our standard cancellation policy allows full refunds for cancellations made 60 days or more before your trip. Cancellations within 60 days are subject to a sliding scale fee. Travel insurance is recommended.',
  },
  {
    question: 'Is fishing guaranteed on every trip?',
    answer: 'While we\'ll do everything possible to put you in the best conditions, fish are wild animals and success is never guaranteed. Our guides use their extensive knowledge and experience to maximize your chances.',
  },
  {
    question: 'How many people are on a typical trip?',
    answer: 'Most trips accommodate 1-4 anglers per guide. Smaller groups provide more personalized attention. Private guided trips and larger group expeditions can be arranged.',
  },
  {
    question: 'Do you offer beginner lessons or clinics?',
    answer: 'Yes! We offer specialized beginner packages and casting instruction. These trips focus on building foundational skills in a supportive, educational environment.',
  },
  {
    question: 'How do I book a trip?',
    answer: 'Simply fill out our trip inquiry form on the booking page, and our team will contact you to discuss your preferences and create a customized proposal.',
  },
]



function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-border rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary/5 transition text-left"
      >
        <h3 className="font-serif font-bold text-foreground">{question}</h3>
        <ChevronDown
          size={20}
          className={`text-primary flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="px-6 py-4 border-t border-border bg-primary/5">
          <p className="text-muted-foreground">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQPage() {
  return (
    <main className="w-full pt-20">
      <Header />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find answers to common questions about our trips, equipment, and booking process.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif font-bold mb-4">Didn&apos;t find your answer?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact our team directly and we&apos;ll be happy to help answer any questions.
          </p>
          <a
            href="/booking"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium"
          >
            Contact Us
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
