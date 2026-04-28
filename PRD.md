# Product Requirements Document
## Nail Salon Website

**Version:** 1.1  
**Date:** April 2026  
**Status:** Draft — awaiting client input on Open Questions (Section 13)  
**Input:** [research/nail-salon-website-research.md](research/nail-salon-website-research.md)

---

## 1. Problem Statement

The existing site fails to convert visitors into bookings. It does not represent the salon's quality, lacks a clear booking path, and is not competitive with other local salons in search results. We are replacing it entirely with a purpose-built site optimized for local discovery and appointment conversion.

---

## 2. Primary Goal

> A visitor landing from a Google search should be able to book an appointment in under 60 seconds, without creating an account, on any device.

Every decision — layout, copy, feature, performance — is evaluated against this goal first.

---

## 3. Target Audience

**Primary:** Women aged 20–45 searching locally for nail services on mobile  
**Secondary:** Gift-givers (partners, friends) looking for gift cards  
**Tertiary:** Returning clients looking to rebook a specific technician

### User Intent Breakdown
| Intent | % of Visitors (est.) | Site must... |
|---|---|---|
| Ready to book now | ~40% | Show "Book Now" immediately, zero friction |
| Comparing options | ~35% | Win on gallery quality, pricing transparency, reviews |
| First-time, nervous | ~15% | Reassure with "what to expect", staff photos, hygiene callouts |
| Returning client | ~10% | Fast path to rebook same technician |

---

## 4. Brand Positioning

**Selected tier: Luxury Minimalist** — widest commercial appeal, ages well, positions the salon above mid-market without being exclusionary. Communicates quality and care without requiring a premium price point. Tier options and characteristics are defined in [research Section 2](research/nail-salon-website-research.md).

| Dimension | Decision |
|---|---|
| **Feel** | Calm, confident, spa-like — client feels pampered before arrival |
| **Aesthetic** | Quiet luxury: warm whites, editorial whitespace, restrained accent color |
| **Voice** | Warm but polished — "your hands deserve this" not "come get nails" |
| **Differentiation** | Artistry + hygiene + personal care — not cheap, not cold corporate |

---

## 5. Out of Scope (All Phases)

These items will not be built at any phase of this project:

- Client login / loyalty portal
- E-commerce retail store
- AR nail color try-on
- Multi-language support
- Custom CMS for client self-editing (evaluate post-launch if needed)

**Phase 2 deferrals** (not out of scope permanently — see Section 15):
Blog, gift card purchase flow, seasonal campaign landing pages, live Google review widget.

---

## 6. Site Architecture

```
/                        ← Homepage (primary conversion page)
/services                ← Full service menu + pricing
/services/manicures      ← Category sub-page (SEO)
/services/pedicures      ← Category sub-page (SEO)
/services/nail-art       ← Category sub-page (SEO)
/services/gel-nails      ← Category sub-page (SEO)
/gallery                 ← Full portfolio with style filters
/about                   ← Salon story, team, certifications
/booking                 ← Booking widget or redirect to booking system
/contact                 ← Map, hours, directions, parking, form
/faq                     ← Standalone FAQ page (SEO value)
```

_Core pages carried from [research Section 4](research/nail-salon-website-research.md); `/faq` and service sub-pages added here as PRD decisions._

Reserve `/seasonal/` path for Phase 2 seasonal landing pages — ensure no Phase 1 routes conflict with it.

---

## 7. Page Requirements

### 7.1 Homepage

**Section order** (carried from research — see [research Section 4](research/nail-salon-website-research.md) for rationale):

#### Header / Navigation
- Fixed/sticky — always visible while scrolling
- `Logo · Services · Gallery · About · Contact · [Book Now]`
- "Pricing" is not a standalone nav item — it lives under /services
- Logo left, CTA button right (accent color, high contrast)
- Mobile: hamburger → full-screen overlay; "Book Now" remains visible outside the hamburger
- Max 5 nav items (excluding CTA)

#### Hero
- Full-viewport-height (`100vh`)
- Background: high-quality photo of hands/nails — must be real salon work, not stock
- Overlay: dark gradient from bottom (text legibility)
- Headline: large serif display type, 2 lines max (e.g. *"Your nails, your story."*)
- Sub-headline: 1 line value prop (e.g. *"Expert nail care in [City]. Walk in relaxed, walk out confident."*)
- **Primary CTA:** `Book Your Appointment →` (accent button, prominent)
- **Secondary CTA:** `See Our Work ↓` (ghost/text link)
- Optional: autoplay muted looping video background (see video spec below)

**Video background spec** (if used): max 8–10s loop · MP4 + WebM sources · target ≤ 3 MB · `poster` image required as static fallback · no audio track. Video does not replace the 300 KB hero image budget — total page weight cap of 1.5 MB still applies. If video is chosen, reassess performance budget. Add to Open Questions if undecided.

#### Trust Bar
- Single horizontal strip, centered text, 3–4 signals separated by `·`
- Example: `★★★★★ 4.9 Rating  ·  500+ Happy Clients  ·  Est. 2018  ·  Vegan Products`
- **All stats are placeholders** — client must supply real rating, review count, founding year, and any certifications before launch
- Include a hygiene/cleanliness signal (e.g. "Hospital-grade sterilization" or "Disposable tools") — this is a named conversion driver per research Section 6

#### Services Overview
- 3–4 service category cards in a grid
- Each card: category photo, name, 1-line description, price-from, `Book →` link
- `View full menu →` link below grid → `/services`

#### Gallery Preview
- Masonry or clean grid — 6–9 photos
- Filter tabs: All · Gel · Nail Art · Bridal · Seasonal
- Each image hover: style tag
- `See full gallery →` → `/gallery`

#### About / Story
- 2-column layout: text left, photo right (mobile: photo top)
- 3–4 sentence personal narrative — a story, not a list of facts
- `Meet the team →` → `/about`

#### Testimonials
- 3–5 testimonials
- Each: star rating, quote, first name + last initial, service type
- **"Book Now" CTA immediately follows this section** — psychologically timed (peak confidence)

#### Meet the Artists
- 2–4 team member cards: photo, name, title, specialties, 1-line bio
- Optional: individual booking link per artist
- `See full team →` → `/about#team`

#### What to Expect (First Visit)
- Short block targeting first-time, nervous visitors (~15% of traffic per Section 3)
- 3–4 steps or bullet points: how booking works, what happens on arrival, what to bring, aftercare basics
- Tone: welcoming, not clinical
- Can be placed inside the FAQ accordion or as a standalone strip above the FAQ

#### FAQ
- 5–6 accordion items; questions are a subset of `/faq` — see Section 7.7
- Topics: booking process, cancellation, products used, duration, first visit, hygiene
- Content must be kept in sync with `/faq`
- `Any other questions? Contact us →` below

#### Instagram / Social Feed
- Live embedded grid (6 most recent posts)
- Heading: *"Follow Along"* + Instagram handle
- Fallback: static curated grid if API unavailable

#### Footer
- 3-column: Logo + tagline + social icons · Quick links · Contact info (address, phone, hours)
- Google Maps embed (small) OR address with directions link
- Cancellation policy link — visible, not buried
- Final CTA: `Ready to treat yourself? Book Now →`
- Copyright line

---

### 7.2 Services Page (`/services`)

- Page header (title + breadcrumb)
- Services grouped by category: Manicures · Pedicures · Nail Art · Enhancements · Add-ons
- Each service row: name | short description | duration | price
- **Prices in HTML** — not images, not PDF
- Sticky sidebar or section nav (desktop) for category jumping
- CTA after each category: `Book this service →`
- Cancellation/deposit policy note at bottom

---

### 7.3 Gallery Page (`/gallery`)

- Filter bar: All · Gel · Nail Art · Bridal · Seasonal · Minimalist
- Masonry grid, lazy-loaded images
- Lightbox on click: full image + style tag + `Book this look →` CTA
- Images: WebP, max 800px wide, compressed
- Alt text: descriptive per image (e.g. "Nude gel manicure with gold foil accent, not "image1")

---

### 7.4 About Page (`/about`)

- Salon story: founded when, by whom, the "why"
- Values/philosophy: products, hygiene, client care ethos
- Certifications, training, awards (if any)
- `#team` anchor: full team grid — photos, names, specialties, bios
- "What to Expect" section if not on homepage — first-visit walkthrough (see Section 7.1)
- Optional: 3–4 interior photos of the physical space

---

### 7.5 Booking Page (`/booking`)

This page must satisfy the primary goal defined in Section 2 — no account required, completion within 60 seconds.

- Minimal page — primarily hosts the booking widget
- Headline: *"Book Your Appointment"*
- Embedded booking system (iframe or redirect — see decision rule below)

**Booking system requirements** (see also [research Section 8](research/nail-salon-website-research.md)):
- No client login or account required
- Service list with descriptions, durations, and prices
- Technician/staff selection
- Deposit collection option (reduces no-shows)
- Calendar sync (prevents double-booking)
- Email + SMS confirmation
- Automated reminders at 24h and 2h before appointment

**Embed vs. redirect decision rule:** Prefer iframe embed if the booking system supports mobile scrolling without scroll-within-scroll. Use redirect only if iframe introduces mobile scroll issues. Confirm during integration sprint.

**Recommended system: Fresha** (free tier, widely used in beauty niche, embeds cleanly).
_Why Fresha over GlossGenius: Fresha has a free tier suitable for Phase 1. GlossGenius ($24+/month) is worth revisiting in Phase 2 if the client needs deeper CRM and payment integration._
Fallbacks: Acuity Scheduling · Booksy · Square Appointments (if client already uses Square for payments).

---

### 7.6 Contact Page (`/contact`)

- Google Maps embed (full-width or large)
- Address, phone (click-to-call), email
- Opening hours (all 7 days)
- Parking / transport notes
- Contact form: name, email, message, submit — processed via Netlify Forms or Formspree (see Section 9)
- Social links

---

### 7.7 FAQ Page (`/faq`)

Full expansion of the homepage FAQ accordion — see Section 7.1. Content must be kept in sync.

- 15–20 questions in categories:
  - Booking & Cancellation
  - Services & Pricing
  - Products & Ingredients
  - Hygiene & Safety
  - First Visit
- JSON-LD `FAQPage` schema markup for Google rich results

---

## 8. Feature Requirements

### Must-Have (Launch Blockers)
- [ ] Responsive design — mobile-first, tested at 375px, 768px, 1280px, 1440px (see breakpoints in Section 10)
- [ ] Online booking integration (Fresha or fallback — see Section 7.5)
- [ ] Service menu with prices in HTML
- [ ] Photo gallery with lightbox
- [ ] Google Maps embed
- [ ] Testimonials section with real review data
- [ ] Sticky header with persistent "Book Now"
- [ ] Click-to-call phone link on mobile
- [ ] Core Web Vitals targets met — see Section 12 for full budget
- [ ] JSON-LD structured data: `LocalBusiness`, `NailSalon`, `AggregateRating`
- [ ] Meta titles + descriptions on all pages
- [ ] Open Graph tags for social sharing
- [ ] Cancellation policy visible (footer link + services page)
- [ ] Hygiene/cleanliness callout on homepage

### High-Value (Ship in Phase 1 if time allows)
- [ ] Gallery filter by style
- [ ] Team profiles with individual booking links
- [ ] FAQ accordion (homepage + standalone `/faq` page)
- [ ] Instagram feed embed
- [ ] Lightbox on gallery images with "book this look" CTA
- [ ] JSON-LD `FAQPage` schema on `/faq`
- [ ] "What to Expect" first-visit block

### Build Constraints (Anti-Patterns)
The following are **explicitly prohibited** — do not add them even if common practice:
- No pop-ups on page load (cookie consent excepted if legally required)
- No autoplay audio
- No price-hiding ("call for pricing")
- No PDF or image service menus
- No generic stock nail photos — all images must be real salon work

### Phase 2 (Post-Launch)
- [ ] Blog / editorial section
- [ ] Gift card purchase flow
- [ ] Seasonal campaign landing pages (use reserved `/seasonal/` path)
- [ ] Live Google review widget
- [ ] AI/chat FAQ bot

---

## 9. Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `color-bg` | `#FAF7F4` | Page background (warm near-white) |
| `color-surface` | `#FFFFFF` | Cards, modals, nav background |
| `color-text-primary` | `#1E1E1E` | Headings, body text |
| `color-text-muted` | `#7A7069` | Captions, metadata, secondary text |
| `color-accent` | `#C4956A` | CTAs, links, highlights — warm rose-gold |
| `color-accent-hover` | `#A87A52` | Accent hover/pressed state |
| `color-border` | `#EDE8E3` | Dividers, card borders |

_Accent color is the single most important brand decision. Rose-gold is recommended; client may prefer blush pink, terracotta, or sage — confirm via Open Questions. Font pairing sourced from [research Section 3](research/nail-salon-website-research.md)._

### Typography
| Role | Font | Weight | Size |
|---|---|---|---|
| Display / Hero | Cormorant Garamond | 300 | 56–80px |
| Section headings | Cormorant Garamond | 500 | 32–44px |
| Sub-headings | DM Sans | 600 | 18–24px |
| Body | DM Sans | 400 | 16–18px |
| Captions / labels | DM Sans | 400 | 13–14px |
| CTA buttons | DM Sans | 600 | 15–16px, uppercase, tracked |

Both fonts are Google Fonts — free, reliable, subsettable.

### Breakpoints
| Name | Range | Notes |
|---|---|---|
| Mobile | < 768px | Primary design target; tested at 375px |
| Tablet | 768px – 1199px | Tested at 768px |
| Desktop | ≥ 1200px | Tested at 1280px and 1440px |

### Layout & Motion
- Base unit: 8px grid · Content max-width: 1200px
- Section vertical padding: 80px desktop / 56px mobile
- Border-radius: 4px inputs · 8px cards · 0px buttons
- Subtle fade-in on scroll via Intersection Observer — no animation library
- CTA hover: `transform: scale(1.02)` · no bounce, no carousel auto-play, no video audio

---

## 10. Tech Stack

No build toolchain — output is deployable as-is to any static host.

| Layer | Choice | Rationale |
|---|---|---|
| HTML | Semantic HTML5 | No build step, universally maintainable |
| CSS | Custom CSS (no Tailwind, no Bootstrap) | Full design control, no unused CSS |
| JavaScript | Vanilla JS only | Intersection Observer, gallery lightbox, FAQ accordion |
| Fonts | Google Fonts (Cormorant Garamond + DM Sans) | Free, reliable, subsettable |
| Images | WebP with `<picture>` + JPEG fallback | Best compression, broad support |
| Booking | See Section 7.5 — Fresha (primary) / Acuity / Booksy (fallbacks) | |
| Maps | Google Maps Embed API | No API key needed for basic embed |
| Forms | Netlify Forms (if hosting on Netlify) or Formspree free tier | No server-side code required |
| Analytics | Google Analytics 4 | Standard, free |
| Hosting | Netlify, Vercel, or client's existing static host | No server required |

---

## 11. SEO Requirements

| Item | Requirement |
|---|---|
| Page titles | `[Page] — [Salon Name] · Nail Salon in [City]` |
| Meta descriptions | Unique, 150–160 chars, each page |
| H1 | One per page, contains primary keyword |
| NAP | Name/Address/Phone identical across site, GBP, and directories |
| Image alt text | Descriptive, keyword-aware — no stuffing, no "image1.jpg" |
| Sitemap | `/sitemap.xml` — hand-coded at launch, update manually when pages are added |
| Robots | `/robots.txt` — allow all |
| Canonical | Self-referencing canonical on each page |
| Schema | `LocalBusiness` + `NailSalon` + `AggregateRating` + `FAQPage` on `/faq` |
| Core Web Vitals | See Section 12 — LCP < 2.5s, CLS < 0.1, INP < 200ms |

---

## 12. Performance Budget

All targets apply to the homepage on a 4G mobile connection.

| Metric | Target |
|---|---|
| Total page weight | < 1.5 MB (< 4 MB if video background is used) |
| Time to First Byte (TTFB) | < 600ms |
| Largest Contentful Paint (LCP) | < 2.5s |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Interaction to Next Paint (INP) | < 200ms |
| Hero image | ≤ 300 KB compressed (WebP) |
| Fonts | Subset to used characters only |
| Lazy-loading | All below-the-fold images, gallery, and embeds must lazy-load |
| Video background (if used) | ≤ 3 MB · MP4 + WebM · `poster` required |

---

## 13. Content Requirements

The following must be provided by the client before build. **All placeholder content in the build must be replaced before launch.**

### Available Assets (`assets/`)

| File | Description | Assigned Placement |
|---|---|---|
| `art2.jpg` | Minimalist white swirl French tip, almond nails, dark neutral bg | **Hero background** (best luxury-minimalist fit) |
| `art3.webp` | Champagne gold metallic stiletto nails, silver chrome detail | Gallery · Services overview card (Nail Art) |
| `art1.webp` | Purple lavender glitter ombre, 3D butterfly nail art, coffin shape | Gallery · Services overview card (Nail Art / Bold) |
| `art4.avif` | Nail art (unconfirmed — file too large to preview) | Gallery |
| `interior.jpg` | Real salon interior — manicure stations, treatment chair, warm tones | About section · Hero alternate option |
| `about.jpg` | Nail technician smiling while working on client, warm salon atmosphere, second station in background | About section · Services overview · "What to Expect" block |

### Still Required from Client
- Salon name, tagline, brand voice guidance
- Logo (SVG preferred)
- Address, phone number (exact format for NAP consistency), hours, social handles
- Additional nail art photos to fill the gallery (currently 3 usable: art1, art2, art3 + art4 to confirm)
- Interior/space shots beyond `interior.jpg` (if desired)
- Team headshots (portrait, 3:4 ratio)
- Replacement for `about.jpg` — unlicensed stock photo
- Service list: names, descriptions, durations, prices
- 3–5 real client testimonials: name (first + last initial), quote, service type
- Staff bios
- Booking system account credentials (Fresha, Booksy, or equivalent)
- Real stats for trust bar: rating, review count, founding year

### Content Handoff Checklist
- [x] Hero image candidate available (`art2.jpg`)
- [x] Gallery seed images available (`art1.webp`, `art3.webp`, `art4.avif` to confirm)
- [x] Interior photo available (`interior.jpg`)
- [x] `about.jpg` replaced with clean original photo
- [ ] Salon name and tagline confirmed
- [ ] Logo file delivered (SVG)
- [ ] NAP: exact address, phone, hours provided
- [ ] Social handles provided (Instagram, Facebook, TikTok if applicable)
- [ ] Additional gallery photos delivered (target 20–30 total)
- [ ] Team headshots delivered
- [ ] Full service menu with prices provided
- [ ] Testimonials (3–5) collected and approved
- [ ] Staff bios written and approved
- [ ] Booking system account created and access shared
- [ ] Real rating/review count confirmed for trust bar
- [ ] Cancellation policy text confirmed
- [ ] Hygiene/sterilization callout text confirmed

---

## 14. Open Questions

Client input required on these items before final build decisions are locked:

| # | Question | Impact |
|---|---|---|
| 1 | What is the salon name and tagline? | Copy throughout, meta titles |
| 2 | Which city / neighborhood? | SEO keywords, map, local positioning |
| 3 | **Confirm booking system:** recommendation is Fresha (free). Client should confirm or select from alternatives in Section 7.5 — Acuity, Booksy, GlossGenius (if deeper CRM needed), Square (if already using Square POS) | Section 7.5 architecture |
| 4 | How many staff/technicians? | Team section scope |
| 5 | Is there an existing logo or do we create one? | Brand decisions |
| 6 | Any specific service categories to lead with? | Services page structure |
| 7 | **Accent color:** rose-gold (`#C4956A`) is the recommendation — confirm or redirect to blush pink, terracotta, sage, or other | Entire color system |
| 8 | **Hero video:** use video background in hero, or static photo only? (Video budget: ≤ 3 MB, see Section 7.1) | Performance budget, hero build |

_Note: A blog is deferred to Phase 2 — this is a scope decision, not a client choice._

---

## 15. Success Metrics

Post-launch tracking in GA4:

| Metric | Target |
|---|---|
| Bounce rate | < 50% |
| Booking page reach | > 15% of sessions reach `/booking` |
| Mobile traffic share | Track (expected > 65%) |
| Avg. session duration | > 1:30 min |
| Core Web Vitals (real users) | LCP < 2.5s per CrUX data |
| Organic search traffic | ≥ 50 organic sessions/month within 90 days of launch; month-over-month growth thereafter |

---

## 16. Build Phases

### Phase 1 — Core Site (This Project)
All pages in Section 6. All must-have features in Section 8. SEO foundation (Section 11). Booking integration (Section 7.5).

### Phase 2 — Growth Layer
Blog, gift cards, seasonal landing pages (`/seasonal/`), live review widget.

### Phase 3 — Future Consideration
AR nail color try-on, AI chat, multi-language, CMS for client self-editing. These are currently out of scope — revisit after Phase 2 based on business need.

---

## 17. Technical Architecture

Full architectural plan is in **[ARCHITECTURE.md](ARCHITECTURE.md)**. Summary of key decisions below — these are final unless explicitly revisited.

### File Structure
- `index.html` + 6 top-level pages + `services/` subfolder for 4 SEO sub-pages
- `css/` split into `reset` → `tokens` → `base` → `layout` → `components/` → `pages/`
- `js/` split into 5 focused modules (`header`, `hero`, `gallery`, `accordion`, `scroll-reveal`) + `main.js` initializer
- `assets/images/` reorganized into `hero/`, `gallery/`, `services/`, `about/` subdirectories

### CSS Decisions
- All design tokens (colors, spacing, type scale, z-index, motion) defined as CSS custom properties in `tokens.css` — no hardcoded values in component files
- `main.css` is a shared import chain linked on every page; page-specific CSS is a second `<link>` tag per page only (keeps shared bundle cache-stable)
- Component class naming: flat BEM (`card`, `card__title`, `card--featured`), specificity capped at `0,1,0`

### JS Decisions
- ES modules (`type="module"`) — implicit `defer`, no bundler needed
- `main.js` conditionally initializes each module based on DOM presence (avoids errors on pages without that component)
- Header: hides on 80px downward scroll, shows on scroll-up (recovers mobile viewport)
- Gallery filter: `data-category` attributes on DOM elements, no JS state object
- FAQ accordion: one-open-at-a-time, `scrollHeight` pixel animation (not CSS-side max-height guess)
- Scroll reveals: one shared Intersection Observer, `prefers-reduced-motion` respected

### Asset Pipeline (pre-build, manual)
- **Day-one blocker:** convert `art4.avif` → WebP (`npx @squoosh/cli --webp auto art4.avif`)
- `art2.jpg` → hero WebP at 1920px + 768px crop (≤ 250 KB / ≤ 100 KB)
- All JPEGs → WebP with JPEG fallback; no AVIF in production
- Hero uses CSS `background-image` with `<link rel="preload">` in `<head>` for LCP

### Infrastructure
- Hosting: Netlify (preferred) — enables Netlify Forms with zero JS
- `netlify.toml`: clean URL redirects, security headers, `assets/images/*` → 1-year immutable cache
- GA4: load conditionally after consent — confirm GDPR approach with client before deploy

---

## 18. Launch Checklist / Definition of Done

Phase 1 is complete and ready to launch when all of the following are true:

**Build**
- [ ] All must-have features (Section 8) checked off
- [ ] All pages in site architecture (Section 6) built and linked
- [ ] No placeholder text or images remaining — all content from Section 13 checklist delivered and integrated

**Quality**
- [ ] Tested on Chrome, Firefox, Safari (desktop and mobile)
- [ ] Tested at 375px, 768px, 1280px, 1440px
- [ ] All links functional, no 404s
- [ ] Contact form submits and delivers email
- [ ] Booking flow tested end-to-end (test appointment created and cancelled)
- [ ] All images in WebP with fallbacks

**Performance**
- [ ] Core Web Vitals passing in production (LCP < 2.5s, CLS < 0.1, INP < 200ms)
- [ ] Total page weight ≤ 1.5 MB (or ≤ 4 MB if video is used)
- [ ] PageSpeed Insights score ≥ 90 (mobile)

**SEO**
- [ ] All meta titles and descriptions set
- [ ] JSON-LD structured data validated (Google Rich Results Test)
- [ ] `sitemap.xml` submitted to Google Search Console
- [ ] `robots.txt` in place
- [ ] Google Analytics 4 tracking verified

**Open Questions**
- [ ] All items in Section 14 resolved and reflected in the build
