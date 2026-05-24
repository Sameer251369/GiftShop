const items = [
  'Wedding Invitations',
  'Luxury Hampers',
  'Custom Monograms',
  'Foil & Letterpress',
  'Bridal Gifts',
  'Corporate Gifting',
  'Baby Shower Boxes',
  'Handcrafted with Love',
]

export function Marquee() {
  const row = [...items, ...items]

  return (
    <section className="py-5 bg-wine border-y border-gold/20 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {row.map((text, i) => (
          <span
            key={`${text}-${i}`}
            className="mx-8 flex items-center gap-8 text-sm md:text-base tracking-[0.25em] uppercase text-champagne/90 font-light"
          >
            {text}
            <span className="text-gold text-lg">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  )
}
