# GiftShop

Production-ready product showcase for **Hamper D' Happiness** — wedding invitations and luxury gift hampers by Shailah Mir.

- Instagram: [@hamper_d_happiness](https://www.instagram.com/hamper_d_happiness)
- Live site: deploy via [Netlify](https://www.netlify.com/) (see below)

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

Output is written to `dist/`.

## Deploy on Netlify

### Option A — Connect GitHub (recommended)

1. Push this repo to `https://github.com/Sameer251369/GiftShop`
2. In [Netlify](https://app.netlify.com/), choose **Add new site → Import an existing project**
3. Select the **GiftShop** repository
4. Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

No environment variables are required for this static site.

## Customize

| Item | File |
|------|------|
| Products, prices, copy | `src/data/products.ts` |
| Image paths | `src/data/images.ts` |
| Photos | `public/*.jpg` |
| WhatsApp link | `src/components/ContactCTA.tsx` |

## License

Private — client project for Hamper D' Happiness.
