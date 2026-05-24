/** Local assets from /public — served at site root in Vite */
const img = (name: string) => `/${name}`

export const images = {
  hero: img('fiona-murray-degraaff-a0BlHWem6l0-unsplash.jpg'),
  contact: img('brigitte-tohm-buUFEtmNnjc-unsplash.jpg'),

  invites: {
    collection: img('jocelyn-allen-J7xuJTgUeME-unsplash.jpg'),
    royalSuite: img('fiona-murray-degraaff-a0BlHWem6l0-unsplash.jpg'),
    gardenWhisper: img('lisandro-garcia-UR_SbilElPs-unsplash.jpg'),
    midnightGala: img('pau-patterson-photography-lxHHTpPfA4w-unsplash.jpg'),
  },

  hampers: {
    collection: img('ebi-zandi-xCxpOUeXh_0-unsplash.jpg'),
    bridalBliss: img('ebi-zandi-xCxpOUeXh_0-unsplash.jpg'),
    celebrationCrate: img('kasturi-roy-qzysU5jFhiY-unsplash.jpg'),
    newbornNest: img('micah-sammie-chaffin-AuZp_2LGSCs-unsplash.jpg'),
  },

  gallery: [
    img('fiona-murray-degraaff-a0BlHWem6l0-unsplash.jpg'),
    img('jocelyn-allen-J7xuJTgUeME-unsplash.jpg'),
    img('ebi-zandi-xCxpOUeXh_0-unsplash.jpg'),
    img('brigitte-tohm-buUFEtmNnjc-unsplash.jpg'),
    img('kasturi-roy-qzysU5jFhiY-unsplash.jpg'),
    img('micah-sammie-chaffin-AuZp_2LGSCs-unsplash.jpg'),
    img('ricardo-moura-skQTL_S7-NE-unsplash.jpg'),
    img('tamara-malaniy-8OXLS7aA2Oc-unsplash.jpg'),
    img('lisandro-garcia-UR_SbilElPs-unsplash.jpg'),
    img('pau-patterson-photography-lxHHTpPfA4w-unsplash.jpg'),
    img('edz-norton-8GauK0E0FXE-unsplash.jpg'),
  ],
} as const
