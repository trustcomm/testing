# miftahul.com — teardown

Portfolio of Miftahul Islam Efaz ("EFAZ"), a full-stack product builder in Chattogram, Bangladesh.
Analysed on 2026-12-02 with REA 7.0.0 (local build in `rea/`) plus headless Chromium 158.

**How to read this:** *Observed* means REA or the browser recorded it directly. *Inferred* is my
reading of the evidence. Unknowns are listed at the end. REA does not run the JavaScript, so
behaviour claims come either from the recorded browser session or from reading the code.

## Stack

| Layer | What | Evidence |
|---|---|---|
| Framework | Next.js **15.5.23**, App Router (`appDir: true`), bundled React 19.2 canary | `window.next.version` in chunk `1255-…`; REA vendor fingerprint (high) |
| Hosting | Vercel (`server: Vercel`, `x-vercel-cache`, region `iad1`) | Response headers |
| 3D | three.js **r183**: GLTFLoader + DRACOLoader + KTX2/Meshopt, one Web Worker for decoding | Exported chunks `b536a0f1`, `bd904a5c`, `8635`; REA `worker` node |
| Animation | GSAP **3.15.0**: ScrollTrigger, Observer, SplitText | `registerPlugin(...)` calls in 4 chunks |
| Smooth scroll | Lenis (~1.3.26); scrollable panels opt out with `data-lenis-prevent` | Chunks `6043`, `1846`, `7703`, layout |
| Styling | Plain CSS, 3 stylesheets, BEM class names (`vault-detail__panel`) | Network log; class inventory |
| Analytics | None found | No gtag, Plausible, PostHog or Vercel Analytics code |

Page weight on first load: 37 scripts (~1.5 MB of JavaScript, no source maps published), 3 CSS files,
11 self-hosted fonts, a 720p hero MP4 with poster, and a Draco-compressed glTF laptop model.

## Page structure, top to bottom

The page is one long scroll (`scrollHeight` 24,826 px at 1440×900). Most sections are pinned and
driven by ScrollTrigger.

1. **Opener** (`opener-*`): intro panel with a curve and dot animation.
2. **Hero** (`#hero-section`): full-bleed portrait video, `hero-new-720.mp4`. "MIFTAHUL ISLAM" is
   letter-spaced above a custom **EFAZ** wordmark. → `screens/shot-00.png`
3. **The point** (`#the-point`, `rake`): "Most sites are decoration. I build the ones that earn."
   The statement fades up over vertical light streaks. → `shot-01.png`
4. **The desk** (`#the-desk`): a three.js canvas with the glTF laptop beside "Hi, I'm a / Full-Stack
   Product Builder" in a hand-drawn display font. The laptop screen shows the hero, and the code
   switches between desktop, stacked and mobile layouts. Respects `prefers-reduced-motion`.
   → `shot-03.png`
5. **WORKS title** (`wt-*`): the word drawn letter by letter on a canvas, with chromatic-aberration
   edges and grain. → `shot-04.png`
6. **Projects** (`#projects`): curved 3D cards, each a mockup scene with a monitor showing the site,
   behind a pixel-dissolve reveal. A side index lists 8 items: PencilLink, Bela Vista Resort,
   René Architect, Sonapahar Farmhouse, Oxygen Sports Zone, Vantra Logistics, Type Archive and
   GDrive Host. Each links to a live demo (Netlify, Vercel or a custom domain). → `shot-06.png`
7. **Vault teaser** (`#vault`): a hand holding a glowing folder that says "click me", with "Visuals
   and tools made by me. Take them." → `shot-09.png`
8. **Vault gallery** (`vault-window`, `vg-*`): an in-page window with search, category tabs and a
   picker, sort, a density toggle saved to `localStorage["gallery-density"]`, a card grid, and a
   detail panel that shows each visual's full AI prompt and a note.
9. **Contact** (`#contact`): "Have an inquiry, suggestion, a collaboration offer or even trouble
   sleeping?" This is a branching brief (details under Back end).
10. **Footer**: "Turning ideas into systems · Chattogram, Bangladesh", a 15-minute intro-call booking
    through Cal.com, Work / Vault / Contact, X / GitHub / LinkedIn, a large "FAZ DIGITA[L]" wordmark
    and a grainy blurred portrait. → `shot-10.png`

The site-wide nav is an "EFAZ" logo with a pill-shaped MENU button (`navmenu`). The favicon is
animated: a hidden button (`#trigger-favicon-animator`) loads `/logo-m-loop.html?favicon` in a
frame, a self-contained 41 KB page that plays the "M" logo loop.

## Back end (Next.js route handlers)

| Route | Use | Observed shape |
|---|---|---|
| `GET /api/vault` | Vault data, fetched with `cache: "no-store"` | `{ visuals[35], tools[3], categories[9] }`. Each visual has `id, title, caption, prompt, …`. Tools: Type Archive and others. Categories include AI Visual, Vintage Print, Product Render, UI Inspiration, Poster, Website Mockup, Editorial Portrait, Typography, Abstract. |
| `POST /api/contact` | Contact brief, JSON, `keepalive: true` | `kind: "project"\|"sayHi"`, `services[]`, `siteType`, `siteTypeOther`, `appStack`, `budget`, `stack`, `country`, plus form fields `fullName, email, phone, company, description, message`. |
| `GET /api/drive-image?id=…&opt=w…-h…` | Image proxy for Google Drive file IDs, with a size option | 4 images seen on load. The client rewrites Drive URLs into this route. |

- *Inferred:* `country` is not asked for. It is derived from the browser's time zone
  (`Intl.DateTimeFormat().resolvedOptions().timeZone`) through a time-zone-to-region table, then
  named with `Intl.DisplayNames`.
- *Inferred:* the images in the vault and projects are stored in Google Drive and served through
  the proxy, so the site needs no CMS. I didn't verify how the server side handles this or what it caches.
- No email provider SDK is in the client bundle, so how contact submissions are sent is unknown.

## Type and visual system

- **Self-hosted fonts:** Satoshi (light, regular, medium, bold), Cabinet Grotesk (regular, bold,
  black), Bespoke Serif, Boreck Display (the EFAZ and WORKS display face), Comico (hand-drawn
  hero text), Ark-ES, Publica Play.
- **Google Fonts:** Caveat, IBM Plex Mono (footer), Inter, Playfair Display, Roboto, TikTok
  Sans, JetBrains Mono.
- **Palette:** near-black backgrounds, warm off-white text, one burnt-orange accent (the EFAZ mark
  and status dots), film grain, and warm side light in the photography.
- **Recurring effects:** pixel and halftone dissolves, chromatic aberration, scroll-pinned scenes,
  per-letter reveals.

## Unknowns and limits

- Static coverage is *partial*. REA's semantic graph hit its size ceiling (100,000 nodes) and one
  chunk hit the alias budget. Four `fetch` calls build their URLs at run time (Next router and
  prefetch internals). Endpoints built that way may be missing from this list.
- The scroll recording kept every page-load request, but dropped about 90 later events (16 MB
  event budget), so requests made while scrolling (for example lazy-loaded project media) aren't
  fully listed.
- I captured only the home page at desktop size. Mobile layout, the opened vault window, the
  contact flow's later steps and any other routes were not exercised. The contact form was **not**
  submitted.
- Server code for the `/api/*` routes is not visible. Their behaviour above comes from the client
  code and one public `GET /api/vault` response.
