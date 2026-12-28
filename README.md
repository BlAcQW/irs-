# Intelligence Recovery Service

Cyber intelligence and digital investigations company site.
Built with **Next.js 15 (App Router) + TypeScript + React 19**.

## Getting started

Requires Node.js 18.18+ (20+ recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` – start the dev server
- `npm run build` – production build
- `npm run start` – run the production build
- `npm run lint` – lint

## Adding the hero background video

Drop a video at **`public/video.webm`** (preferred) or **`public/hero.mp4`** —
it plays automatically. If no file is present, `HeroVideo.tsx` hides itself
and the particle-network canvas stays visible as a fallback.

Free, commercial-use video sources:

| Source | Direct link |
|---|---|
| Pexels | https://www.pexels.com/search/videos/cyber%20security/ |
| Pexels | https://www.pexels.com/search/videos/server%20room/ |
| Pixabay | https://pixabay.com/videos/search/cyber%20security/ |
| Coverr | https://coverr.co/s/tech |
| Mixkit | https://mixkit.co/free-stock-video/cyber-security/ |

Good search terms: *server room*, *cybersecurity*, *data center*, *code*,
*network operations*, *SOC*, *monitors*.

## Section map (home page)

In top-to-bottom order:

| # | Section | File | Theme |
|---|---|---|---|
| 1 | Alert bar | [AlertBar.tsx](components/AlertBar.tsx) | dark |
| 2 | Sticky nav | [Header.tsx](components/Header.tsx) | dark |
| 3 | Hero (video + canvas fallback) | [Hero.tsx](components/Hero.tsx) + [HeroCanvas.tsx](components/HeroCanvas.tsx) + [HeroVideo.tsx](components/HeroVideo.tsx) | dark |
| 4 | Services (4 icon-plus-text blocks) | [Services.tsx](components/Services.tsx) | light |
| 5 | Professional Memberships (9 dummy logos) | [Memberships.tsx](components/Memberships.tsx) | light |
| 6 | About (+ terminal mock) | [About.tsx](components/About.tsx) | light |
| 7 | Tools (6 tiles: OSINT/HUMINT/CYBINT/FININT/Software/Analysis) | [Tools.tsx](components/Tools.tsx) | light |
| 8 | Software callout | [Software.tsx](components/Software.tsx) | dark (blue gradient) |
| 9 | Approach (4 steps) | [Approach.tsx](components/Approach.tsx) | light |
| 10 | Offices (3 cards) | [Offices.tsx](components/Offices.tsx) | light |
| 11 | FAQ (10 items) | [FAQ.tsx](components/FAQ.tsx) | light |
| 12 | Contact (phones, email, hours) | [Contact.tsx](components/Contact.tsx) | dark |
| 13 | Get Started CTA band | [CTABand.tsx](components/CTABand.tsx) | blue gradient |
| 14 | Footer | [Footer.tsx](components/Footer.tsx) | dark |

Reveal-on-scroll is handled by [RevealObserver.tsx](components/RevealObserver.tsx).

## Theme + palette

Defined as CSS variables in [app/globals.css](app/globals.css):

- Dark (default): deep navy `#0a1930` background, white text, blue `#3b82f6` accent
- Light: white background, navy text, blue `#2563eb` accent
- Sections flip to white by adding `className="theme-light"` to their root `<section>`.

## Customizing

| What | Where |
|---|---|
| Services (4 blocks) | `SERVICES` in [components/Services.tsx](components/Services.tsx) |
| Memberships (replace dummy logos) | `MEMBERS` + `PlaceholderLogo` in [components/Memberships.tsx](components/Memberships.tsx) |
| Tools (6 tiles) | `TILES` in [components/Tools.tsx](components/Tools.tsx) |
| Office cards | `OFFICES` in [components/Offices.tsx](components/Offices.tsx) |
| FAQ (10 Q&A) | `ITEMS` in [components/FAQ.tsx](components/FAQ.tsx) |
| Approach steps | `STEPS` in [components/Approach.tsx](components/Approach.tsx) |
| Phones / email / hours | [components/Contact.tsx](components/Contact.tsx) |
| Footer links & copyright | [components/Footer.tsx](components/Footer.tsx) |
| Colors | top of [app/globals.css](app/globals.css) — `:root` and `.theme-light` |

## Replacing the placeholder membership logos

The 9 logos in `Memberships.tsx` are **SVG placeholders with fake acronyms**
(ACI, BTI, CDF, DIA, GCS, ISA, NIS, OSA, WCS). Replace each entry in the
`MEMBERS` array with your real association name and swap the inline SVG for
your actual logo file. **Do not list an association unless Intelligence
Recover Service is actually a member** — misrepresenting membership is a
trademark issue and a credibility risk.

## Notes

- Fonts (`Inter` + `JetBrains Mono`) are self-hosted via `next/font/google` — no runtime CDN call.
- Honors `prefers-reduced-motion` (pauses canvas + transitions).
- Particle canvas pauses when hero scrolls off-screen (IntersectionObserver).
- Legacy static version preserved in `_legacy/`.
