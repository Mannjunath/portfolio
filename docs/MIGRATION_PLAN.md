# Migration Plan: Static Portfolio to Nuxt 4 + Tailwind CSS v4

## 1. Overview

This document outlines the plan to migrate **Manjunath R S — Personal Portfolio** from a static HTML5, CSS3, and vanilla JavaScript site to a modern **Nuxt 4** and **Tailwind CSS v4** application.

The goal is to preserve the exact visual identity, typography, accessibility, and fast static delivery of the current site while gaining component modularity, TypeScript-backed content management, CSS-first Tailwind v4 design tokens, and a scalable foundation for future enhancements (e.g., blog posts, project case studies, dark mode, or CMS integration).

---

## 2. Current State Audit

The existing workspace contains a lightweight, dependency-free single-page portfolio:

| File | Size / Lines | Responsibility |
| --- | --- | --- |
| `index.html` | 78 lines (~12 KB) | Complete semantic markup: header/nav, hero, facts strip, about, expertise (4 cards), selected work (4 project cards + deployments), career timeline (4 roles + education), contact CTA, and footer |
| `styles.css` | 6 lines (~14 KB, compact) | Custom properties, layout grids, typography scales, custom CSS UI mockups (hero terminal + 4 project visuals), responsive breakpoints (`950px`, `720px`), and `prefers-reduced-motion` rules |
| `main.js` | 7 lines (~704 B) | Mobile navigation toggle (`aria-expanded`, `aria-label`, `.open` class), close-on-link-click, `Escape` key dismissal, and dynamic footer copyright year |
| `favicon.svg` | 1 line (239 B) | Blue (`#264af2`) rounded square `M.` monogram icon |
| `README.md` | 22 lines | Local preview (`python3 -m http.server`) and static hosting instructions |
| `.gitignore` | 4 lines | Ignores `.DS_Store`, `node_modules/`, `.env`, `.env.*` |

### Notable Observations from Audit
1. **No Git repository initialized yet** in this directory (`.git` not present). Backup or `git init` is recommended before modifying source files.
2. **Local runtime environment**: Node `v24.19.0` and npm `12.0.2` are available (fully compatible with Nuxt 4).
3. **Final CSS cascade overrides**: The last line of `styles.css` overrides earlier `.art-main` padding (`0 10px 90px`) and `.art-brand` sizing (`clamp(7rem, 15vw, 12rem)`, `9rem` on mobile). The migration must port the *effective* values.
4. **Zero external runtime assets**: All illustrations (hero code card, CMS builder mockup, Sigma Portal mockup, multi-tenant diagram, storefront mockup) are pure HTML/CSS — zero images or icon libraries are required for parity.
5. **High accessibility baseline**: Includes skip-to-content link, semantic landmarks, `aria-expanded`/`aria-controls` menu state, `focus-visible` outlines, `aria-hidden="true"` on decorative mockups, `rel="noopener noreferrer"` on external links, and `prefers-reduced-motion` support.

---

## 3. Target Stack

| Layer | Choice | Rationale |
| --- | --- | --- |
| Framework | **Nuxt 4** (`nuxt@^4`) | Modern Vue 3 + Vite framework with the `app/` directory convention, auto-imports, typed routing, and first-class SSG/SSR |
| Styling | **Tailwind CSS v4** (`tailwindcss@^4` + `@tailwindcss/vite`) | Official Vite plugin integration; CSS-first `@theme` configuration with zero `tailwind.config.js` overhead |
| Language | **TypeScript** | Strict typing for portfolio content schemas (`app/types/portfolio.ts`) and Vue component props |
| Rendering Mode | **SSG (`nuxt generate`)** with full SSR compatibility | Produces pure static HTML/CSS/JS bundles for GitHub Pages, Netlify, or Cloudflare Pages with fast first paint and SEO |
| Fonts | `Inter` + system fallback (optionally via `@nuxt/fonts` or system stack) | Matches current `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` stack |

---

## 4. Migration Goals & Non-Goals

### Goals
- **1:1 Visual Parity**: Preserve layout, colors, spacing, typography, responsive behavior, and pure-CSS illustrations across desktop, tablet, and mobile viewports.
- **Clean Component Decomposition**: Break the monolithic `index.html` into focused, reusable Vue Single File Components (`app/components/`).
- **Content Separation**: Move all portfolio copy, links, expertise items, projects, deployments, and timeline entries into a typed data module (`app/data/portfolio.ts`).
- **Tailwind CSS v4 Adoption**: Replace hand-written layout/spacing/typography CSS with Tailwind v4 utilities backed by `@theme` design tokens in `app/assets/css/main.css`.
- **Accessibility & SEO Parity+**: Retain all existing accessibility features and enhance metadata with `useSeoMeta` (Open Graph, Twitter tags, canonical metadata).
- **Static Deployment Ready**: Ensure `npm run generate` produces a clean, self-contained `.output/public` directory.

### Non-Goals (Out of Scope for Phase 1 Migration)
- Redesigning the visual theme, palette, or copy.
- Adding a backend API, database, or contact form submission service.
- Adding multi-page routing (e.g., `/blog`, `/projects/[slug]`) — architecture will make this easy to add later, but Phase 1 remains a single-page portfolio at `/`.
- Adding dark mode toggle (deferred to a future enhancement).

---

## 5. Risks & Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| **SSR/SSG hydration mismatch or `document` errors** | Build failure during `nuxt generate` if `document.addEventListener` runs on server | Wrap DOM/keyboard listeners inside `onMounted` / `onBeforeUnmount` in `useMobileMenu.ts` |
| **Visual drift on responsive breakpoints (`950px` / `720px`)** | Layout shifts compared to original site | Define explicit `@theme` breakpoints or exact arbitrary/custom breakpoints matching `720px` and `950px` (see `DESIGN_SYSTEM.md`) |
| **Over-complicating CSS mockups in utility classes** | Hard-to-read markup in the 4 project visual cards and hero grid | Use Tailwind utilities for standard layout/spacing and keep complex gradients/pseudo-element connectors (`.art-grid`, `.connector-lines`, `.timeline`) in clean scoped styles or `@layer components` |
| **Losing original static files during migration** | Cannot compare before/after visually | Initialize Git or archive legacy files (`index.html`, `styles.css`, `main.js`) in a temporary reference branch/folder until QA passes |
| **Tailwind v4 vs Nuxt legacy module confusion** | Broken CSS build if using outdated `@nuxtjs/tailwindcss` v3 config | Use the official `@tailwindcss/vite` plugin directly in `nuxt.config.ts` and `@import "tailwindcss";` in `app/assets/css/main.css` |

---

## 6. Deployment Strategy

- **Build command**: `npm run generate` (runs `nuxt generate`)
- **Output directory**: `.output/public`
- **Supported static hosts**: GitHub Pages, Cloudflare Pages, Netlify, Vercel
- **Preview locally**: `npm run preview` (serves `.output/public` via Nitro/static preview)

---

## 7. Related Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Target Nuxt 4 folder structure, component tree, data model, and composables
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Exact design tokens, Tailwind CSS v4 `@theme` configuration, typography, breakpoints, and bespoke visual strategy
- [IMPLEMENTATION.md](./IMPLEMENTATION.md) — Phased execution guide with full step-by-step migration checklist
