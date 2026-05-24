import { motion } from 'framer-motion'
import { Feather, Gift, Palette, Ribbon } from 'lucide-react'
import { images } from '../data/images'

const steps = [
  {
    icon: Palette,
    title: 'Share Your Vision',
    text: 'Tell us your theme, colours, and story — we listen before we design.',
  },
  {
    icon: Feather,
    title: 'Bespoke Design',
    text: 'Custom layouts, typography, and finishes tailored to your celebration.',
  },
  {
    icon: Ribbon,
    title: 'Artisan Production',
    text: 'Premium papers, ribbons, and packaging assembled with meticulous care.',
  },
  {
    icon: Gift,
    title: 'Delivered with Love',
    text: 'Every order arrives ready to impress — because first impressions matter.',
  },
]

export function CraftSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <img
        src={images.invites.midnightGala}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-wine/92" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(201,169,98,0.15),transparent_45%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase text-champagne mb-4">
              The Experience
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-medium leading-tight">
              Crafted in four{' '}
              <span className="italic text-gradient-gold">graceful</span> steps
            </h2>
            <p className="mt-6 text-blush/80 font-light leading-relaxed max-w-md">
              Hamper D&apos; Happiness blends editorial design sensibility with
              the warmth of a personal atelier — so your invites and hampers
              feel as special as the day itself.
            </p>

            <div className="mt-10 hidden lg:grid grid-cols-2 gap-3 max-w-sm">
              <img
                src={images.hampers.bridalBliss}
                alt="Bridal gift hamper"
                className="rounded-xl object-cover aspect-square ring-1 ring-gold/30"
                loading="lazy"
              />
              <img
                src={images.invites.royalSuite}
                alt="Wedding invitation"
                className="rounded-xl object-cover aspect-square ring-1 ring-gold/30 translate-y-6"
                loading="lazy"
              />
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-dark rounded-2xl p-6 md:p-8 hover:border-gold/35 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-4">
                  <step.icon size={20} strokeWidth={1.5} />
                </div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-champagne/60">
                  Step 0{i + 1}
                </span>
                <h3 className="font-display text-xl mt-2 text-cream">{step.title}</h3>
                <p className="mt-2.5 text-sm text-blush/70 font-light leading-relaxed">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
