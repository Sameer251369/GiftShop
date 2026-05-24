import { Heart } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { INSTAGRAM_URL } from '../data/products'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-wine text-cream/70 py-12 px-5 md:px-8 border-t border-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl text-cream">Hamper D&apos; Happiness</p>
          <p className="text-xs tracking-[0.3em] uppercase mt-2 text-champagne/60">
            Wedding Invites · Luxury Hampers
          </p>
          <p className="text-sm mt-2 text-blush/50">Curated by Shailah Mir</p>
        </div>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gold hover:text-champagne transition-colors text-sm tracking-widest uppercase"
        >
          <InstagramIcon size={18} />
          hamper_d_happiness
        </a>

        <p className="text-xs flex items-center gap-1 text-blush/40">
          © {year} · Made with <Heart size={12} className="text-rose fill-rose" /> for celebrations
        </p>
      </div>
    </footer>
  )
}
