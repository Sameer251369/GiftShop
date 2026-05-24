import { images } from './images'

export type Product = {
  id: string
  title: string
  category: 'invites' | 'hampers'
  description: string
  priceLabel: string
  image: string
  tags: string[]
}

export const collections = [
  {
    id: 'invites',
    title: 'Wedding Invitations',
    subtitle: 'Heirloom stationery that whispers your love story',
    image: images.invites.collection,
    href: '#invites',
  },
  {
    id: 'hampers',
    title: 'Luxury Hampers',
    subtitle: 'Curated gifts wrapped in pure delight',
    image: images.hampers.collection,
    href: '#hampers',
  },
] as const

export const products: Product[] = [
  {
    id: 'royal-suite',
    title: 'Royal Suite Invite',
    category: 'invites',
    description:
      'Foil-pressed monogram, textured cardstock, and wax-seal ready envelopes.',
    priceLabel: 'From ₹450 / card',
    image: images.invites.royalSuite,
    tags: ['Foil', 'Custom Monogram'],
  },
  {
    id: 'garden-whisper',
    title: 'Garden Whisper Collection',
    category: 'invites',
    description:
      'Botanical line art with soft blush palette — romantic and timeless.',
    priceLabel: 'From ₹380 / card',
    image: images.invites.gardenWhisper,
    tags: ['Floral', 'Eco Paper'],
  },
  {
    id: 'midnight-gala',
    title: 'Midnight Gala Suite',
    category: 'invites',
    description:
      'Deep burgundy stock with gold edge painting for black-tie celebrations.',
    priceLabel: 'From ₹520 / card',
    image: images.invites.midnightGala,
    tags: ['Edge Paint', 'Luxury'],
  },
  {
    id: 'bridal-bliss',
    title: 'Bridal Bliss Hamper',
    category: 'hampers',
    description:
      'Silk robe, artisan chocolates, scented candles, and a handwritten note.',
    priceLabel: 'From ₹3,200',
    image: images.hampers.bridalBliss,
    tags: ['Bridal', 'Best Seller'],
  },
  {
    id: 'celebration-crate',
    title: 'Celebration Crate',
    category: 'hampers',
    description:
      'Premium teas, gourmet treats, and bespoke packaging for any milestone.',
    priceLabel: 'From ₹2,400',
    image: images.hampers.celebrationCrate,
    tags: ['Corporate', 'Festive'],
  },
  {
    id: 'newborn-nest',
    title: 'Newborn Nest Box',
    category: 'hampers',
    description:
      'Organic muslins, keepsake journal, and soft toys in a ribbon-tied crate.',
    priceLabel: 'From ₹2,800',
    image: images.hampers.newbornNest,
    tags: ['Baby Shower', 'Gift'],
  },
]

export const galleryImages = images.gallery

export const INSTAGRAM_URL =
  'https://www.instagram.com/hamper_d_happiness?igsh=MWEzMHE5Zml1ZXdzdg=='
