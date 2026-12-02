# baqur.in v2

The new portfolio for Mohammed Baqur: products, and the films that launch them.
It is a Next.js 15 static export with GSAP (ScrollTrigger and SplitText) and Lenis smooth scrolling.

## Run and deploy

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
```

On Vercel, import the repo with this folder as the root directory; the defaults work.
Anywhere else, upload `out/`.

## Edit content

All the copy (projects, process steps, tools and the email address) is in `src/lib/site.ts`.
Project clips and posters are in `public/media/`. Clips are 15-second, silent H.264 loops
cut from the repo's renders (`../trustcomm-launch`, `../films`, `../dots-reel`, `../story-studio`,
`../title-cards`).

## Before going live

- [ ] Set `EMAIL` in `src/lib/site.ts`. It is currently a placeholder, `hello@baqur.in`.
- [ ] Read the project copy in `src/lib/site.ts` and correct anything that's wrong.
- [ ] The portrait frames in `public/sequence/` come from the current baqur.in and were made with
      Google Veo. The footer credits this. Keep the credit if you keep the frames.

## Page map

| Section | File | What it does |
|---|---|---|
| Loader | `Loader.tsx` | Preloads the 90 portrait frames with a counter, then wipes away |
| Hero | `Hero.tsx` | 400vh pinned section; scrolling plays the portrait while three text beats hand over |
| Manifesto | `Manifesto.tsx` | Words brighten as they scroll past |
| Work | `Work.tsx` | Sticky stacked cards; each video plays only while on screen |
| Process | `Process.tsx` | Pinned horizontal strip on desktop, a vertical list on phones |
| Toolbox | `Toolbox.tsx` | Two marquees |
| Contact | `Contact.tsx`, `EmberCanvas.tsx` | WebGL ember field, magnetic email button, IST clock |

With "reduce motion" turned on, there is no smooth scroll, pinning, loops or autoplay, and every text is shown.
