# Manjunath R S — Portfolio

Personal portfolio website showcasing my experience as a Principal Engineer, frontend architecture, product engineering, and selected work.

## Tech Stack

- **Nuxt 4** (`app/` directory convention, Vue 3, TypeScript)
- **Tailwind CSS v4** (via `@tailwindcss/vite` with CSS-first `@theme` design tokens)
- **Static Site Generation (SSG)** via `nuxt generate`

## Project Structure

- `app/assets/css/main.css` — Tailwind CSS v4 entry point, `@theme` tokens, base & reduced-motion styles
- `app/types/portfolio.ts` & `app/data/portfolio.ts` — Strongly typed portfolio content
- `app/composables/useMobileMenu.ts` — SSR-safe mobile navigation state and `Escape` key handler
- `app/components/` — Modular `layout/`, `sections/`, `ui/`, and `visuals/` Vue components
- `app/layouts/default.vue` & `app/pages/index.vue` — Page shell, sections composition, and SEO metadata
- `public/favicon.svg` — Site icon
- `docs/` — Migration plan, architecture, design system, and implementation checklist

## Run Locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run TypeScript type checking:

```bash
npm run typecheck
```

## Build & Hosting (Static)

Generate the static production site into `.output/public`:

```bash
npm run generate
```

Preview the generated static output locally:

```bash
npx serve .output/public
```

Deploy the `.output/public` directory to any static hosting provider such as GitHub Pages, Cloudflare Pages, Netlify, or Vercel.
