# Noor Quran Academy

A premium, production-ready website for an international online Quran academy — built with
**Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**
and **Lucide** icons.

Twelve routes, fully responsive, dark/light themed, SEO-complete and statically pre-rendered.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script                    | What it does                                                |
| ------------------------- | ----------------------------------------------------------- |
| `npm run dev`             | Development server                                           |
| `npm run build`           | Production build (also type-checks and lints)                |
| `npm start`               | Serve the production build                                   |
| `npm run typecheck`       | `tsc --noEmit`                                               |
| `npm run lint`            | ESLint                                                       |
| `npm run generate:images` | Regenerate placeholder imagery **and** the blur-up data map  |

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before deploying — canonical
URLs, `sitemap.xml`, `robots.txt` and Open Graph tags all derive from it.

---

## 🎨 Theming — start here

**The entire visual theme lives in one file: [`styles/globals.css`](styles/globals.css).**

Section 1 of that file is a single block of CSS custom properties — brand ramp, accent ramp, warm
neutrals, semantic surface tokens, shadows and easing — with a `.dark` override directly beneath
it. Section 2 maps those variables into Tailwind's theme via `@theme inline`, so every utility in
the codebase (`bg-primary`, `text-muted-foreground`, `shadow-[var(--shadow-lift)]`, …) resolves
through them.

To re-skin the site, change the values in section 1. No component needs to be touched, and dark
mode re-themes automatically because the utilities keep the `var()` reference at runtime.

```css
:root {
  --brand-600: #217c5c;   /* primary brand colour */
  --gold-500:  #d99a24;   /* accent               */
  --background: #fbfaf7;  /* page surface         */
  --card:       #ffffff;  /* card surface         */
  /* … */
}
.dark { /* the same names, dark values */ }
```

Fonts are declared once in `app/layout.tsx` (Inter for body, Plus Jakarta Sans for display, Amiri
for Arabic) and exposed as `--font-sans` / `--font-display` / `--font-arabic`.

---

## Project structure

```
app/                       # App Router routes — one folder per page
  layout.tsx               # Shell: fonts, metadata, providers, nav, footer, JSON-LD
  page.tsx                 # Homepage (12 composed sections)
  about/  courses/  pricing/  teachers/  free-trial/
  testimonials/  blog/  contact/  faqs/
  privacy-policy/  terms-and-conditions/
  courses/[slug]/          # Static course detail pages
  blog/[slug]/             # Static article pages
  loading.tsx  error.tsx  not-found.tsx
  sitemap.ts  robots.ts  manifest.ts

components/
  layout/                  # Navbar, MobileNav, Footer, ThemeProvider, floating actions
  sections/                # Page-level composed blocks (Hero, Pricing, FAQs, …)
  cards/                   # Course, Teacher, Testimonial, Pricing, Blog cards
  forms/                   # Contact, Free-trial and Newsletter forms
  ui/                      # Primitives: Button, Badge, Media, Accordion, fields, Reveal…

constants/                 # ALL site copy and data (single source of truth)
  site.ts navigation.ts courses.ts teachers.ts testimonials.ts
  pricing.ts faqs.ts blog.ts marketing.ts legal.ts

lib/                       # utils, seo, schema (JSON-LD), validation, server actions
hooks/                     # Scroll, media query, body lock, count-up, click-outside
types/                     # Shared TypeScript interfaces
styles/globals.css         # Design tokens + base layer + component utilities
scripts/                   # Placeholder image generator
public/images/             # Generated placeholder imagery
```

### Content lives in `constants/`

Every course, teacher, testimonial, plan, FAQ and article is typed data in `constants/`. Editing
copy never means editing a component — swap the data and the UI follows.

---

## Features

**Navigation & chrome**

- Sticky, translucent navbar that compacts on scroll, with a keyboard-operable mega menu
- Off-canvas mobile drawer with focus trapping, Escape-to-close and scroll locking
- Dark / light / system theme with a pre-paint inline script (no flash of the wrong theme)
- Floating WhatsApp launcher with an expandable prompt, plus a back-to-top control
- First-paint brand loader and route-level loading skeletons

**Pages** — Home, About, Courses (+ 6 detail pages), Pricing, Teachers, Free Trial, Testimonials,
Blog (+ 6 articles), Contact, FAQs, Privacy Policy, Terms & Conditions, 404 and error boundary.

**Forms** — Contact, Free Trial and Newsletter, all built on **React 19 server actions**:

- The same Zod schema validates in the browser and on the server, so validation can't be bypassed
- Inline, `aria-describedby`-linked field errors; results announced through a `role="status"` region
- Honeypot field for bots; works without client JavaScript
- Delivery is a single pluggable `deliver()` function in `lib/actions.ts` — drop in Resend,
  SendGrid, Postmark or a CRM call and nothing else changes

**SEO**

- Per-route metadata through one `buildMetadata()` helper — canonical URL, Open Graph, Twitter card
- Schema.org JSON-LD: `EducationalOrganization`, `WebSite`, `Course`, `FAQPage`, `BlogPosting`,
  `BreadcrumbList`, `Review`, `OfferCatalog`, `ContactPage`
- Generated `sitemap.xml`, `robots.txt` and web manifest
- Semantic landmarks, exactly one `<h1>` per route, ordered heading levels

**Performance**

- All 30 routes statically pre-rendered
- `next/image` everywhere with reserved aspect ratios, correct `sizes`, lazy loading below the
  fold, and generated base64 blur placeholders
- `optimizePackageImports` tree-shakes the icon and animation barrels
- Server Components by default — `'use client'` only where interaction requires it
- Fonts self-hosted via `next/font` with `display: swap`

**Accessibility**

- Skip link as the first tab stop; visible focus rings site-wide
- Keyboard-operable menus, accordions and radio groups; ARIA state on every disclosure
- Decorative imagery and ornaments hidden from assistive tech
- Every animation honours `prefers-reduced-motion`, globally and per component

---

## Placeholder imagery

`public/images/**` is generated, not sourced: `scripts/generate-placeholders.mjs` draws Islamic
eight-point-star (Khatim) geometry as SVG, rasterises it with sharp, and writes matching LQIP blur
data to `lib/blur-data.ts`.

Replacing them with real photography needs no code change — drop files at the same paths and rerun
`npm run generate:images` (or delete the entry from `lib/blur-data.ts` to skip the blur-up).

---

## Deploying to Vercel

1. Push the repository and import it in Vercel — the framework is detected automatically.
2. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
3. Optionally set `CONTACT_INBOX_EMAIL` and wire up `deliver()` in `lib/actions.ts`.

No other configuration is required; the build output is fully static apart from the server actions.

---

## Notes for maintainers

- **Buttons**: use `ButtonLink` for navigation and `Button` for actions. Don't add `hidden`
  directly to either — the variant already sets `inline-flex` and the two collide. Wrap in a
  `<span className="hidden sm:block">` instead.
- **`'use server'` modules** may only export async functions; shared constants belong in
  `lib/form-state.ts`, not `lib/actions.ts`.
- **Animations**: prefer `Reveal` / `RevealGroup` / `RevealItem` over bespoke Framer Motion — they
  already handle viewport triggering, single-run behaviour and reduced motion.
