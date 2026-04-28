# Technical Architecture Plan
## Nail Salon Website

**Version:** 1.0  
**Date:** April 2026  
**Generated from:** [PRD.md](PRD.md)  
**Stack:** Static HTML5 · Custom CSS · Vanilla JS · No build toolchain

---

## 1. File / Folder Structure

```
d:\Projects\Demo\NailsProj\
├── index.html                          # Homepage (/)
├── services.html                       # Services overview (/services)
├── gallery.html                        # Gallery page (/gallery)
├── about.html                          # About page (/about)
├── booking.html                        # Booking page (/booking)
├── contact.html                        # Contact page (/contact)
├── faq.html                            # FAQ page (/faq)
│
├── services/
│   ├── manicures.html                  # /services/manicures (SEO sub-page)
│   ├── pedicures.html                  # /services/pedicures (SEO sub-page)
│   ├── nail-art.html                   # /services/nail-art (SEO sub-page)
│   └── gel-nails.html                  # /services/gel-nails (SEO sub-page)
│
├── css/
│   ├── reset.css                       # Box-sizing, margin/padding zeroes, root defaults
│   ├── tokens.css                      # All CSS custom properties (design system)
│   ├── base.css                        # Body, typography scale, links, ::selection
│   ├── layout.css                      # Container, grid utilities, section spacing
│   ├── components/
│   │   ├── header.css                  # Sticky header, nav, hamburger, mobile overlay
│   │   ├── hero.css                    # Hero section, gradient overlay, CTA block
│   │   ├── buttons.css                 # .btn-primary, .btn-secondary, .btn-ghost
│   │   ├── cards.css                   # Service cards, team cards, testimonial cards
│   │   ├── gallery.css                 # Filter tabs, grid, lightbox overlay
│   │   ├── accordion.css               # FAQ accordion open/closed states
│   │   ├── footer.css                  # 3-col footer, map embed wrapper, social links
│   │   ├── trust-bar.css               # Stat row, dividers
│   │   ├── forms.css                   # Contact form, field states, error messages
│   │   └── badge.css                   # Tag/badge on gallery hover
│   ├── pages/
│   │   ├── home.css                    # Homepage-only overrides
│   │   ├── services.css                # Services page + sub-pages overrides
│   │   ├── gallery-page.css            # Full gallery layout overrides
│   │   ├── about-page.css              # About page-specific layout
│   │   ├── booking-page.css            # Fresha iframe container constraints
│   │   ├── contact-page.css            # Map + form two-col layout
│   │   └── faq-page.css                # Full FAQ page layout
│   └── main.css                        # @import chain — all CSS in correct order
│
├── js/
│   ├── header.js                       # Sticky scroll logic, mobile nav open/close
│   ├── hero.js                         # Hero content load reveal (one-shot, not scroll)
│   ├── gallery.js                      # Filter tabs + lightbox
│   ├── accordion.js                    # FAQ accordion open/close/keyboard
│   ├── scroll-reveal.js                # Intersection Observer for below-fold sections
│   └── main.js                         # Initializer — imports all modules on DOMContentLoaded
│
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── hero-desktop.webp       # art2.jpg → WebP, 1920px wide, ≤ 250 KB
│   │   │   ├── hero-desktop.jpg        # art2.jpg JPEG fallback
│   │   │   ├── hero-mobile.webp        # art2.jpg → WebP crop, 768px wide, ≤ 100 KB
│   │   │   └── hero-mobile.jpg         # JPEG fallback
│   │   ├── gallery/
│   │   │   ├── art1.webp               # From assets/ (already WebP, resize to 800×800)
│   │   │   ├── art3.webp               # From assets/ (already WebP, resize to 800×800)
│   │   │   └── art4.webp               # Convert art4.avif → WebP before build
│   │   ├── services/
│   │   │   ├── nail-art.webp           # art3.webp at card dimensions (600×400)
│   │   │   └── gel-nails.webp          # art1.webp at card dimensions (600×400)
│   │   └── about/
│   │       ├── interior.webp           # interior.jpg → WebP, ≤ 100 KB
│   │       ├── interior.jpg            # JPEG fallback
│   │       ├── team.webp               # about.jpg → WebP, ≤ 100 KB
│   │       └── team.jpg                # JPEG fallback
│   ├── icons/
│   │   ├── logo.svg                    # Salon wordmark (placeholder until client delivers)
│   │   ├── hamburger.svg               # Mobile nav toggle icon
│   │   ├── close.svg                   # Mobile nav close icon
│   │   ├── chevron.svg                 # Accordion expand arrow
│   │   ├── instagram.svg               # Footer social icon
│   │   ├── favicon.ico                 # 32×32
│   │   └── favicon.svg                 # SVG favicon (modern browsers)
│   └── fonts/                          # Reserved for self-hosted fallback (post-launch if needed)
│
├── sitemap.xml
├── robots.txt
└── netlify.toml                        # Headers, redirects, form config, cache rules
```

---

## 2. CSS Architecture

### Import Order in `main.css`

Order is non-negotiable — later files can override earlier ones at equal specificity.

```
1.  reset.css
2.  tokens.css
3.  base.css
4.  layout.css
5.  components/buttons.css
6.  components/header.css
7.  components/hero.css
8.  components/trust-bar.css
9.  components/cards.css
10. components/gallery.css
11. components/accordion.css
12. components/forms.css
13. components/badge.css
14. components/footer.css
```

`main.css` is linked on every page. Page-specific CSS (`css/pages/*.css`) is a second `<link>` tag on each page only — never imported into `main.css` so the shared bundle remains cache-stable across all pages.

### `tokens.css` — Full Custom Property Set

```css
:root {
  /* Color */
  --color-bg: #FAF7F4;
  --color-surface: #FFFFFF;
  --color-text-primary: #1E1E1E;
  --color-text-muted: #7A7069;
  --color-accent: #C4956A;
  --color-accent-hover: #A87A52;
  --color-border: #EDE8E3;
  --color-overlay: rgba(0, 0, 0, 0.42);

  /* Typography */
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-md: 1.125rem;
  --font-size-lg: 1.5rem;
  --font-size-xl: 2rem;
  --font-size-2xl: 3rem;
  --font-size-3xl: 4rem;
  --line-height-tight: 1.15;
  --line-height-body: 1.65;
  --letter-spacing-wide: 0.08em;

  /* Spacing (8pt grid) */
  --space-1: 0.5rem;    /* 8px  */
  --space-2: 1rem;      /* 16px */
  --space-3: 1.5rem;    /* 24px */
  --space-4: 2rem;      /* 32px */
  --space-6: 3rem;      /* 48px */
  --space-8: 4rem;      /* 64px */
  --space-12: 6rem;     /* 96px */
  --space-16: 8rem;     /* 128px */

  /* Layout */
  --container-max: 1200px;
  --container-pad: var(--space-4);
  --section-gap: var(--space-12);
  --radius-sm: 4px;
  --radius-md: 8px;

  /* Motion */
  --transition-fast: 150ms ease;
  --transition-base: 300ms ease;
  --transition-slow: 600ms ease;
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);

  /* Z-index scale */
  --z-base: 1;
  --z-gallery-item: 10;
  --z-header: 100;
  --z-nav-overlay: 150;
  --z-lightbox: 200;
}
```

### Component Class Convention

Flat BEM-style class names, specificity capped at `0,1,0`. Example: `.card`, `.card__title`, `.card__price`, `.card--featured`. Page-level overrides use a page body class (`<body class="page-home">`) for scoping where needed.

---

## 3. JavaScript Module Breakdown

All JS is ES modules (`type="module"`). No bundler. Each file is imported by `main.js` and conditionally initialized based on DOM presence. `type="module"` provides implicit `defer`.

### `main.js`
```
DOMContentLoaded → conditional inits:
  #site-header  → header.js
  .hero         → hero.js
  .gallery-grid → gallery.js
  .accordion    → accordion.js
  [data-reveal] → scroll-reveal.js
```

### `header.js`
- Scroll direction tracking via `lastScrollY` + `requestAnimationFrame`
- `.header--hidden` toggled on 80px downward scroll past top; removed on scroll up
- `.header--scrolled` toggled at `scrollY > 60` (triggers nav bg blur via CSS)
- Mobile nav: `.nav--open` on `<body>` · focus trap · closes on Escape / backdrop / nav link click

### `hero.js`
- One-shot: adds `.hero__content--visible` 200ms after page load
- CSS handles: `opacity: 0; transform: translateY(20px)` → visible
- No Intersection Observer (hero is always above fold)
- No parallax (causes CLS/jank on mobile)

### `gallery.js`
- Filter: `data-category` on each `<figure>`, `data-filter` on buttons
- Filtering toggles `display: none` on non-matching items (no fade — avoids layout shift)
- Lightbox: single `.lightbox` element created once, appended to `<body>`, reused
- Lightbox navigation traverses currently-visible (filtered) set only
- Keyboard: arrow keys navigate, Escape closes, focus trapped to prev/next/close buttons

### `accordion.js`
- One item open at a time (closes previously open on new open)
- `panel.style.maxHeight = panel.scrollHeight + 'px'` on open (exact pixel value — not a CSS guess)
- `aria-expanded` toggled on trigger button
- Inner wrapper `.accordion__panel-inner` carries padding (prevents `scrollHeight` miscalculation)
- Arrow Up/Down keys move focus between triggers

### `scroll-reveal.js`
- One shared `IntersectionObserver({ threshold: 0.15, rootMargin: '0px 0px -60px 0px' })`
- `data-reveal` attribute on any element to opt in
- `data-reveal-delay="1"` through `"4"` → CSS attribute selectors set `transition-delay` (0, 0.1s, 0.2s, 0.3s)
- `observer.unobserve(el)` once visible — never re-animates
- `prefers-reduced-motion`: observer still runs (prevents permanently hidden content) but CSS sets `transition: none`

---

## 4. HTML Component Patterns

No templating layer — consistency enforced by documented copy-paste blocks. Header and footer are the two blocks that appear identically on every page. The only per-page difference in the header is `aria-current="page"` on the active nav link.

### Header (all pages)
```html
<header id="site-header" class="site-header">
  <div class="container site-header__inner">
    <a href="/" class="site-header__logo" aria-label="[Salon Name] — Home">
      <img src="/assets/icons/logo.svg" alt="[Salon Name]" width="140" height="36">
    </a>
    <nav id="site-nav" class="site-nav" aria-label="Main navigation">
      <ul class="site-nav__list" role="list">
        <li><a href="/services.html" class="site-nav__link">Services</a></li>
        <li><a href="/gallery.html" class="site-nav__link">Gallery</a></li>
        <li><a href="/about.html" class="site-nav__link">About</a></li>
        <li><a href="/contact.html" class="site-nav__link">Contact</a></li>
      </ul>
    </nav>
    <a href="/booking.html" class="btn btn-primary site-header__cta">Book Now</a>
    <button class="site-nav__toggle" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
      <img src="/assets/icons/hamburger.svg" alt="" width="24" height="24" aria-hidden="true">
    </button>
  </div>
</header>
```

### Service Card
```html
<article class="card card--service">
  <figure class="card__media">
    <picture>
      <source srcset="/assets/images/services/nail-art.webp" type="image/webp">
      <img src="/assets/images/services/nail-art.jpg" alt="..." loading="lazy" width="600" height="400">
    </picture>
  </figure>
  <div class="card__body">
    <h3 class="card__title">Gel Manicure</h3>
    <p class="card__description">Long-lasting colour with a glossy finish.</p>
    <p class="card__price">From £35</p>
    <a href="/booking.html" class="btn btn-secondary">Book</a>
  </div>
</article>
```

### Testimonial Card
```html
<blockquote class="card card--testimonial">
  <p class="card__quote">"…"</p>
  <footer class="card__attribution">
    <span class="card__author">Jane D.</span>
    <span class="card__service">Gel Manicure</span>
    <span class="card__rating" aria-label="5 stars">★★★★★</span>
  </footer>
</blockquote>
```

### Gallery Item
```html
<figure class="gallery__item" data-category="gel"
        data-src="/assets/images/gallery/art1.webp"
        data-alt="Purple glitter ombre with butterfly nail art">
  <picture>
    <source srcset="/assets/images/gallery/art1.webp" type="image/webp">
    <img src="/assets/images/gallery/art1.jpg" alt="Purple glitter ombre nail art"
         loading="lazy" width="800" height="800">
  </picture>
  <figcaption class="gallery__tag">Nail Art</figcaption>
</figure>
```

### FAQ Accordion Item
```html
<div class="accordion__item">
  <h3 class="accordion__heading">
    <button class="accordion__trigger" aria-expanded="false" aria-controls="faq-1">
      Do I need to book in advance?
      <img src="/assets/icons/chevron.svg" class="accordion__icon" alt="" aria-hidden="true" width="16" height="16">
    </button>
  </h3>
  <div class="accordion__panel" id="faq-1" role="region">
    <div class="accordion__panel-inner">
      <p>Walk-ins are welcome, but booking ensures your preferred time and technician.</p>
    </div>
  </div>
</div>
```

---

## 5. Build Order

### Stage 1 — Foundation (blockers for all other work)
1. `css/reset.css` + `css/tokens.css`
2. `css/base.css` + `css/layout.css`
3. `css/components/buttons.css`
4. `css/components/header.css` + `js/header.js`
5. `css/components/footer.css`
6. `css/main.css` (import chain assembled)

### Stage 2 — Homepage (`index.html`)
Build section by section, adding component CSS/JS as each section is reached:

| Order | Section | New files |
|---|---|---|
| 1 | Hero | `components/hero.css`, `js/hero.js` |
| 2 | Trust bar | `components/trust-bar.css` |
| 3 | Services overview | `components/cards.css` |
| 4 | Gallery preview | `components/gallery.css`, `js/gallery.js` |
| 5 | About strip | (uses layout + cards) |
| 6 | Testimonials | (cards already done) |
| 7 | Meet the Artists | (cards already done) |
| 8 | What to Expect | (minor card variant) |
| 9 | FAQ accordion | `components/accordion.css`, `js/accordion.js` |
| 10 | Footer | (already done) |
| 11 | Scroll reveals | `js/scroll-reveal.js` |
| 12 | JSON-LD + meta | `<head>` additions |

### Stage 3 — Supporting Pages (low → high complexity)
1. `faq.html` — accordion only, simplest
2. `about.html` — static content, no JS
3. `contact.html` — form + map embed, `components/forms.css`
4. `booking.html` — Fresha iframe wrapper
5. `services.html` — card grid (CSS already done)
6. `gallery.html` — full gallery (JS already done)

### Stage 4 — SEO Sub-pages
Build `services/manicures.html` as template, clone × 3, change content.
All four share `css/pages/services.css`.

### Stage 5 — Auxiliary
`sitemap.xml` · `robots.txt` · `netlify.toml`

---

## 6. Asset Pipeline

**No build toolchain — all image conversion happens once manually before development begins.**

### Required Conversions Before Build

| Source | Action | Output | Tool |
|---|---|---|---|
| `art2.jpg` | Resize to 1920px → WebP + JPEG | `hero/hero-desktop.webp/.jpg` | Squoosh / cwebp |
| `art2.jpg` | Crop to portrait 768px → WebP + JPEG | `hero/hero-mobile.webp/.jpg` | Squoosh |
| `art4.avif` | Convert → WebP | `gallery/art4.webp` | `npx @squoosh/cli --webp auto art4.avif` |
| `interior.jpg` | Resize to 1000px → WebP + JPEG | `about/interior.webp/.jpg` | Squoosh |
| `about.jpg` | Resize to 1000px → WebP + JPEG | `about/team.webp/.jpg` | Squoosh |
| `art1.webp` | Resize to 800×800 | `gallery/art1.webp` | Squoosh |
| `art3.webp` | Resize to 800×800 + 600×400 copy | `gallery/art3.webp`, `services/nail-art.webp` | Squoosh |

**Decision: No AVIF in production.** WebP is the sole optimized format. AVIF support is 90%+ but adds conversion complexity with no meaningful gain at the file sizes here.

### Size Targets
| Asset | Dimensions | Max size |
|---|---|---|
| `hero-desktop.webp` | 1920×1080 | 250 KB |
| `hero-mobile.webp` | 768×1024 | 100 KB |
| Gallery items | 800×800 | 80 KB each |
| Service card images | 600×400 | 60 KB each |
| About/interior | 1000×700 | 100 KB each |

### Hero Image Handling

Hero uses CSS `background-image` (not `<img>`) because the `::after` dark gradient overlay is simpler to implement on a CSS background. Compensate for the missing LCP `<img>` by adding preload links in `<head>`:

```html
<link rel="preload" as="image" href="/assets/images/hero/hero-desktop.webp"
      type="image/webp" media="(min-width: 768px)">
<link rel="preload" as="image" href="/assets/images/hero/hero-mobile.webp"
      type="image/webp" media="(max-width: 767px)">
```

### `<picture>` Pattern (all non-hero images)

```html
<picture>
  <source srcset="/assets/images/gallery/art1.webp" type="image/webp">
  <img src="/assets/images/gallery/art1.jpg" alt="Purple glitter ombre nail art"
       loading="lazy" width="800" height="800" decoding="async">
</picture>
```

For hero: `loading="eager"` + `fetchpriority="high"` (if using `<img>` variant instead of CSS background).

---

## 7. Key Architectural Decisions

| # | Decision | Rationale |
|---|---|---|
| D1 | Hero as CSS `background-image`, not `<img>` | `::after` gradient overlay is cleaner on CSS background; mitigated by `<link rel="preload">` for LCP |
| D2 | Gallery filter via `data-category` DOM attributes | No JS state object needed; filter state lives in DOM |
| D3 | FAQ: one-open-at-a-time, `scrollHeight` max-height animation | Prevents visual noise; `scrollHeight` avoids easing artifact from CSS-side max-height guess |
| D4 | Header: hide on scroll-down past 80px, show on scroll-up | Recovers viewport height on mobile for content reading; 80px threshold prevents jitter hide |
| D5 | Forms: Netlify Forms (not Formspree) | Zero JS, zero API keys, no third-party requests; Formspree as fallback if host changes |
| D6 | Fresha booking: iframe on tablet+, external link fallback on mobile | Avoids scroll-trap on mobile; validates against actual Fresha account before build |
| D7 | JSON-LD: one block per page in `<head>` | Homepage carries all 4 schema types; no cross-page duplication |
| D8 | Google Fonts: CDN load with `display=swap`, weights 300/400/600 only | Self-hosting adds complexity; revisit post-launch if font load is measured as a bottleneck |
| D9 | Instagram feed: static placeholder grid (6 existing gallery images) | No CLS-inducing async embed, no cookie consent requirement, no API dependency |
| D10 | `netlify.toml`: clean URL redirects, security headers, image cache headers | Static host config as code; `assets/images/*` → `immutable` cache (1 year) |

---

## 8. Risks

| Risk | Severity | Mitigation |
|---|---|---|
| `art4.avif` must be converted before gallery build | Blocker | Convert on day one: `npx @squoosh/cli --webp auto art4.avif` |
| Fresha iframe captures touch scroll on mobile | High | Fixed iframe height + "Open in Fresha" external link on mobile; validate with real account |
| No minification — budget met by images only | Medium | All images must be verified with Squoosh/DevTools before deploy; CSS+JS will be ~80 KB unminified |
| `type="module"` requires HTTP server for local dev | Medium | Document requirement; use `npx serve .` or VS Code Live Server |
| Service sub-pages need real content | Medium | Build one template with `<!-- TODO: REPLACE -->` placeholders, clone ×3 |
| Form spam without CAPTCHA | Low | Netlify honeypot field (`name="bot-field"`, `aria-hidden`, `tabindex="-1"`) |
| GA4 requires cookie consent (GDPR jurisdictions) | Legal | Confirm jurisdiction with client; load GA4 conditionally after consent flag or use anonymized approach |
| Cormorant Garamond FOUT on hero headline | Low | Use `font-display: optional` on hero specifically; `swap` everywhere else |
