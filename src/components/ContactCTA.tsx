import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { images } from '../data/images'
import { INSTAGRAM_URL } from '../data/products'
import { Button, ButtonRow } from './Button'
import { InstagramIcon } from './InstagramIcon'

export function ContactCTA() {
  return (
    <section id="contact" className="py-24 md:py-32 px-5 md:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto relative rounded-[2rem] overflow-hidden shadow-2xl shadow-wine/20 ring-1 ring-gold/20"
      >
        <img
          src={images.contact}
          alt="Luxury floral gift hamper"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/85 to-wine/75" />

        <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-4">
            Begin Your Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-medium leading-tight">
            Ready to create something{' '}
            <span className="italic text-gradient-gold">unforgettable</span>?
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-blush/85 font-light leading-relaxed">
            DM us on Instagram with your date, theme, and budget — we&apos;ll
            craft a personalised quote within 24 hours.
          </p>

          <div className="mt-10">
            <ButtonRow>
              <Button
                href={INSTAGRAM_URL}
                variant="primary"
                external
                icon={<InstagramIcon size={20} />}
                className="w-full sm:w-auto sm:min-w-[280px]"
              >
                @hamper_d_happiness
              </Button>
              <Button
                href="https://wa.me/?text=Hi!%20I'd%20love%20to%20enquire%20about%20Hamper%20D'%20Happiness%20invites/hampers."
                variant="outline"
                external
                icon={<MessageCircle size={20} strokeWidth={1.5} />}
                className="w-full sm:w-auto sm:min-w-[200px]"
              >
                WhatsApp
              </Button>
            </ButtonRow>
          </div>

          <p className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-champagne/75">
            <Mail size={16} className="shrink-0" />
            <span>Custom orders · Pan-India shipping · Rush orders welcome</span>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
