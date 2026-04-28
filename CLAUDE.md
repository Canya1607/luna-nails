# CLAUDE.md — Luna Nails Project

Instructions for Claude when working on this project. Read this before touching anything.

---

## What this project is

A static marketing website for **Luna Nails**, a premium nail salon in **Pedra Lavrada, PB, Brazil**. Built with Astro 4.16. 11 pages, fully built and verified. The goal is a luxury, editorial aesthetic — clean, minimal, warm. No frameworks beyond Astro (no React, no Tailwind).

---

## Commands

```bash
# Always use PowerShell — npm is not in the Bash shell PATH on this Windows machine
npm run dev       # dev server
npm run build     # production build (verify after every significant change)
npm run preview   # preview built output
```

**Always run `npm run build` after changes to confirm zero errors.**

---

## Business details (do not invent, do not change without instruction)

| Field | Value |
|---|---|
| Salon name | Luna Nails |
| Address | R. Prof. Francisco Ferreira, 141 — CENTRO, Pedra Lavrada - PB, 58180-000 |
| Phone | +55 83 98123-4567 / `href="tel:+5583981234567"` |
| Email | luna.nails@outlook.com |
| Landmark | Ref: Praça Central, Centro |
| Geo | latitude: -6.757, longitude: -36.469 |
| Domain | lunanails.com.br |
| Currency | BRL (R$) |
| Language | English UI, Portuguese SEO meta descriptions |

---

## Design system — the most important thing to keep consistent

All design tokens live in `src/styles/tokens.css`. Never hardcode values that have a token.

### Colours
```
--color-bg:           #FAF7F4   ← warm cream, page background
--color-surface:      #FFFFFF   ← white, cards and page-hero
--color-text-primary: #1E1E1E   ← near-black
--color-text-muted:   #7A7069   ← warm grey for secondary text
--color-accent:       #C4956A   ← rose-gold, the brand colour — buttons, prices, labels
--color-accent-hover: #A87A52   ← darker accent on hover
--color-accent-light: #F0E6DA   ← pale blush, tinted section bg
--color-border:       #EDE8E3   ← soft warm border
```

### Typography
- **Display / headings**: `Cormorant Garamond` — weights 300, 400, 500; italic variants used liberally
- **Body / UI**: `DM Sans` — weights 400, 500, 600
- Font scale: `--text-xs` (12px) → `--text-sm` → `--text-base` → `--text-md` → `--text-lg` → `--text-xl` → `--text-2xl` → `--text-3xl` → `--text-4xl` → `--text-5xl` (80px)

### Spacing
8pt grid: `--sp-1` (8px) `--sp-2` (16px) `--sp-3` (24px) `--sp-4` (32px) `--sp-5` (40px) `--sp-6` (48px) `--sp-8` (64px) `--sp-10` (80px) `--sp-12` (96px) `--sp-16` (128px)

### Buttons (defined globally in `global.css` — do not redefine in page CSS)
- `.btn.btn-primary` — filled accent background, white text
- `.btn.btn-secondary` — accent border, transparent fill; fills on hover
- `.btn.btn-ghost` — white border, transparent; for use over dark/image backgrounds
- `.btn-text` — no border/bg, accent colour, animated underline on hover

### Section backgrounds (use these classes on `<section>`)
- `.section.section--light` → `--color-bg` (cream)
- `.section.section--white` → `--color-surface` (white)
- `.section.section--tinted` → `--color-accent-light` (blush)

### Motion
- `--duration-fast: 150ms` / `--duration-base: 280ms` / `--duration-slow: 560ms`
- Easing: `--ease-out: cubic-bezier(0.25, 1, 0.5, 1)` for all transitions

---

## Project structure

```
src/
  assets/images/        ← art1.webp, art2.jpg, art3.webp, art4.avif, interior.jpg, team.jpg
  styles/
    tokens.css          ← ALL design tokens (source of truth)
    reset.css           ← CSS reset
    global.css          ← imports both; defines .container, .section, .btn, .section-label,
                          .section-title, .page-hero, scroll-reveal [data-reveal], grid helpers
  layouts/
    BaseLayout.astro    ← HTML shell, SEO head, OG tags, fonts, scroll-reveal IntersectionObserver
  components/
    Header.astro        ← Fixed header; scroll-reveal behaviour (is-scrolled / is-hidden);
                          lightHero prop for white text over dark hero; mobile full-screen nav
    Footer.astro        ← Address, phone, email, nav links
    Hero.astro          ← Full-screen home hero with dark image overlay; text must be light
    TrustBar.astro
    ServicesGrid.astro
    GalleryPreview.astro
    AboutStrip.astro
    Testimonials.astro
    TeamSection.astro
    WhatToExpect.astro
    FAQAccordion.astro  ← Reusable accordion; accepts faqs: { q, a }[]
    SocialFeed.astro
  pages/
    index.astro         ← Home (uses lightHero={true} on Header — see below)
    services.astro      ← Full service menu with prices
    services/
      manicures.astro
      pedicures.astro
      gel-nails.astro
      nail-art.astro    ← Also covers extensions and add-ons
    gallery.astro
    about.astro
    booking.astro       ← Netlify Forms, honeypot spam protection
    contact.astro       ← Google Maps embed (no API key — uses ?q=...&output=embed)
    faq.astro           ← 5 sections, 19 questions, JSON-LD FAQPage schema
public/
  favicon.svg           ← Rose-gold moon SVG
  robots.txt
  sitemap.xml           ← All 11 pages; domain is lunanails.com.br
```

---

## Key patterns

### Images — always use `<Image>` from `astro:assets`
```astro
import { Image } from 'astro:assets';
import art2 from '../assets/images/art2.jpg';

<Image src={art2} alt="..." widths={[400, 800]} sizes="..." quality={85} loading="eager" />
```
Astro generates WebP automatically. Use `loading="eager"` for above-fold images, `loading="lazy"` otherwise.

### Scroll reveal
Add `data-reveal` to any element to animate it in on scroll (fade + translateY). Add `data-delay="1"` through `"4"` to stagger siblings. The IntersectionObserver lives in `BaseLayout.astro`.

### Section anatomy
```astro
<section class="section section--light" data-reveal>
  <div class="container">
    <header class="section-header">          <!-- optional -->
      <span class="section-label">Category</span>
      <h2 class="section-title">Heading</h2>
      <p class="section-subtitle">...</p>
    </header>
    <!-- content -->
  </div>
</section>
```

### Page hero (inner pages — not the home hero)
```astro
<div class="page-hero">
  <div class="container">
    <p class="page-hero__label">Section label</p>
    <h1 class="page-hero__title">Page Title</h1>
    <p class="page-hero__description">...</p>
  </div>
</div>
```
Background is `--color-surface` (white) with a bottom border. Header is dark text here — works because the background is light.

### Structured data (JSON-LD)
Inject per-page schema via the `head` slot:
```astro
<BaseLayout title="..." description="...">
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(schema)} />
  </Fragment>
```
- `index.astro` — `NailSalon` schema with full address, geo, phone, email
- `faq.astro` — `FAQPage` schema (all 19 questions)
- Service sub-pages — `Service` schema with `NailSalon` provider

### `BaseLayout.astro` title logic
If the page title already contains "Luna Nails", it's used as-is. Otherwise it appends `— Luna Nails · Nail Salon em Pedra Lavrada`. Pass titles accordingly.

---

## Critical: Header lightHero prop

The home page hero is a full-screen dark image. The header starts transparent (no background) and only gets a cream background after scrolling 60px (`is-scrolled` class). Without the `lightHero` prop, the dark header text is invisible against the dark hero.

- `index.astro` must always use `<Header currentPage="/" lightHero={true} />`
- All other pages use `<Header currentPage="/path" />` — no lightHero
- When `lightHero` is active: text/logo/hamburger bars are `rgba(255,255,255,0.92)` until scrolled
- After scroll (`is-scrolled`): reverts to `--color-text-primary` (dark) on the cream background

---

## Service pricing (current, in BRL)

| Service | Price |
|---|---|
| Classic Manicure | R$ 45 |
| Gel Manicure | R$ 75 |
| Russian Manicure | R$ 110 |
| Nail Art Manicure | R$ 140+ |
| Classic Pedicure | R$ 60 |
| Gel Pedicure | R$ 90 |
| Luxury Pedicure | R$ 130 |
| Acrylic Extensions | R$ 150 |
| Gel Extensions | R$ 170 |
| Infill (Acrylic) | R$ 90 |
| Nail Repair | R$ 35 |
| Nail Art (per nail) | R$ 8–R$ 25 |
| Chrome / Mirror Powder | R$ 20 |
| Paraffin Wax Treatment | R$ 30 |
| Cuticle Oil Treatment | R$ 15 |

Deposit threshold: R$ 140+. Late-cancellation fee: R$ 35.

---

## Style conventions

- **No Tailwind, no utility classes** — all styles are scoped CSS in each `.astro` file or globals in `global.css`
- Use CSS custom properties from `tokens.css` for everything — no hardcoded hex values except where a token doesn't exist
- Responsive breakpoints: `max-width: 1024px` (tablet), `max-width: 900px` (narrow), `max-width: 768px` (mobile), `max-width: 600px` (small mobile), `max-width: 480px` (tiny)
- The sticky sidebar + main content layout (`grid-template-columns: 220px 1fr`) is used on `/services` and `/faq` — collapses to single column at 900px
- `border-radius: 0` on buttons (sharp corners) — intentional brand decision
- Section labels: `.section-label` — always uppercase, tracking-wider, accent colour
- Headings in sections: Cormorant Garamond weight 400, not bold

---

## What NOT to do

- Don't add Tailwind, React, or any new framework
- Don't change the colour palette or font stack
- Don't invent new contact details — use the exact values in the business details table above
- Don't remove `lightHero={true}` from `index.astro` — the header will become invisible
- Don't use `npm` via Bash tool — it won't be found; use PowerShell
- Don't hardcode `£` or London references anywhere — this is a Brazilian salon
- Don't add `rel="stylesheet"` for Google Fonts manually — it's already in `BaseLayout.astro`
