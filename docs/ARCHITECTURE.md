# Nuxt 4 Target Architecture

This document defines the directory layout, component hierarchy, typed data layer, composables, and Nuxt configuration for the migrated portfolio.

---

## 1. Directory Structure (Nuxt 4 `app/` Convention)

Nuxt 4 places application source code under `app/`, keeping root-level configuration clean and distinct from runtime code.

```text
manjunath-portfolio-source/
├── .gitignore
├── nuxt.config.ts
├── package.json
├── tsconfig.json
├── README.md
├── docs/
│   ├── MIGRATION_PLAN.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   └── IMPLEMENTATION.md
├── public/
│   └── favicon.svg
└── app/
    ├── app.vue
    ├── assets/
    │   └── css/
    │       └── main.css
    ├── layouts/
    │   └── default.vue
    ├── pages/
    │   └── index.vue
    ├── types/
    │   └── portfolio.ts
    ├── data/
    │   └── portfolio.ts
    ├── composables/
    │   └── useMobileMenu.ts
    └── components/
        ├── layout/
        │   ├── BrandLogo.vue
        │   ├── SiteHeader.vue
        │   └── SiteFooter.vue
        ├── sections/
        │   ├── HeroSection.vue
        │   ├── FactsStrip.vue
        │   ├── AboutSection.vue
        │   ├── ExpertiseSection.vue
        │   ├── WorkSection.vue
        │   ├── ExperienceSection.vue
        │   └── ContactSection.vue
        ├── ui/
        │   ├── SectionKicker.vue
        │   ├── TagList.vue
        │   ├── ExpertiseCard.vue
        │   ├── ProjectCard.vue
        │   ├── DeploymentsBanner.vue
        │   └── TimelineItem.vue
        └── visuals/
            ├── HeroIllustration.vue
            ├── CmsBuilderVisual.vue
            ├── SigmaPortalVisual.vue
            ├── MultiTenantVisual.vue
            └── CommerceStoreVisual.vue
```

> **Note on Nuxt Auto-Imports**: By default, Nuxt prefixes nested components with their folder name (e.g., `LayoutSiteHeader`, `SectionsHeroSection`). To allow clean component names like `<SiteHeader />` and `<HeroSection />`, configure `components: [{ path: '~/components', pathPrefix: false }]` in `nuxt.config.ts`.

---

## 2. Nuxt 4 & Tailwind CSS v4 Configuration

### `nuxt.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Manjunath R S | Principal Engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Manjunath R S — Principal Engineer specializing in frontend architecture, enterprise commerce and product engineering.',
        },
        { name: 'theme-color', content: '#f8f9fc' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
```

### `package.json` Scripts

```json
{
  "scripts": {
    "dev": "nuxt dev",
    "build": "nuxt build",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "postinstall": "nuxt prepare",
    "typecheck": "nuxt typecheck"
  }
}
```

---

## 3. HTML-to-Component Mapping

| Original `index.html` Section | Target Nuxt File(s) | Notes |
| --- | --- | --- |
| `<a class="skip">` + `<header>` + `<main>` + `<footer>` | `app/layouts/default.vue` | Shared page shell with `<slot />` inside `<main id="main">` |
| `<header class="nav-shell">` | `app/components/layout/SiteHeader.vue` | Sticky translucent header, desktop links, responsive hamburger toggle using `useMobileMenu` |
| `<a class="brand">` | `app/components/layout/BrandLogo.vue` | Reusable `M.` blue badge + name (`showMutedInitials` prop for header vs footer) |
| `<section id="home" class="hero">` | `app/components/sections/HeroSection.vue` | Split 2-column hero with eyebrow, heading, copy, CTA buttons, social links, location |
| `<div class="hero-art">` | `app/components/visuals/HeroIllustration.vue` | Dark navy architectural card with grid overlay, `M.` monogram, tilted `architecture.ts` terminal |
| `<div class="facts">` | `app/components/sections/FactsStrip.vue` | 3-column key metrics strip (`16+`, `Frontend`, `Enterprise`) |
| `<section id="about">` | `app/components/sections/AboutSection.vue` | 2-column intro, narrative paragraphs, blue callout note |
| `<section id="expertise">` | `app/components/sections/ExpertiseSection.vue` + `ExpertiseCard.vue` | Full-bleed `#edf0f6` section, 2×2 grid of expertise cards |
| `<section id="work">` | `app/components/sections/WorkSection.vue` + `ProjectCard.vue` + `DeploymentsBanner.vue` + 4 `*Visual.vue` | 2×2 project cards with bespoke CSS visuals + production deployments card |
| `<section id="experience">` | `app/components/sections/ExperienceSection.vue` + `TimelineItem.vue` | Full-bleed `#edf0f6` section, left intro + right timeline with 4 roles and education block |
| `<section id="contact">` | `app/components/sections/ContactSection.vue` | Dark navy rounded CTA card (email, LinkedIn, GitHub) |
| `<footer class="footer">` | `app/components/layout/SiteFooter.vue` | Brand mark, dynamic SSR-safe year, "Back to top" link |

---

## 4. Typed Content Model (`app/types/portfolio.ts` & `app/data/portfolio.ts`)

Separating content from markup makes updates effortless and ensures type safety across every component.

```ts
export interface NavLink {
  label: string
  href: string
  isCta?: boolean
}

export interface SocialLink {
  label: string
  href: string
}

export interface FactItem {
  value: string
  label: string
}

export interface ExpertiseItem {
  id: string
  icon: string
  title: string
  description: string
  tags: string[]
}

export type ProjectVisualKey = 'cms' | 'portal' | 'tenant' | 'commerce'

export interface ProjectItem {
  id: string
  type: string
  title: string
  description: string
  tags: string[]
  visual: ProjectVisualKey
  featured?: boolean
}

export interface DeploymentItem {
  name: string
  href: string
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  company: string
  summary: string
}

export interface EducationItem {
  degree: string
  institution: string
}
```

### Visual Component Dispatch in `ProjectCard.vue`
Instead of passing raw HTML strings, `ProjectCard.vue` maps `project.visual` (`'cms' | 'portal' | 'tenant' | 'commerce'`) to the corresponding Vue visual component via `<component :is="visualMap[project.visual]" />`.

---

## 5. Composables & Client Interactivity (`app/composables/useMobileMenu.ts`)

Replaces `main.js` cleanly in Vue 3 / Nuxt 4:

- **State**: `isOpen = ref(false)`
- **Actions**: `toggle()`, `close()`, `open()`
- **Keyboard handling**: Registers `keydown` listener for `Escape` inside `onMounted` and cleans it up in `onBeforeUnmount` (SSR-safe — never accesses `document` during server rendering).
- **Accessibility bindings in `SiteHeader.vue`**:
  - `:aria-expanded="String(isOpen)"`
  - `:aria-label="isOpen ? 'Close menu' : 'Open menu'"`
  - `aria-controls="nav-links"`
  - `@click="close"` on each mobile navigation link.

### Copyright Year Handling (`SiteFooter.vue`)
- Compute `const currentYear = new Date().getFullYear()` in `<script setup>`.
- During SSG (`nuxt generate`), the build year is rendered directly into HTML with zero hydration mismatch and zero layout shift.

---

## 6. SEO & Metadata Strategy (`app/pages/index.vue`)

In addition to base tags in `nuxt.config.ts`, `app/pages/index.vue` configures rich social metadata via `useSeoMeta`:
- `title`: `Manjunath R S | Principal Engineer`
- `description`: `Manjunath R S — Principal Engineer specializing in frontend architecture, enterprise commerce and product engineering.`
- `ogTitle`, `ogDescription`, `ogType: 'website'`
- `twitterCard: 'summary'`

---

## 7. `.gitignore` Additions for Nuxt 4

Update `.gitignore` to ignore Nuxt build/dev artifacts:

```gitignore
.DS_Store
node_modules/
.env
.env.*

# Nuxt 4 build & cache outputs
.nuxt/
.output/
.nitro/
.cache/
dist/
```
