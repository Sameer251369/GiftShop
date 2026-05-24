import { motion } from 'framer-motion'
import { galleryImages } from '../data/products'

const spans = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
]

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 px-5 md:px-8 bg-cream relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-rose mb-4">
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-wine font-medium">
            Moments we&apos;ve wrapped in magic
          </h2>
          <p className="mt-4 text-wine-light/70 font-light max-w-lg mx-auto">
            A glimpse of our invitations, hampers, and celebration details.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[180px] gap-3 md:gap-4">
          {galleryImages.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-xl md:rounded-2xl ${spans[i] ?? 'col-span-1 row-span-1'}`}
            >
              <img
                src={src}
                alt={`Hamper D' Happiness portfolio ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-wine/0 group-hover:bg-wine/20 transition-colors duration-500" />
              <div className="absolute inset-0 ring-1 ring-inset ring-wine/10 rounded-xl md:rounded-2xl group-hover:ring-gold/50 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
