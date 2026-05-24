import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { images } from '../data/images'

const reviews = [
  {
    text: 'Our wedding invites were beyond dreams — guests still talk about the foil detailing and envelopes.',
    name: 'Priya & Arjun',
    event: 'Wedding, Delhi',
    image: images.invites.royalSuite,
  },
  {
    text: 'The bridal hamper felt like opening a treasure chest. Every item was thoughtfully chosen.',
    name: 'Ananya R.',
    event: 'Bridal Shower',
    image: images.hampers.bridalBliss,
  },
  {
    text: 'Shailah understood our brand instantly. Corporate hampers that actually felt premium.',
    name: 'Meera K.',
    event: 'Corporate Gifting',
    image: images.hampers.celebrationCrate,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 md:py-28 px-5 md:px-8 bg-gradient-to-b from-blush/35 via-cream to-cream relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-64 h-64 rounded-full bg-rose/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-rose mb-4">
            Love Letters
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-wine font-medium">
            What our clients whisper
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, i) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-wine/5 transition-shadow duration-500"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={review.image}
                  alt=""
                  aria-hidden
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/40 to-transparent" />
              </div>
              <div className="p-8 md:p-9 -mt-6 relative">
                <Quote className="w-7 h-7 text-gold/50 mb-3" strokeWidth={1} />
                <p className="font-display text-lg text-wine leading-relaxed italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="mt-6 pt-5 border-t border-champagne/35">
                  <cite className="not-italic font-medium text-wine text-sm tracking-wide">
                    {review.name}
                  </cite>
                  <p className="text-xs text-wine-light/60 mt-1 tracking-widest uppercase">
                    {review.event}
                  </p>
                </footer>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
