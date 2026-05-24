import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { INSTAGRAM_URL, products, type Product } from '../data/products'
import { InstagramIcon } from './InstagramIcon'

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-blush/40 shadow-lg shadow-wine/5 ring-1 ring-champagne/25">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/70 via-wine/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        <button
          type="button"
          aria-label="Save to favorites"
          className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-rose opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
        >
          <Heart size={18} />
        </button>
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-cream/95 text-wine shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 px-1">
        <h3 className="font-display text-xl md:text-2xl text-wine group-hover:text-rose transition-colors">
          {product.title}
        </h3>
        <p className="mt-2 text-sm text-wine-light/70 font-light leading-relaxed line-clamp-2">
          {product.description}
        </p>
        <p className="mt-3 text-sm tracking-wide text-gold font-medium">
          {product.priceLabel}
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-wine-light hover:text-rose transition-colors"
        >
          <InstagramIcon size={14} />
          Enquire on Instagram
        </a>
      </div>
    </motion.article>
  )
}

function ProductSection({
  id,
  title,
  accent,
  filter,
  bgClass = 'bg-cream',
}: {
  id: string
  title: string
  accent: string
  filter: Product['category']
  bgClass?: string
}) {
  const filtered = products.filter((p) => p.category === filter)

  return (
    <section id={id} className={`py-20 md:py-28 px-5 md:px-8 ${bgClass}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 pb-6 border-b border-champagne/40">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase text-rose mb-3">
              {accent}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-wine font-medium">
              {title}
            </h2>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[44px] text-sm tracking-[0.2em] uppercase text-wine-light hover:text-gold border-b border-gold/40 pb-1 transition-colors shrink-0"
          >
            See all on Instagram →
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProductShowcase() {
  return (
    <>
      <ProductSection
        id="invites"
        title="Invitation Suites"
        accent="Stationery"
        filter="invites"
      />
      <ProductSection
        id="hampers"
        title="Curated Hampers"
        accent="Gifting"
        filter="hampers"
        bgClass="bg-gradient-to-b from-blush/25 to-cream"
      />
    </>
  )
}
