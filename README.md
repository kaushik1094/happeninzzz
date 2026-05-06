# Rahul's Happeninzzz — Event Management Site

A luxury, animation-rich landing site for **Happeninzzz**, an event management studio
founded by **Rahul Tadaka**.

> "A moment you cherish."

## Tech

- ⚡ **Vite 8** + **React 19** + **TypeScript**
- 🎨 **Tailwind CSS v3** with a custom emerald / blush / gold palette
- 🎬 **Framer Motion** for parallax, reveal, marquee, lightbox & micro-interactions
- 🖼 Provided photos used in the hero gallery + lightbox
- 📱 Fully responsive, mobile-first

## Sections

1. **Hero** — animated logo reveal, parallax leaf sprigs, scroll cue
2. **Marquee** — kinetic ribbon of event types
3. **About** — three pillars with hover cards
4. **Services** — 8 event categories with hover state flip
5. **Stats** — animated counters
6. **Gallery** — masonry grid + lightbox (uses your provided décor photos)
7. **Testimonials** — quote cards
8. **Contact** — full form that opens WhatsApp pre-filled to +91 79979 98779
9. **Footer** + **Floating CTA** (call / WhatsApp)

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Contact (already wired in the UI)

- Phone / WhatsApp: **+91 79979 98779** (Rahul Tadaka)
- Instagram: [@happeninzzz](https://www.instagram.com/happeninzzz/)

Replace `hello@happeninzzz.in` in `src/components/Contact.tsx` with the real
email when you have one.

## Replace placeholder gallery items

Drop additional photos into `src/assets/gallery/` and add them to the `items`
array inside `src/components/Gallery.tsx`. The four "coming soon" cards will
fall off as you add real photos.
