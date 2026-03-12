# BMW Fan Site — React TypeScript SPA

> A visually polished, accessible, performance-focused BMW fan site built with React 18, TypeScript, and CSS Modules.

---

## ✅ Stack Confirmation

| Layer        | Choice                              | Rationale                                          |
|--------------|-------------------------------------|----------------------------------------------------|
| **Framework**| React 18 + TypeScript               | Strict typing, component reuse, no SSR needed      |
| **Styling**  | CSS Modules (+ CSS custom properties)| Zero runtime, scoped, token-based design system   |
| **Animations**| CSS keyframes + Intersection Observer| Performance-first; no layout thrash               |
| **Fonts**    | Bebas Neue, Cormorant Garamond, DM Mono | Luxury editorial aesthetic                      |
| **Build**    | Vite 5                              | Sub-second HMR, tree-shaking, optimal chunking     |
| **A11y**     | ARIA roles, keyboard nav, focus rings, `prefers-reduced-motion` | WCAG 2.1 AA target |

---

## 🗂 Project Structure

```
bmw-fansite/
├── index.html                    # Entry HTML with font preloads
├── vite.config.ts                # Build config with path aliases
├── tsconfig.json                 # Strict TypeScript config
├── package.json                  # Scripts + dependencies
└── src/
    ├── main.tsx                  # React root mount
    ├── App.tsx                   # Root composer + particle canvas
    ├── types/index.ts            # All TypeScript interfaces
    ├── data/index.ts             # Hero slides, car models, timeline, news
    ├── styles/
    │   └── global.css            # Design tokens, resets, typography scale
    ├── hooks/
    │   ├── useInView.ts          # IntersectionObserver scroll trigger
    │   ├── useCountUp.ts         # Animated number counter
    │   └── useReducedMotion.ts   # Respects prefers-reduced-motion
    └── components/
        ├── Navbar.tsx/.module.css         # Fixed nav, scroll state, mobile menu
        ├── HeroCarousel.tsx/.module.css   # Auto-advancing hero with pause control
        ├── StatsBar.tsx/.module.css       # Count-up stats on scroll enter
        ├── ModelGallery.tsx/.module.css   # Filterable 3-col car grid
        ├── Timeline.tsx/.module.css       # Alternating expand/collapse timeline
        ├── NewsSection.tsx/.module.css    # Filterable editorial news grid
        ├── ContactForm.tsx/.module.css    # Validated form with success state
        ├── Footer.tsx/.module.css         # Multi-column footer
        ├── ScrollProgress.tsx             # ARIA progress bar at top
        ├── CarSilhouette.tsx              # Reusable SVG car shape
        └── index.ts                       # Barrel export
```

---

## 🧩 Component Map

```
App
├── <ScrollProgress />        (fixed, top of viewport)
├── <Navbar />                (fixed header, scroll-aware, mobile menu)
└── <main>
    ├── <HeroCarousel />      ← Section: #hero
    │   ├── Canvas particles
    │   ├── Animated grid background
    │   ├── CarSilhouette
    │   ├── Slide content (headline, subhead, CTAs)
    │   └── Controls (prev/next, dots, pause)
    │
    ├── <StatsBar />          ← Count-up numbers (107 years, 48 models…)
    ├── <MarqueeStrip />      ← Scrolling model names (inline in App)
    │
    ├── <ModelGallery />      ← Section: #gallery
    │   ├── Filter tabs (All / M / 3 / 5 / 7 / X / i / Z)
    │   └── ModelCard × 9 (animated in via IntersectionObserver)
    │
    ├── <Timeline />          ← Section: #heritage
    │   └── TimelineEntry × 11 (alternating, expand on click/Enter)
    │
    ├── <NewsSection />       ← Section: #news
    │   └── NewsCard × 6 (category filter, featured + grid)
    │
    └── <ContactForm />       ← Section: #contact
        ├── Left: info panel (sticky)
        └── Right: validated form → success state
```

---

## 🎨 Design System (CSS Custom Properties)

```css
/* Color */
--bmw-blue: #1c69d4        /* Primary blue */
--gold: #c9a84c            /* Gold accent */
--dark / --dark-2…5        /* Background scale */

/* Typography */
--font-display: 'Bebas Neue'          /* Headlines */
--font-serif: 'Cormorant Garamond'    /* Body / italic */
--font-mono: 'DM Mono'               /* Labels / UI */

/* Motion */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1)   /* All reveals */
--duration-base: 300ms
--duration-slow: 600ms
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server (opens at http://localhost:3000)
npm run dev

# 3. Type-check
npm run type-check

# 4. Production build
npm run build

# 5. Preview production build
npm run preview
```

**Node.js ≥ 18 required.**

---

## ♿ Accessibility Features

| Feature | Implementation |
|---------|---------------|
| Skip link | `<a class="skip-link" href="#gallery">Skip to main content</a>` |
| Keyboard nav | All interactive elements reachable via Tab; Enter/Space activates |
| Focus rings | `2px solid var(--gold)` on all `:focus-visible` elements |
| ARIA labels | `aria-label`, `aria-live`, `aria-expanded`, `aria-current`, `role="tablist"` throughout |
| Screen reader | `aria-hidden="true"` on decorative SVGs; `<time>` for dates |
| Carousel pause | Visible ⏸ button stops auto-advance; respects `prefers-reduced-motion` |
| Form errors | `role="alert"` on each field error; `aria-invalid`, `aria-describedby` on inputs |
| Color contrast | All text/background pairs pass WCAG AA (4.5:1 minimum) |

---

## 📐 Responsive Breakpoints

| Breakpoint | Grid change |
|-----------|-------------|
| ≥ 1100px  | Models: 3 columns |
| 768–1100px| Models: 2 columns; Timeline: stacked left |
| ≤ 768px   | Models: 1 column; Nav: hamburger; Hero: simplified |
| ≤ 640px   | Stats: 2×2 grid; News: single column; Form: stacked |

---

## 🗓 Phased Plan

### Phase 1 — MVP (this scaffold) ✅
- [x] Hero carousel with pause control + progress bar
- [x] Stats counter bar
- [x] Marquee strip
- [x] Filterable model gallery (9 models)
- [x] Interactive timeline (11 events, expand on click)
- [x] News grid with category filter (6 articles)
- [x] Contact form with full validation + success state
- [x] Responsive design (mobile-first)
- [x] A11y: skip links, ARIA, keyboard nav, reduced motion

### Phase 2 — Enhanced Experience
- [ ] **Detail modal**: Full-screen model detail overlay (gallery slider, perf bars)
- [ ] **Framer Motion**: Replace CSS transitions with spring physics
- [ ] **Image integration**: Replace SVG silhouettes with real BMW press images (royalty-free)
- [ ] **Search**: Fuse.js-powered live model/news search
- [ ] **Dark/Light mode**: Toggle with localStorage persistence
- [ ] **Back-to-top**: Smooth scroll button (appears after 400px scroll)

### Phase 3 — Production Polish
- [ ] **CMS integration**: Headless Strapi or Contentful for articles/models
- [ ] **SEO**: React Helmet Async for meta tags, JSON-LD Car schema
- [ ] **Performance**: Lazy-load images with `loading="lazy"`, blur-up placeholders
- [ ] **Analytics**: Simple page-view events via plausible.io (privacy-first)
- [ ] **CI/CD**: GitHub Actions → Vercel/Netlify auto-deploy
- [ ] **E2E tests**: Playwright for hero, form, filter interactions

---

## 🔑 Key Animation Patterns

### 1. Scroll-triggered fade-up (CSS + IntersectionObserver)
```tsx
// useInView hook drives the 'visible' class
const { ref, inView } = useInView({ threshold: 0.15 });
<div ref={ref} className={`${styles.card} ${inView ? styles.cardVisible : ''}`} />
```
```css
.card         { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
.cardVisible  { opacity: 1; transform: translateY(0); }
```

### 2. Staggered children (CSS delay)
```css
.card:nth-child(2) { transition-delay: 80ms; }
.card:nth-child(3) { transition-delay: 160ms; }
```

### 3. Glossy button sweep
```css
.btn::before { content:''; position:absolute; inset:0; background:var(--gold-light); transform:translateX(-100%); transition:transform 0.35s ease; }
.btn:hover::before { transform: translateX(0); }
```

### 4. Count-up numbers
```tsx
// useCountUp drives RAF-based interpolation
const count = useCountUp({ end: 107, duration: 1800, enabled: inView });
```

### 5. Hero carousel progress
```css
.progressFill { animation: progress var(--duration) linear forwards; }
@keyframes progress { from { width: 0; } to { width: 100%; } }
```
