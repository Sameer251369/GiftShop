import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { collections } from '../data/products'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Collections() {
  return (
    <section id="collections" className="py-24 md:py-32 px-5 md:px-8 bg-cream relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(183,110,121,0.08),transparent_55%)]" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-rose mb-4">
            Our Craft
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-wine font-medium">
            Two worlds of <span className="italic text-rose">elegance</span>
          </h2>
          <p className="mt-6 text-wine-light/80 font-light leading-relaxed">
            From the first save-the-date to the final ribbon on a gift hamper —
            every detail is designed to feel intimate, luxurious, and utterly
            you.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {collections.map((col, index) => (
            <motion.a
              key={col.id}
              href={col.href}
              variants={item}
              className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl shadow-xl shadow-wine/10 ring-1 ring-champagne/30"
            >
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/35 to-wine/10 opacity-85 group-hover:opacity-95 transition-opacity duration-500" />
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 bg-wine/40 backdrop-blur-sm">
                <ArrowUpRight size={20} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                <span className="text-xs tracking-[0.3em] uppercase text-champagne/80 mb-2">
                  0{index + 1} — Collection
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-cream font-medium">
                  {col.title}
                </h3>
                <p className="mt-3 text-blush/85 font-light max-w-sm leading-relaxed">
                  {col.subtitle}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm tracking-widest uppercase text-gold group-hover:gap-4 transition-all duration-300">
                  Discover
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
