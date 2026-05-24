import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { images } from '../data/images'
import { INSTAGRAM_URL } from '../data/products'
import { Button, ButtonRow } from './Button'
import { InstagramIcon } from './InstagramIcon'

export function Hero() {
  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden noise-overlay">
      <img
        src={images.hero}
        alt="Elegant wedding invitation suite"
        className="absolute inset-0 w-full h-full object-cover scale-105"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-wine/92 via-wine/70 to-wine/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,169,98,0.12),transparent_50%)]" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-gold/40"
            style={{
              left: `${8 + i * 8}%`,
              top: `${10 + (i % 5) * 18}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 4 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-wine/30 backdrop-blur-sm px-5 py-2 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs tracking-[0.35em] uppercase text-champagne">
            By Shailah Mir
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium text-cream leading-[1.05] tracking-tight"
        >
          Where every{' '}
          <span className="italic text-gradient-gold">celebration</span>
          <br />
          begins with beauty
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="mt-8 max-w-2xl mx-auto text-base md:text-lg text-blush/90 font-light leading-relaxed"
        >
          Bespoke wedding invitations and hand-curated luxury hampers — crafted
          to make hearts flutter and moments unforgettable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-12"
        >
          <ButtonRow>
            <Button href="#collections" variant="primary" className="w-full sm:w-auto sm:min-w-[240px]">
              Explore Collections
            </Button>
            <Button
              href={INSTAGRAM_URL}
              variant="outline"
              external
              icon={<InstagramIcon size={18} />}
              className="w-full sm:w-auto sm:min-w-[240px]"
            >
              View on Instagram
            </Button>
          </ButtonRow>
        </motion.div>
      </div>

      <motion.a
        href="#collections"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-champagne/70 hover:text-gold transition-colors z-10"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={28} strokeWidth={1.5} />
        </motion.div>
      </motion.a>
    </section>
  )
}
