# Implementation Guide & Migration Checklist

Use this checklist to execute the migration from the static HTML/CSS/JS portfolio to **Nuxt 4 + Tailwind CSS v4** systematically and verify 1:1 visual, functional, and accessibility parity.

> Reference documents:
> - [MIGRATION_PLAN.md](./MIGRATION_PLAN.md)
> - [ARCHITECTURE.md](./ARCHITECTURE.md)
> - [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)

---

## Phase 0: Pre-Migration Safety & Baseline

- [x] Initialize Git (`git init`) and commit the original static site (`index.html`, `styles.css`, `main.js`, `favicon.svg`, `README.md`) as a clean baseline commit (`d83c07a` on `main`)
- [x] Capture reference screenshots of the existing static site (`python3 -m http.server 8080`) at:
  - [x] Desktop (`1280×800`) → `docs/baseline/desktop-1280x800.png`
  - [x] Tablet (`900×800`) → `docs/baseline/tablet-900x800.png`
  - [x] Mobile (`390×844` — both closed and open mobile menu states) → `docs/baseline/mobile-390x844-closed.png`, `docs/baseline/mobile-390x844-menu-open.png`
- [x] Verify local Node.js (`v24.19.0`) and npm (`12.0.2`) versions

---

## Phase 1: Nuxt 4 + Tailwind CSS v4 Scaffolding

- [x] Create `package.json` with Nuxt 4 scripts (`dev`, `build`, `generate`, `preview`, `postinstall`, `typecheck`)
- [x] Install core dependencies:
  - [x] `nuxt@^4` (`^4.7.1`)
  - [x] `vue` (`^3.5.48`) & `vue-router` (`^5.7.7`)
  - [x] `tailwindcss@^4` (`^4.3.5`) & `@tailwindcss/vite@^4` (`^4.3.5`)
  - [x] `typescript` (`^6.0.3`) & `vue-tsc` (`^3.4.5`) (devDependencies)
- [x] Create `nuxt.config.ts`:
  - [x] Register `@tailwindcss/vite` in `vite.plugins`
  - [x] Register `css: ['~/assets/css/main.css']`
  - [x] Configure `components: [{ path: '~/components', pathPrefix: false }]`
  - [x] Configure `app.head` (`lang="en"`, title, description, `theme-color: #f8f9fc`, `/favicon.svg`)
  - [x] Set `compatibilityDate` (`'2025-07-15'`)
- [x] Create `tsconfig.json` extending `./.nuxt/tsconfig.json`
- [x] Update `.gitignore` with Nuxt 4 ignores (`.nuxt/`, `.output/`, `.nitro/`, `.cache/`, `dist/`)
- [x] Move `favicon.svg` to `public/favicon.svg`
- [x] Run `npx nuxt prepare` and confirm TypeScript types generate cleanly (with `app/` created so `~` resolves to `../app`)

---

## Phase 2: Design Tokens & Global CSS (Tailwind CSS v4)

- [x] Create `app/assets/css/main.css`
- [x] Add `@import "tailwindcss";`
- [x] Define all design tokens in `@theme` per `docs/DESIGN_SYSTEM.md`:
  - [x] Brand, surface, text, border, tag, and timeline colors
  - [x] Font families (`--font-sans`, `--font-mono`)
  - [x] Custom responsive breakpoints (`--breakpoint-nav: 45.0625rem` / `721px` and `--breakpoint-tablet: 59.4375rem` / `951px`)
  - [x] Container max-width (`--container-portfolio: 73.75rem` / `1180px`)
- [x] Add `@layer base` styles:
  - [x] `html` smooth scroll & `scroll-padding-top: 88px`
  - [x] `body` background (`--color-surface`), ink color, font family, line height
  - [x] `:focus-visible` outline (`3px solid #6f92ff`, `outline-offset: 4px`)
- [x] Add `@media (prefers-reduced-motion: reduce)` rule disabling smooth scroll and transitions
- [x] Keep exact `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` stack for zero external font latency and 1:1 visual parity with Phase 0 baseline (`@nuxt/fonts` remains an optional future add-on)

---

## Phase 3: Typed Portfolio Data Layer

- [ ] Create `app/types/portfolio.ts` with interfaces for:
  - [ ] `NavLink`, `SocialLink`, `FactItem`
  - [ ] `ExpertiseItem`, `ProjectItem`, `ProjectVisualKey`, `DeploymentItem`
  - [ ] `ExperienceItem`, `EducationItem`
- [ ] Create `app/data/portfolio.ts` migrating 100% of text, metadata, and URLs from `index.html`:
  - [ ] Navigation links (`#about`, `#expertise`, `#work`, `#experience`, `#contact`)
  - [ ] Hero copy, CTA links, GitHub (`https://github.com/Mannjunath`), LinkedIn (`https://linkedin.com/in/manjunath-rs`), location (`Mysuru, India`)
  - [ ] Key facts (`16+`, `Frontend`, `Enterprise`)
  - [ ] About paragraphs & career focus callout note
  - [ ] 4 technical expertise domains and all tags
  - [ ] 4 selected projects (`CMS Page Builder`, `Sigma Portal`, `Multi-site commerce platform`, `Storefronts & modernization`) and tags
  - [ ] 4 production deployment links (`APR Supply`, `Mallory`, `Billows`, `Seco`)
  - [ ] 4 career timeline roles (`Unilog` Principal Engineer, `Diya Systems`, `Unilog` Senior Web Developer, `Hayasoft Technologies`) + Education (`University of Mysore`)
  - [ ] Contact section copy & links (`mailto:r.s.mannju@gmail.com`, LinkedIn, GitHub)

---

## Phase 4: Core Layout, App Shell & Composables

- [ ] Create `app/composables/useMobileMenu.ts`:
  - [ ] Reactive `isOpen` state with `toggle()` and `close()`
  - [ ] SSR-safe `Escape` key handler inside `onMounted` / `onBeforeUnmount`
- [ ] Create `app/components/layout/BrandLogo.vue`:
  - [ ] Blue `#264af2` `M.` monogram box + `Manjunath R S` label (with muted `R S` option in header)
- [ ] Create `app/components/layout/SiteHeader.vue`:
  - [ ] Sticky translucent bar (`rgba(248,249,252,0.95)`, `backdrop-blur-[14px]`, bottom border)
  - [ ] Desktop inline links + dark `Contact` button (`#142030`, hover `#264af2`)
  - [ ] Mobile hamburger button (`<= 720px`) with `aria-expanded`, `aria-label`, `aria-controls="nav-links"`
  - [ ] Dropdown mobile menu panel that closes on link click or `Escape`
- [ ] Create `app/components/layout/SiteFooter.vue`:
  - [ ] Brand link (`#home`), dynamic SSR-safe copyright year (`© {currentYear} Manjunath R S`), and `Back to top` link
- [ ] Create `app/layouts/default.vue`:
  - [ ] Accessible skip-to-content link (`href="#main"`)
  - [ ] `<SiteHeader />`, `<main id="main"><slot /></main>`, `<SiteFooter />`
- [ ] Create `app/app.vue` rendering `<NuxtLayout><NuxtPage /></NuxtLayout>`

---

## Phase 5: Shared UI & Bespoke Visual Components

### Shared UI (`app/components/ui/`)
- [ ] `SectionKicker.vue` — uppercase blue kicker label (`13px`, `tracking-[1.5px]`)
- [ ] `TagList.vue` — flex-wrapped pill badges (`bg-tag-bg`, `border-tag-border`, `text-tag-text`)
- [ ] `ExpertiseCard.vue` — white bordered card with blue-tinted icon box, title, copy, `<TagList />`
- [ ] `ProjectCard.vue` — white rounded card composing a visual slot/component + content body + `<TagList />`
- [ ] `DeploymentsBanner.vue` — production deployments card with external links (`target="_blank" rel="noopener noreferrer"`)
- [ ] `TimelineItem.vue` — timeline entry with circular blue node + halo, date, role, company, summary

### Bespoke Pure-CSS Visuals (`app/components/visuals/`)
- [ ] `HeroIllustration.vue`:
  - [ ] Dark navy card with subtle grid + blue radial glow background
  - [ ] Top monospace meta (`MR / ENGINEERING`, `INDIA`) and bottom strip (`DESIGN · BUILD · EVOLVE`, `+`)
  - [ ] Monogram `M.` using **effective** final cascade values (`padding: 0 10px 90px`, `clamp(7rem, 15vw, 12rem)`, `9rem` mobile)
  - [ ] Tilted (`-3deg`) `architecture.ts` code terminal with syntax-highlighted `foundation` object
  - [ ] `aria-label="Frontend architecture illustration"`
- [ ] `CmsBuilderVisual.vue` — pastel blue (`#dce4ff`) window with sidebar widgets and dashed hero canvas (`aria-hidden="true"`)
- [ ] `SigmaPortalVisual.vue` — pastel teal (`#cfe9e4`) dashboard with dark teal sidebar, KPI blocks, and table rows (`aria-hidden="true"`)
- [ ] `MultiTenantVisual.vue` — pastel slate (`#dce1f0`) architecture diagram (`Console server` -> connector lines -> `Site A`, `Site B`, `Site C` + caption) (`aria-hidden="true"`)
- [ ] `CommerceStoreVisual.vue` — pastel sand (`#f3e5cf`) storefront mockup with nav, search pill, bronze banner, and item cards (`aria-hidden="true"`)

---

## Phase 6: Portfolio Sections & Home Page

- [ ] Create `app/components/sections/HeroSection.vue` (`#home`)
- [ ] Create `app/components/sections/FactsStrip.vue`
- [ ] Create `app/components/sections/AboutSection.vue` (`#about`)
- [ ] Create `app/components/sections/ExpertiseSection.vue` (`#expertise`)
- [ ] Create `app/components/sections/WorkSection.vue` (`#work`)
- [ ] Create `app/components/sections/ExperienceSection.vue` (`#experience`)
- [ ] Create `app/components/sections/ContactSection.vue` (`#contact`)
- [ ] Create `app/pages/index.vue`:
  - [ ] Compose all 7 sections in exact order
  - [ ] Add `useSeoMeta` for title, description, Open Graph, and Twitter tags

---

## Phase 7: Quality Assurance, Parity & Cleanup

### Build & Type Safety
- [ ] Run `npm run typecheck` — zero TypeScript errors
- [ ] Run `npm run dev` — verify zero console warnings, zero hydration mismatches, and working HMR
- [ ] Run `npm run generate` — verify clean static output in `.output/public`
- [ ] Run `npm run preview` — smoke test the generated static site

### Visual & Responsive Parity
- [ ] Compare against Phase 0 reference screenshots at `1280px` (desktop), `900px` (tablet), and `390px` (mobile)
- [ ] Verify sticky header blur, anchor smooth scrolling, and `88px` scroll offset for every nav link (`#about`, `#expertise`, `#work`, `#experience`, `#contact`, `#home`)
- [ ] Verify all 4 project visual mockups and the hero terminal card render identically without overflow

### Accessibility & Links Audit
- [ ] Keyboard-only navigation test (`Tab`, `Shift+Tab`, `Enter`, `Escape`):
  - [ ] Skip link appears on first Tab and jumps to `#main`
  - [ ] Focus rings visible on all links and buttons
  - [ ] Mobile menu opens via keyboard, toggles `aria-expanded` & `aria-label`, closes on `Escape` and link selection
- [ ] Verify `prefers-reduced-motion: reduce` disables smooth scroll and transitions
- [ ] Verify all external links (`GitHub`, `LinkedIn`, `APR Supply`, `Mallory`, `Billows`, `Seco`) have `target="_blank" rel="noopener noreferrer"` and `mailto:r.s.mannju@gmail.com` works
- [ ] Verify `/favicon.svg` loads properly in browser tab

### Cleanup & Docs Update
- [ ] Remove legacy root files (`index.html`, `styles.css`, `main.js`) once visual parity is confirmed
- [ ] Update `README.md` with Nuxt 4 + Tailwind CSS v4 stack details, local dev commands (`npm install`, `npm run dev`), static build (`npm run generate`), and deployment instructions (`.output/public`)
- [ ] Commit final migrated project to Git
