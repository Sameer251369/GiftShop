import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { useEffect, useState } from 'react'
import { INSTAGRAM_URL } from '../data/products'

const links = [
  { label: 'Collections', href: '#collections' },
  { label: 'Invitations', href: '#invites' },
  { label: 'Hampers', href: '#hampers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 transition-all duration-500 rounded-full ${
          scrolled ? 'glass-dark shadow-lg py-3 px-6' : 'py-2'
        }`}
      >
        <a href="#" className="group flex flex-col leading-none">
          <span className="font-display text-xl md:text-2xl font-semibold tracking-wide text-cream">
            Hamper D&apos; Happiness
          </span>
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-champagne/80 mt-0.5">
            Wedding Invites & Hampers
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-widest uppercase text-cream/80 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-gold/40 bg-gold/10 px-5 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold/20 transition-all duration-300"
          >
            <InstagramIcon size={16} />
            Follow Us
          </a>
          <button
            type="button"
            aria-label="Menu"
            className="lg:hidden p-2 text-cream"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass-dark mx-4 mt-2 rounded-2xl p-6"
        >
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm tracking-widest uppercase text-cream/90 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold text-sm tracking-widest uppercase"
              >
                <InstagramIcon size={16} />
                Instagram
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  )
}
