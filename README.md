# Naruto — The Will of Fire · 火の意志

An unofficial digital exhibition built around twenty vertical character prints:
twenty rooms, five great villages, twelve hand seals and one very dark Akatsuki act.

**Live:** https://naruto-will-of-fire.vercel.app

> This is a fan project. Naruto and all related characters are © Masashi Kishimoto,
> Shueisha and Studio Pierrot. The twenty prints are artwork by
> [@aestheticsguyz](https://x.com/aestheticsguyz). No affiliation, no endorsement.

## What's in it

- **Preloader** — a drawn Leaf spiral, a counter and a skip link.
- **Hero** — single Naruto print, staggered type entry, scroll cue.
- **Prologue** — publication history, 1999 → today, and what the exhibition is.
- **The Twenty** — contact sheet of all twenty prints, jump links to chapters.
- **The Exhibition** — one chapter per shinobi: print, plate, facts, quote, bio,
  with per-character accent colours sampled from the artwork.
- **The Five Great Nations** — a stylised radial map with village files.
- **Twelve Hand Seals** — an interactive ring of the earthly branches.
- **Akatsuki** — full-bleed dark act, red clouds, marquee, and the header flips dark.
- **Legacy** — the epilogue, the numbers, a poster marquee and credits.

Motion: Lenis smooth scroll, GSAP ScrollTrigger parallax on each print,
IntersectionObserver reveals, a custom cursor, and a synthesized ambient
sound toggle (WebAudio, off by default, no audio files).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 ·
GSAP · Lenis · `sharp` for the print pipeline.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm run typecheck
```

Add `?skipintro=1` to skip the preloader. `prefers-reduced-motion` is respected
and turns off smooth scroll, parallax, marquees and the custom cursor.

## The print pipeline

The source posters live outside the repo (2160 × 3840 JPEGs). If you have them:

```bash
ART_SRC=/path/to/posters node scripts/optimize-art.mjs
```

That writes `public/art/*.avif|*.webp` at 480 / 800 / 1280 (1600 for the hero),
plus LQIP placeholders, sampled accent colours and `src/data/art.json`.
`SKIP_IMAGES=1` refreshes only the manifest and the OG card.

## Deploy

The repo is Vercel-ready — import it and deploy, no environment variables needed.

## Credits

- Artwork: [@aestheticsguyz](https://x.com/aestheticsguyz)
- Characters and world: Masashi Kishimoto / Shueisha / Studio Pierrot
- Type: Instrument Serif, Inter Tight, JetBrains Mono (Google Fonts);
  Japanese text uses the system Mincho stack
- Curation and build: an OpenCode experiment
