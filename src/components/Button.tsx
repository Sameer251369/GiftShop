import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'

type Props = {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  external?: boolean
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 sm:px-10 rounded-full text-sm font-medium tracking-[0.18em] uppercase transition-all duration-300 whitespace-nowrap'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-gold via-champagne to-gold text-wine shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:scale-[1.02] active:scale-[0.98]',
  outline:
    'border border-cream/35 text-cream hover:bg-cream/10 hover:border-gold/50',
  ghost:
    'border border-wine/15 text-wine hover:border-rose/40 hover:text-rose bg-cream/50',
}

export function Button({
  href,
  children,
  variant = 'primary',
  icon,
  external,
  className = '',
}: Props) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
    >
      {icon}
      {children}
    </a>
  )
}

export function ButtonRow({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xl mx-auto ${className}`}
    >
      {children}
    </div>
  )
}
