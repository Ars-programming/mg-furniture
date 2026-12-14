# M&G Furniture

**A premium, frontend-only e-commerce experience for M&G Furniture, a fictional luxury furniture and interior design house.**

[![CI](https://github.com/Ars-programming/mg-furniture/actions/workflows/ci.yml/badge.svg)](https://github.com/Ars-programming/mg-furniture/actions/workflows/ci.yml)

**Live demo:** [mg-furniture-nine.vercel.app](https://mg-furniture-nine.vercel.app/)

### Lighthouse

| | Performance | Accessibility | Best Practices | SEO |
| --- | :---: | :---: | :---: | :---: |
| **Desktop** | 99 | 100 | 100 | 100 |
| **Mobile** | 98 | 100 | 100 | 100 |

Homepage, measured with [PageSpeed Insights](https://pagespeed.web.dev/analysis/https-mg-furniture-nine-vercel-app/6irs5lo1188o606qhvfth4) (Lighthouse 13.7) on 14 December 2026. Desktop: LCP 0.8 s, CLS 0. Mobile (Moto G Power, slow 4G): LCP 2.0 s, CLS 0. Scores vary slightly between runs.

![M&G Furniture homepage](docs/screenshots/home.jpg)

M&G Furniture is a portfolio project. It explores how an established international furniture brand would present itself online, with editorial photography, architectural layouts, refined typography and purposeful motion, combined with a complete, working shopping flow that runs entirely in the browser.

> Frontend only: there is no backend, database, authentication, payment processing or contact form. Checkout is intentionally disabled.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Testing](#testing)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Architecture notes](#architecture-notes)
- [Accessibility and performance](#accessibility-and-performance)
- [Screenshots](#screenshots)
- [Credits](#credits)

---

## Features

### Brand and design
- Custom **M&G wordmark**: a high-contrast serif monogram with an italic ampersand.
- Warm, restrained palette (ivory, sand, walnut, espresso, taupe) and a Cormorant Garamond and Manrope type pairing.
- Asymmetric, editorial layouts with varied image proportions, so no two sections share the same composition.
- Subtle borders, refined shadows, no heavy rounded cards, no decorative gradients.

### Homepage
Announcement bar with rotating messages · transparent header that turns solid on scroll · full-bleed cinematic hero with parallax and a line-by-line headline reveal · editorial brand introduction · materials marquee · featured collections in a staggered spread · bestsellers with room tabs · full-width campaign · design philosophy · new arrivals carousel · journal of curated interiors · newsletter sign-up with validation · footer.

### Shop
- **38 products** across 9 categories: sofas, armchairs, coffee tables, dining tables, dining chairs, beds, wardrobes, sideboards and shelving.
- Category, edit (new arrivals, bestsellers, sale) and price-range filters, each with live counts.
- Debounced search across names, descriptions, materials, finishes, designers and tags.
- Sorting: featured, newest, price low to high, price high to low, name.
- Grid density control (large, standard, compact).
- Responsive filter drawer on mobile, active filter chips, empty-result state.
- Every filter lives in the URL (`/shop?category=sofas&view=sale&sort=price-asc&q=walnut`), so views can be shared and survive reloads.

### Product detail
- Editorial gallery with crossfades, counter, arrow and keyboard navigation, and thumbnails.
- **Finish selector:** choosing a colour swaps the lead image to that finish and updates the URL (`?color=`).
- Quantity selector, add to cart, specifications, materials and care, delivery information.
- Dimensions panel with a proportional elevation drawing and a cm / inch toggle.
- Design notes, related products, and Product structured data (JSON-LD).

### Cart
- Slide-out cart drawer: add, remove and update quantities; subtotal; free-delivery progress.
- Quick add from any product card.
- Persisted to `localStorage`, hydrated safely after mount, and synced across tabs.
- Designed empty state with continue-shopping paths.

### Header search
- Full-width search overlay with popular searches, live results and a jump to the full results page.

### About
Brand story, philosophy, four design principles, a four-step craft process, six materials with their origins, milestones, and a closing call to action.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) App Router, Turbopack, Cache Components with Partial Prerendering |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS 4 (design tokens in `@theme`) |
| Motion | Framer Motion |
| State | Zustand with the `persist` middleware |
| Icons | Lucide React |
| Fonts | Cormorant Garamond and Manrope through `next/font` |
| Linting | ESLint with `eslint-config-next` (Core Web Vitals and TypeScript rules) |

No other runtime dependencies are used.

---

## Getting started

**Requirements:** Node.js 20.9 or newer, and npm.

```bash
git clone https://github.com/Ars-programming/mg-furniture.git
cd mg-furniture
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

### Environment variables

None are required. Optionally, set the public URL of a deployment so canonical links, the sitemap and Open Graph tags point to it:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

`.env*` files are ignored by Git.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint, failing on any warning |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |
| `npm test` | Run the unit tests with Vitest |

---

## Testing

Unit tests live in `tests/` and run with [Vitest](https://vitest.dev/) (`npm test`). The 30 tests cover:

- **Catalogue**: URL filter parsing, category, edit (new, bestsellers, sale), price-range filters and sorting
- **Search**: matching by name, category, materials, finishes and tags
- **Product data**: unique ids and slugs, valid prices, colors and images for every product
- **Cart store**: add, merge, quantity limits, remove, subtotal and persistence
- **Formatting**: price and dimension helpers

GitHub Actions (`.github/workflows/ci.yml`) runs lint, type check, tests and a production build on every push and pull request to `main`.

---

## Project structure

```
src/
├── app/                    Routes, root layout, page transition template
│   ├── page.tsx            Homepage
│   ├── shop/page.tsx       Catalogue
│   ├── shop/[slug]/        Product detail (38 prerendered pages)
│   ├── about/page.tsx      Brand story
│   ├── not-found.tsx       404
│   ├── sitemap.ts          sitemap.xml
│   ├── robots.ts           robots.txt
│   └── icon.svg            Favicon
├── components/
│   ├── layout/             Announcement bar, header and mega menu, mobile menu, search, footer, wordmark
│   ├── home/               Homepage sections
│   ├── shop/               Catalogue, filter panel, grid toggle
│   ├── product/            Card, gallery, purchase panel, accordion, dimensions, related
│   ├── cart/               Cart drawer
│   ├── about/              Craft process
│   └── ui/                 Buttons, reveal animations, drawer, price, quantity selector, headings
├── data/                   Products, collections, editorial content, photography library
├── hooks/                  useDialog: focus trap, Escape to close, scroll lock
├── lib/                    Types, catalogue filtering and sorting, search, formatting, image loader
└── store/                  Zustand cart store
```

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `ivory` | `#F5F1E9` | Page background |
| `sand` | `#E7DFD2` | Image placeholders, alternate sections |
| `walnut` | `#594333` | Accents, sale prices, links |
| `espresso` | `#29231F` | Text, dark sections, primary buttons |
| `taupe` | `#A69A89` | Secondary text, labels |
| `white` | `#FFFFFF` | Alternate sections |

Typography uses **Cormorant Garamond** for display headings and **Manrope** for navigation, body text and interface elements. Shared patterns (`.container-luxe`, `.eyebrow`, `.display`, `.link-underline`) are defined in `src/app/globals.css`.

---

## Architecture notes

- **Centralised data:** every product, collection, story and image lives in `src/data`, typed by `src/lib/types.ts`.
- **Static by default:** every page, including all 38 product pages through `generateStaticParams`, is prerendered at build time. URL-dependent UI (shop filters, `?color=`) runs inside Suspense boundaries, with a prerendered fallback that matches the default state.
- **Images:** photography is served from the Unsplash CDN through a custom `next/image` loader (`src/lib/image-loader.ts`) that requests responsive widths in AVIF or WebP.
- **Cart persistence:** the store uses `skipHydration` and rehydrates in an effect, so server and client markup always match. Only cart lines are persisted; UI state always starts closed.
- **Activity-aware UI:** with Cache Components, Next.js keeps recently visited routes mounted but hidden. Transient UI such as menus and drawers closes on navigation.

---

## Accessibility and performance

- Semantic landmarks, skip link, breadcrumb, labelled regions and descriptive alt text.
- Drawers and overlays trap focus, close on Escape and restore focus when they close.
- Filters use native radio groups, the sort control is a native select, and quantity controls have labels.
- All motion respects `prefers-reduced-motion`.
- Tested at 1440, 1024, 768, 390 and 320 px with no horizontal overflow.
- Fonts are self-hosted through `next/font`; the hero image is preloaded with high fetch priority; every other image is lazy-loaded at a responsive size.

---

## Screenshots

Captured from the [live deployment](https://mg-furniture-nine.vercel.app/).

**Finish selection and cart**

![Switching finishes and adding to the cart](docs/screenshots/demo.gif)

| Shop | Product detail |
| --- | --- |
| ![Shop catalogue with filters](docs/screenshots/shop.jpg) | ![Product detail with finish selector](docs/screenshots/product.jpg) |
| **Cart drawer** | **Our story** |
| ![Cart drawer with items](docs/screenshots/cart.jpg) | ![About page](docs/screenshots/about.jpg) |

<p align="center"><img src="docs/screenshots/mobile.jpg" alt="Homepage on a 390 px phone" width="300"></p>

---

## Credits

- Photography from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license).
- M&G Furniture, its people, products and history are fictional and were created for this portfolio project.
